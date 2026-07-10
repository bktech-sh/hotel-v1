import Image from "next/image";
import { Images } from "@phosphor-icons/react/dist/ssr";

export function RoomGallery({
  photos,
  roomName,
}: {
  photos: { src: string; alt: string }[];
  roomName: string;
}) {
  const [hero, ...thumbs] = photos;

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.4fr_1fr] sm:grid-rows-2">
      <div className="relative h-72 overflow-hidden rounded-xl sm:row-span-2 sm:h-full">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:contents">
        {thumbs.map((photo, i) => {
          const isLast = i === thumbs.length - 1;
          return (
            <div key={photo.src} className="relative h-32 overflow-hidden rounded-xl sm:h-full">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
              {isLast && (
                <button
                  type="button"
                  className="absolute inset-0 flex items-center justify-center gap-2 bg-obsidian/50 text-sm font-medium text-ivory transition-colors hover:bg-obsidian/60"
                  aria-label={`See all photos of ${roomName}`}
                >
                  <Images size={16} weight="bold" aria-hidden />
                  See all photos
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
