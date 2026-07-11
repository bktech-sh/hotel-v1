"use client";

import { useState } from "react";
import Image from "next/image";
import { Images } from "@phosphor-icons/react";
import { PhotoLightbox } from "@/components/booking/PhotoLightbox";

export function RoomGallery({
  photos,
  roomName,
}: {
  photos: { src: string; alt: string }[];
  roomName: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hero, ...thumbs] = photos;

  return (
    <div className="flex flex-col gap-2 lg:h-[26rem] lg:flex-row">
      <button
        type="button"
        onClick={() => setLightboxIndex(0)}
        aria-label={`View photo 1 of ${roomName}`}
        className="relative h-44 w-full cursor-pointer overflow-hidden rounded-xl sm:h-56 lg:h-full lg:w-1/2"
      >
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
      </button>

      <div className="grid grid-cols-4 gap-2 lg:h-full lg:w-1/2 lg:grid-cols-2 lg:grid-rows-2">
        {thumbs.map((photo, i) => {
          const isLast = i === thumbs.length - 1;
          const photoIndex = i + 1;
          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => setLightboxIndex(photoIndex)}
              aria-label={`View photo ${photoIndex + 1} of ${roomName}`}
              className="relative h-16 cursor-pointer overflow-hidden rounded-lg sm:h-20 lg:h-full"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 25vw, (max-width: 1024px) 12vw, 25vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
              {isLast && (
                <span className="absolute inset-0 flex items-center justify-center gap-1 bg-obsidian/50 text-xs font-medium text-ivory">
                  <Images size={13} weight="bold" aria-hidden />
                  <span className="hidden sm:inline">See all</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={photos}
          index={lightboxIndex}
          roomName={roomName}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
