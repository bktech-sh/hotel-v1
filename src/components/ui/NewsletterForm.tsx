"use client";

import { PaperPlaneRight } from "@phosphor-icons/react";

export function NewsletterForm() {
  return (
    <form
      className="mt-5 flex max-w-sm items-stretch border border-[var(--glass-dark-border)]"
      onSubmit={(e) => e.preventDefault()}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        className="min-h-[48px] w-full bg-transparent px-4 text-sm text-on-dark placeholder:text-on-dark-muted/60 outline-none"
      />
      <button
        type="submit"
        className="flex min-h-[48px] items-center gap-2 bg-gold px-5 text-sm font-medium text-ivory transition-colors hover:bg-brass"
      >
        <span className="hidden sm:inline">Subscribe</span>
        <PaperPlaneRight size={16} weight="bold" aria-hidden />
      </button>
    </form>
  );
}
