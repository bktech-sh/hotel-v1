import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { GALLERY } from "@/lib/content";

export function Gallery() {
  return (
    <section id="gallery" className="bg-cream py-[var(--space-section)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <p className="eyebrow text-gold">The Estate in Frames</p>
            <h2 className="mt-6 max-w-xl text-[clamp(2rem,4vw,3.25rem)] text-foreground">
              Light, water, and the long view.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xs text-sm text-muted-foreground">
              A few moments from the property. Full gallery available on request.
            </p>
          </Reveal>
        </div>

        {/* Masonry via CSS columns — asymmetric, non-gridlocked */}
        <div className="mt-12 [column-gap:1rem] sm:columns-2 lg:columns-3">
          {GALLERY.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 3) * 90}
              className="mb-4 block break-inside-avoid overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full object-cover transition-transform duration-[var(--dur-hover)] ease-[var(--ease-cinematic)] hover:scale-[1.03]"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
