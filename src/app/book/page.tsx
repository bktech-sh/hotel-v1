import { Suspense } from "react";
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
        <section className="px-6 pt-10 pb-(--space-section) lg:px-10">
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={null}>
              <BookingFlow />
            </Suspense>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
