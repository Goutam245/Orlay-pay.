import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Hero word stagger
      const words = document.querySelectorAll("[data-hero-word]");
      gsap.from(words, { y: 40, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" });
      gsap.from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.7, delay: 0.5, ease: "power2.out" });
      gsap.from("[data-hero-cta]", { scale: 0.9, opacity: 0, duration: 0.6, delay: 0.7, ease: "back.out(1.7)" });
      gsap.from("[data-hero-mock]", { y: 60, opacity: 0, duration: 1, delay: 0.4, ease: "power3.out" });

      // Generic reveal
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.to(el, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".reveal-x").forEach((el) => {
        gsap.to(el, {
          x: 0, opacity: 1, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((parent) => {
        const items = parent.querySelectorAll("[data-stagger-item]");
        gsap.from(items, {
          y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power3.out",
          scrollTrigger: { trigger: parent, start: "top 80%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-chip]").forEach((el, i) => {
        gsap.from(el, {
          scale: 0, duration: 0.5, ease: "back.out(2)", delay: i * 0.06,
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, {
          clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
      // Map phone parallax tilt
      const map = document.querySelector("[data-map-tilt]");
      if (map) {
        gsap.fromTo(map, { rotate: -3 }, {
          rotate: 3, ease: "none",
          scrollTrigger: { trigger: map, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });
    return () => ctx.revert();
  }, []);
}
