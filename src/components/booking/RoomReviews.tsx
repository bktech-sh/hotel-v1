import { Star } from "@phosphor-icons/react/dist/ssr";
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

      <ul className="mt-8 space-y-6 border-t border-border pt-6">
        {reviews.map((review) => (
          <li key={review.name} className="border-b border-border pb-6 last:border-0 last:pb-0">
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
    </div>
  );
}
