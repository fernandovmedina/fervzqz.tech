"use client";

// Scroll-triggered reveal for every element marked with data-reveal
// (up | down | left | right | fade) and optional data-reveal-delay. Curves marked
// with data-draw (MathBackdrop.tsx) are traced as their section scrolls by.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const vectors: Record<string, { x?: number; y?: number }> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: 40 },
  right: { x: -40 },
  fade: {},
};

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const type = el.dataset.reveal || "up";
        const delay = parseFloat(el.dataset.revealDelay || "0");
        gsap.from(el, {
          opacity: 0,
          ...vectors[type],
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((path) => {
        gsap.fromTo(
          path,
          { strokeDasharray: 1, strokeDashoffset: 0.85 },
          {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: { trigger: path.ownerSVGElement, start: "top 95%", end: "center 55%", scrub: 0.6 },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [pathname]);

  return null;
}
