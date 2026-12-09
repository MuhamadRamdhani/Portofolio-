"use client";

import { useEffect } from "react";

// Scroll reveals for below-the-fold blocks; content is never left invisible
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".commit:not(.end), .sec .inner, .head .inner").forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          gsap.from(el.children, { y: 22, opacity: 0.2, duration: 0.8, ease: "power3.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 84%", once: true } });
        });
      });
      revert = () => ctx.revert();
    });
    return () => revert();
  }, []);
  return null;
}
