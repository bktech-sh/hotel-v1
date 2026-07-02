import { Quotes, Star } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { TESTIMONIALS, PRESS } from "@/lib/content";

export function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-obsidian py-[var(--space-section)] text-on-dark"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 w-fit rule-gold px-16" aria-hidden />
          <p className="eyebrow text-gold-soft">Guest Impressions</p>
          <h2
            id="testimonials-heading"
            className="mt-6 text-[clamp(1.75rem,3.5vw,2.75rem)] text-on-dark"
          >
            Quiet praise from those who return.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-[var(--glass-dark-border)] md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 110}
              as="figure"
              className="flex flex-col bg-ink/40 p-8 lg:p-10"
            >
              <Quotes size={30} weight="fill" className="text-gold" aria-hidden />
              <blockquote className="mt-6 flex-1 text-[1.0625rem] italic leading-relaxed text-on-dark/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8">
                <div className="mb-3 flex gap-1 text-gold" aria-label="Five out of five">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} weight="fill" aria-hidden />
                  ))}
                </div>
                <p className="font-[family-name:var(--font-display)] text-lg text-on-dark">
                  {t.name}
                </p>
                <p className="eyebrow mt-1 text-[0.6rem] text-on-dark-muted">{t.role}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>

        {/* Press — understated */}
        <Reveal delay={120} className="mt-16">
          <p className="eyebrow mb-6 text-center text-[0.6rem] text-on-dark-muted">
            As featured in
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {PRESS.map((name) => (
              <li
                key={name}
                className="font-[family-name:var(--font-display)] text-lg text-on-dark/55 transition-colors hover:text-on-dark/80"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
