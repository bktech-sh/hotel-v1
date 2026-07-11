import Image from "next/image";
import {
  InstagramLogo,
  FacebookLogo,
  WhatsappLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/ui/Reveal";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { NAV_LINKS } from "@/lib/content";

const WHATSAPP_NUMBER = "6281268529556";

const RESERVATION_ENQUIRY_TEXT = encodeURIComponent(
  "Halo, saya ingin menanyakan ketersediaan kamar di Grand Malindo Hotel.\n\n" +
    "Mohon informasi mengenai:\n" +
    "- Tipe kamar yang tersedia\n" +
    "- Tanggal check-in & check-out\n" +
    "- Jumlah tamu\n\n" +
    "Terima kasih."
);

const GENERAL_ENQUIRY_TEXT = encodeURIComponent(
  "Halo, saya ingin bertanya lebih lanjut mengenai Grand Malindo Hotel. Terima kasih."
);

const RESERVATION_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${RESERVATION_ENQUIRY_TEXT}`;
const GENERAL_WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${GENERAL_ENQUIRY_TEXT}`;

export function Footer() {
  return (
    <>
      {/* Final CTA — full-bleed, cinematic */}
      <section className="relative overflow-hidden bg-ink text-on-dark">
        <Image
          src="https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?q=80&w=1920&auto=format&fit=crop"
          alt="Nightfall over the mountains seen from the estate — temporary Unsplash photography."
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover"
        />
        <div className="scrim-full absolute inset-0" aria-hidden />

        <div className="relative mx-auto max-w-3xl px-6 py-[var(--space-section)] text-center">
          <Reveal>
            <p className="eyebrow text-gold-soft">Reserve Your Stay</p>
            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4rem)] text-on-dark">
              The mountain is waiting.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              Our reservations team holds a small number of suites and villas at any time.
              Enquire directly for availability, private transfers, and bespoke itineraries.
            </p>
          </Reveal>

          <Reveal delay={140} className="mt-10 flex justify-center">
            <a
              href={RESERVATION_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center gap-2 bg-gold px-9 text-sm font-medium tracking-wide text-ivory transition-colors duration-200 hover:bg-brass"
            >
              <WhatsappLogo size={18} weight="fill" aria-hidden />
              Request a Reservation
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer proper */}
      <footer className="bg-obsidian text-on-dark">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1.6fr]">
            {/* Brand + contact */}
            <div>
              <p className="font-[family-name:var(--font-display)] text-2xl">Grand Malindo</p>
              <p className="eyebrow mt-2 text-[0.6rem] text-gold-soft">Highland Sanctuary · West Sumatra</p>
              <p className="mt-6 max-w-xs text-sm leading-relaxed text-on-dark-muted">
                A private retreat above Bukittinggi in the Minangkabau highlands of
                Sumatera Barat, Indonesia.
              </p>
              <div className="mt-6 space-y-2 text-sm text-on-dark-muted">
                <a
                  href={GENERAL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-on-dark"
                >
                  <WhatsappLogo size={16} weight="light" aria-hidden />
                  0812 6852 9556
                </a>
                <a
                  href="mailto:reservations@grandmalindo.example"
                  className="flex items-center gap-2.5 transition-colors hover:text-on-dark"
                >
                  <EnvelopeSimple size={16} weight="light" aria-hidden />
                  reservations@grandmalindo.example
                </a>
              </div>
            </div>

            {/* Nav */}
            <nav aria-label="Footer">
              <p className="eyebrow text-[0.6rem] text-on-dark-muted">Explore</p>
              <ul className="mt-5 space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-on-dark/80 transition-colors hover:text-gold-soft"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Newsletter */}
            <div>
              <p className="eyebrow text-[0.6rem] text-on-dark-muted">The Highland Letter</p>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-on-dark-muted">
                Seasonal notes from the estate, a few times a year. No noise.
              </p>
              <NewsletterForm />

              <div className="mt-8 flex gap-3">
                <a
                  href="https://instagram.com"
                  aria-label="Grand Malindo on Instagram"
                  className="flex h-11 w-11 items-center justify-center border border-[var(--glass-dark-border)] text-on-dark/80 transition-colors hover:border-gold hover:text-gold-soft"
                >
                  <InstagramLogo size={20} weight="light" aria-hidden />
                </a>
                <a
                  href="https://facebook.com"
                  aria-label="Grand Malindo on Facebook"
                  className="flex h-11 w-11 items-center justify-center border border-[var(--glass-dark-border)] text-on-dark/80 transition-colors hover:border-gold hover:text-gold-soft"
                >
                  <FacebookLogo size={20} weight="light" aria-hidden />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--glass-dark-border)] pt-8 text-xs text-on-dark-muted sm:flex-row">
            <p>© 2026 Grand Malindo Hotel. All rights reserved.</p>
            <ul className="flex gap-6">
              <li><a href="#" className="transition-colors hover:text-on-dark">Privacy</a></li>
              <li><a href="#" className="transition-colors hover:text-on-dark">Terms</a></li>
              <li><a href="#" className="transition-colors hover:text-on-dark">Accessibility</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
