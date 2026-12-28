"use client";

// Row of photos that scrolls sideways. Every photo has the same height and keeps
// its own proportions, so nobody is cropped out.
import Image from "next/image";
import { useRef } from "react";
import Icon from "@/components/Icon";
import type { GalleryPhoto } from "@/data/achievements";

export default function PhotoStrip({ photos }: { photos: GalleryPhoto[] }) {
  const strip = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = strip.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 mt-14" data-reveal="up">
      <div className="flex items-center justify-between gap-4 mb-5">
        <h3 className="text-xl md:text-2xl font-display font-semibold text-white">Behind the scenes</h3>
        <div className="flex gap-2">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => scroll(direction)}
              aria-label={direction === 1 ? "Next photos" : "Previous photos"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-gray-300 hover:border-violet-400/40 hover:text-violet-300 transition-colors"
            >
              <Icon name="down-solid" className={direction === 1 ? "w-4 h-4 -rotate-90" : "w-4 h-4 rotate-90"} />
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={strip}
        tabIndex={0}
        aria-label="Event photos"
        className="flex gap-4 overflow-x-auto snap-x rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo) => (
          <li
            key={photo.src}
            className="relative h-60 md:h-80 shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#151517]"
            style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={`${Math.round((320 * photo.width) / photo.height)}px`}
              className="object-cover"
              draggable={false}
            />
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-4 pt-10 pb-3 text-xs font-medium text-white">
              {photo.caption}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
