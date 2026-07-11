"use client";

import { useRef, useState } from "react";
import { CaretLeft, CaretRight, Star } from "@phosphor-icons/react";
import type { Testimonial } from "@/lib/content";

function ratingLabel(rating: number): string {
  if (rating >= 4.8) return "Exceptional";
  if (rating >= 4.5) return "Excellent";
  if (rating >= 4.0) return "Very Good";
  return "Good";
}

export function RoomReviews({
  rating,
  reviewCount,
  reviews,
}: {
  rating: number;
  reviewCount: number;
  reviews: Testimonial[];
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(reviews.length < 2);

  function updateEdges() {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  }

  function scrollByCard(direction: 1 | -1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const amount = (card?.clientWidth ?? 288) + 16;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <div>
      <p className="eyebrow text-[0.6rem] text-muted-foreground">Ratings &amp; Reviews</p>

      <div className="mt-4 flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gold text-lg font-medium text-ivory">
          {rating.toFixed(1)}
        </div>
        <div>
          <p className="font-medium text-foreground">{ratingLabel(rating)}</p>
          <p className="text-sm text-muted-foreground">Rated by {reviewCount} guests</p>
        </div>
      </div>

      <div className="relative mt-8 border-t border-border pt-6">
        <ul
          ref={trackRef}
          onScroll={updateEdges}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scrollbar-none pb-2"
        >
          {reviews.map((review) => (
            <li
              key={review.name}
              className="w-72 shrink-0 snap-start rounded-xl border border-border bg-card p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-sm font-medium text-foreground">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-md bg-muted px-2 py-1 text-xs font-medium text-foreground">
                  <Star size={12} weight="fill" className="text-gold" aria-hidden />
                  {rating.toFixed(1)}
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{review.quote}</p>
            </li>
          ))}
        </ul>

        {reviews.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll reviews left"
              disabled={atStart}
              className="absolute -left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-0 sm:flex"
            >
              <CaretLeft size={15} weight="bold" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll reviews right"
              disabled={atEnd}
              className="absolute -right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-opacity duration-200 disabled:pointer-events-none disabled:opacity-0 sm:flex"
            >
              <CaretRight size={15} weight="bold" aria-hidden />
            </button>

            {!atEnd && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-background to-transparent sm:hidden"
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
