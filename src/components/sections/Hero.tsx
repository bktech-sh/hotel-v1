import Image from "next/image";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { BookingBar } from "./BookingBar";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-start overflow-hidden bg-ink sm:justify-end"
    >
      {/* Cinematic background — priority (LCP), slow ken-burns drift */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1920&auto=format&fit=crop"
          alt="Volcanic ridgelines of the highlands above Bukittinggi, mist rising off the valley at dusk — temporary Unsplash photography."
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover"
        />
        <div className="scrim-full absolute inset-0" aria-hidden />
      </div>

      {/* Headline block — left-aligned, lower-third, editorial.
          Mobile order: eyebrow + headline → booking bar → paragraph + CTAs, so
          the bar sits high (but not topmost) and is visible without scrolling.
          sm+: natural document order returns (bar back below the full text). */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 pb-8 pt-24 sm:block sm:pb-12 sm:pt-32 lg:px-10">
        {/* Group 1 (mobile top): eyebrow + headline */}
        <div className="order-1 max-w-2xl sm:contents">
          <p className="eyebrow reveal text-gold-soft" style={{ animationDelay: "120ms" }}>
            Sumatera Barat · The Highlands
          </p>

          <div
            className="reveal mb-4 mt-4 h-px w-14 bg-gold sm:mb-6 sm:mt-5"
            style={{ animationDelay: "200ms" }}
            aria-hidden
          />

          <h1
            className="reveal text-[clamp(2.5rem,9vw,6rem)] font-normal leading-[1.05] text-on-dark"
            style={{ animationDelay: "260ms" }}
          >
            A house above
            <span className="block italic text-gold-soft">the caldera.</span>
          </h1>
        </div>

        {/* Group 2 (mobile middle): slim booking pill */}
        <div
          className="reveal order-2 mt-6 max-w-3xl sm:order-none sm:mt-12"
          style={{ animationDelay: "640ms" }}
        >
          <BookingBar />
        </div>

        {/* Group 3 (mobile bottom): supporting copy + CTAs */}
        <div className="order-3 max-w-2xl sm:contents">
          <p
            className="reveal mt-6 max-w-xl text-base leading-relaxed text-on-dark-muted sm:mt-7 sm:text-lg"
            style={{ animationDelay: "380ms" }}
          >
            Grand Malindo stands where the Minangkabau highlands fold into cloud —
            a private retreat of eighteen suites and villas above Bukittinggi,
            built for the traveller who now wants only stillness.
          </p>

          <div
            className="reveal mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-9"
            style={{ animationDelay: "500ms" }}
          >
            <a
              href="#reserve"
              className="inline-flex min-h-[48px] items-center bg-gold px-8 text-sm font-medium tracking-wide text-ivory transition-colors duration-200 hover:bg-brass sm:min-h-[52px] sm:px-9"
            >
              Reserve Your Stay
            </a>
            <a
              href="#story"
              className="inline-flex min-h-[48px] items-center gap-2 border-b border-on-dark/30 pb-0.5 text-sm text-on-dark transition-colors duration-200 hover:border-gold hover:text-gold-soft sm:min-h-[52px]"
            >
              Discover the estate
              <ArrowDown size={16} weight="light" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
