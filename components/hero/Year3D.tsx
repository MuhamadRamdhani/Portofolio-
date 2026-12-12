"use client";

import { useEffect, useRef } from "react";
import { dotTimes, lanes, milestones, timelineRange, toTime } from "@/lib/history";
import { createRendererSafe, ribbonOffset, xOfTime } from "@/lib/year3d";

type Props = { hover: number; onReady?: () => void };

// The year as 3D ribbons: one tube per segment branching off a white career spine
export function Year3D({ hover, onReady }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef(hover);
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    hoverRef.current = hover;
    redrawRef.current();
  }, [hover]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, { gsap }] = await Promise.all([import("three"), import("gsap")]);
      if (disposed) return;
      const renderer = createRendererSafe(canvas, THREE.WebGLRenderer);
      if (!renderer) return;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1.35, 0.1, 100);
      camera.position.set(0, 2.6, 11.2);
      camera.lookAt(0, 0, 0);
      const root = new THREE.Group();
      scene.add(root);
      const range = timelineRange();
      const X = (t: number) => xOfTime(t, range);
      const END = 5.3;
      const disposables: { dispose(): void }[] = [];
      const track = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

      const spineGeo = track(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-5.1, 0, 0), new THREE.Vector3(END, 0, 0)), 64, 0.022, 6, false));
      root.add(new THREE.Mesh(spineGeo, track(new THREE.MeshBasicMaterial({ color: 0xe9ebee }))));
      const msMeshes = milestones.filter((m) => toTime(m.date) >= range.t0).map((m) => {
        const mesh = new THREE.Mesh(track(new THREE.SphereGeometry(0.085, 16, 16)), track(new THREE.MeshBasicMaterial({ color: 0xe9ebee })));
        mesh.position.set(X(toTime(m.date)), 0, 0);
        root.add(mesh);
        return mesh;
      });

      const maxCommits = Math.max(...lanes.map((l) => l.commits));
      const ribbons = lanes.map((l, i) => {
        const { y: oy, z: oz } = ribbonOffset(i, lanes.length, l.commits / maxCommits);
        const color = new THREE.Color(l.color);
        const parts = l.segs.map((s) => {
          const open = s.end === "open";
          const xa = X(toTime(s.start)), xb = Math.max(X(toTime(s.end)), xa + 0.12), k = Math.min(0.45, (xb - xa) / 2.2);
          const pts = [new THREE.Vector3(xa, 0, 0), new THREE.Vector3(xa + k * 0.5, oy * 0.55, oz * 0.55), new THREE.Vector3(xa + k, oy, oz)];
          if (open) pts.push(new THREE.Vector3((xa + k + END) / 2, oy, oz), new THREE.Vector3(END, oy, oz));
          else {
            if (xb - k > xa + k + 0.01) pts.push(new THREE.Vector3(xb - k, oy, oz));
            pts.push(new THREE.Vector3(xb - k * 0.5, oy * 0.55, oz * 0.55), new THREE.Vector3(xb, 0, 0));
          }
          const geo = track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 120, l.ops ? 0.016 : 0.03, 6, false));
          const mat = track(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: l.ops ? 0.6 : 1 }));
          root.add(new THREE.Mesh(geo, mat));
          return { geo, mat, x0: xa, x1: open ? END : xb, total: geo.index!.count };
        });
        const xs = dotTimes(l).map(X);
        let dots: InstanceType<typeof THREE.Points> | null = null;
        if (xs.length) {
          const g = track(new THREE.BufferGeometry());
          g.setAttribute("position", new THREE.Float32BufferAttribute(xs.flatMap((x) => [x, oy, oz]), 3));
          dots = new THREE.Points(g, track(new THREE.PointsMaterial({ color, size: 0.075, transparent: true })));
          root.add(dots);
        }
        return { parts, dots, xs, ops: !!l.ops };
      });

      const state = { p: reduce ? 1 : 0 };
      const apply = () => {
        const xNow = -5.1 + (END + 5.1) * state.p, hv = hoverRef.current;
        spineGeo.setDrawRange(0, Math.floor(spineGeo.index!.count * Math.min(1, state.p * 1.02)));
        msMeshes.forEach((m) => (m.visible = m.position.x <= xNow));
        ribbons.forEach((r, i) => {
          const dim = hv >= 0 && hv !== i;
          r.parts.forEach((p) => {
            const f = Math.max(0, Math.min(1, (xNow - p.x0) / (p.x1 - p.x0)));
            p.geo.setDrawRange(0, Math.floor((p.total * f) / 6) * 6);
            p.mat.opacity = dim ? 0.1 : r.ops ? 0.6 : 1;
          });
          if (r.dots) {
            let v = 0;
            while (v < r.xs.length && r.xs[v] <= xNow) v++;
            r.dots.geometry.setDrawRange(0, v);
            (r.dots.material as InstanceType<typeof THREE.PointsMaterial>).opacity = dim ? 0.08 : 1;
          }
        });
      };
      const render = () => { apply(); renderer.render(scene, camera); };
      redrawRef.current = render;

      const resize = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        render();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);
      resize();
      onReady?.();

      let visible = true;
      const io = new IntersectionObserver((es) => (visible = es[0].isIntersecting));
      io.observe(canvas);
      let mx = 0, my = 0, sx = 0, sy = 0, raf = 0;
      const onMove = (e: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        mx = (e.clientX - r.left) / r.width - 0.5;
        my = (e.clientY - r.top) / r.height - 0.5;
      };
      const onLeave = () => { mx = 0; my = 0; };
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);

      let tween: { kill(): void } | null = null;
      if (reduce) {
        root.rotation.set(0.12, -0.25, 0);
        render();
      } else {
        tween = gsap.to(state, { p: 1, duration: 3.4, ease: "power2.inOut", delay: 0.35 });
        const t0 = performance.now();
        const loop = (now: number) => {
          const t = (now - t0) / 1000;
          sx += (mx - sx) * 0.06;
          sy += (my - sy) * 0.06;
          root.rotation.y = Math.sin(t * 0.22) * 0.42 + sx * 0.5;
          root.rotation.x = 0.12 + Math.sin(t * 0.17) * 0.06 + sy * 0.2;
          if (visible && !document.hidden) render();
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        tween?.kill();
        ro.disconnect();
        io.disconnect();
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerleave", onLeave);
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [onReady]);

  return <canvas ref={canvasRef} aria-label="Twelve months of work as 3D ribbons, one per project, branching from a career spine" />;
}
