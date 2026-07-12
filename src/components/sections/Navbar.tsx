"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { NAV_LINKS } from "@/lib/content";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color] duration-300 ${
        scrolled ? "glass-dark border-b border-[var(--glass-dark-border)]" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        {/* Wordmark */}
        <a
          href="/"
          className="group flex flex-col leading-none text-on-dark"
          aria-label="Grand Malindo Hotel — home"
        >
          <span className="font-[family-name:var(--font-display)] text-lg tracking-wide">
            Grand Malindo
          </span>
          <span className="eyebrow mt-1 text-[0.6rem] text-gold-soft">
            West Sumatra
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={isHome ? link.href : `/${link.href}`}
                className="relative text-sm text-on-dark/85 transition-colors duration-200 hover:text-on-dark after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-[width] after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/book"
            className="hidden items-center bg-gold px-6 py-3 text-sm font-medium text-ivory transition-colors duration-200 hover:bg-brass sm:inline-flex"
          >
            Reserve
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center text-on-dark lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} weight="light" /> : <List size={24} weight="light" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="glass-dark border-t border-[var(--glass-dark-border)] lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={isHome ? link.href : `/${link.href}`}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center text-on-dark/90 transition-colors hover:text-gold-soft"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center bg-gold px-6 font-medium text-ivory"
            >
              Reserve Your Stay
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
