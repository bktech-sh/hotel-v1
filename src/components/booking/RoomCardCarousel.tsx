"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";

export function RoomCardCarousel({
  photos,
  roomName,
}: {
  photos: { src: string; alt: string }[];
  roomName: string;
}) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollToIndex(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, photos.length - 1));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    setActive(clamped);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  return (
    <div className="group/carousel relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-72">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex h-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo, i) => (
          <div key={photo.src} className="relative h-full w-full shrink-0 snap-start">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              loading={i === 0 ? undefined : "lazy"}
              sizes="(max-width: 640px) 100vw, 288px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              scrollToIndex(active - 1);
            }}
            aria-label={`Previous photo of ${roomName}`}
            disabled={active === 0}
            className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-obsidian opacity-0 shadow-sm transition-opacity duration-200 focus-visible:opacity-100 disabled:pointer-events-none disabled:opacity-0 group-hover/carousel:opacity-100 sm:flex"
          >
            <CaretLeft size={14} weight="bold" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              scrollToIndex(active + 1);
            }}
            aria-label={`Next photo of ${roomName}`}
            disabled={active === photos.length - 1}
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-obsidian opacity-0 shadow-sm transition-opacity duration-200 focus-visible:opacity-100 disabled:pointer-events-none disabled:opacity-0 group-hover/carousel:opacity-100 sm:flex"
          >
            <CaretRight size={14} weight="bold" aria-hidden />
          </button>

          <div className="pointer-events-none absolute inset-x-0 bottom-2 flex items-center justify-center gap-1.5">
            {photos.map((photo, i) => (
              <span
                key={photo.src}
                aria-hidden
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === active ? "w-4 bg-ivory" : "w-1.5 bg-ivory/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
