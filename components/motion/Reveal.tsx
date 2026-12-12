"use client";

import { useEffect } from "react";

// Scroll reveals for below-the-fold blocks; content is never left invisible
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert = () => {};
    let dead = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      // An effect that unmounted before the import resolved must not leave tweens behind
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".sec .inner, .head .inner").forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          // Explicit end values so the reveal always finishes fully visible
          gsap.fromTo(el.children, { y: 22, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 84%", once: true } });
        });
      });
      revert = () => ctx.revert();
    });
    return () => {
      dead = true;
      revert();
    };
  }, []);
  return null;
}
