import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Reserve Your Stay",
};

export default function BookPage() {
  return (
    <>
      <Navbar />

      <main id="main" className="flex-1 bg-background text-foreground">
        <div className="h-20 bg-ink" aria-hidden />
        <section className="px-6 pt-16 pb-[var(--space-section)] lg:px-10">
          <div className="mx-auto max-w-7xl">
            <BookingFlow />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
