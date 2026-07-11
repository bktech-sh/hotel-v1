"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, CaretLeft, CaretRight } from "@phosphor-icons/react";

const SWIPE_THRESHOLD = 40;

export function PhotoLightbox({
  photos,
  index,
  roomName,
  onClose,
  onNavigate,
}: {
  photos: { src: string; alt: string }[];
  index: number;
  roomName: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const count = photos.length;
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    setRatio(null);
  }, [index]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  }

  function handleTouchEnd() {
    if (touchStartX.current === null) return;
    if (touchDeltaX.current > SWIPE_THRESHOLD) {
      onNavigate((index - 1 + count) % count);
    } else if (touchDeltaX.current < -SWIPE_THRESHOLD) {
      onNavigate((index + 1) % count);
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((index - 1 + count) % count);
      if (e.key === "ArrowRight") onNavigate((index + 1) % count);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [index, count, onClose, onNavigate]);

  if (typeof document === "undefined") return null;

  const photo = photos[index];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${roomName} photos`}
      onClick={onClose}
      className="fixed inset-0 z-[1000] flex flex-col bg-obsidian/95"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm text-ivory/80">
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/10"
        >
          <X size={20} weight="bold" aria-hidden />
        </button>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 touch-pan-y"
      >
        <div
          className="relative max-h-full max-w-full"
          style={{
            aspectRatio: ratio ?? undefined,
            width: ratio && ratio >= 1 ? "100%" : undefined,
            height: ratio && ratio < 1 ? "100%" : undefined,
          }}
        >
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            onClick={(e) => e.stopPropagation()}
            className="object-contain"
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((index - 1 + count) % count);
              }}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 sm:left-4"
            >
              <CaretLeft size={20} weight="bold" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((index + 1) % count);
              }}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 sm:right-4"
            >
              <CaretRight size={20} weight="bold" aria-hidden />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex justify-center gap-1.5 px-4 py-4"
        >
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => onNavigate(i)}
              aria-label={`Go to photo ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === index ? "w-6 bg-ivory" : "w-1.5 bg-ivory/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>,
    document.body
  );
}
