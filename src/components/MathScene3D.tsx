"use client";

// Canvas for an animated 3D figure (lib/scenes.ts). It loads its code when it gets
// close to the screen, only draws while visible, and leans towards the pointer.
// With reduced motion it draws a single still frame.
import { useEffect, useRef } from "react";
import type { SceneName } from "@/data/math";
import { cn } from "@/lib/cn";

const FRAME_MS = 1000 / 40;
/** Moment shown when the visitor prefers reduced motion. */
const STILL = 3.2;

export default function MathScene3D({ name, className }: { name: SceneName; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target: [number, number] = [0, 0];
    const tilt: [number, number] = [0, 0];
    let render: ((t: number) => void) | undefined;
    let loading = false;
    let disposed = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    let clock = STILL;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < FRAME_MS - 2) return;
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      tilt[0] += (target[0] - tilt[0]) * 0.06;
      tilt[1] += (target[1] - tilt[1]) * 0.06;
      render?.(clock);
    };

    const update = () => {
      cancelAnimationFrame(raf);
      if (!render || !visible) return;
      if (motion.matches) render(STILL);
      else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const load = async () => {
      loading = true;
      const { Pen, scenes } = await import("@/lib/scenes");
      if (disposed) return;
      const scene = scenes[name]();
      render = (t) => {
        const ratio = Math.min(window.devicePixelRatio, 1.5);
        const [w, h] = [canvas.clientWidth, canvas.clientHeight];
        const [pw, ph] = [Math.round(w * ratio), Math.round(h * ratio)];
        if (canvas.width !== pw || canvas.height !== ph) {
          canvas.width = pw;
          canvas.height = ph;
        }
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.lineJoin = "round";
        scene(new Pen(ctx, w, h), t, tilt);
      };
      update();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !loading) load();
        else update();
      },
      { rootMargin: "150px" },
    );
    io.observe(canvas);

    // The still frame has no loop to repaint it after its size changes.
    const ro = new ResizeObserver(() => {
      if (motion.matches && visible) render?.(STILL);
    });
    ro.observe(canvas);

    const onPointer = (e: PointerEvent) => {
      target[0] = (e.clientX / window.innerWidth) * 2 - 1;
      target[1] = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    motion.addEventListener("change", update);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      motion.removeEventListener("change", update);
    };
  }, [name]);

  return <canvas ref={ref} aria-hidden="true" className={cn("math-scene block", className)} />;
}
