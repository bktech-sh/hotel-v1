import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { CaretRight, Ruler, Mountains, User } from "@phosphor-icons/react/dist/ssr";
import { ROOMS } from "@/lib/content";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { RoomGallery } from "@/components/booking/RoomGallery";
import { RoomReviews } from "@/components/booking/RoomReviews";
import { RoomBookingSection } from "@/components/booking/RoomBookingSection";
import { roomGallery, roomRating, roomReviews } from "@/components/booking/types";

export function generateStaticParams() {
  return ROOMS.map((room) => ({ roomId: room.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ roomId: string }>;
}): Promise<Metadata> {
  const { roomId } = await params;
  const room = ROOMS.find((r) => r.id === roomId);
  return { title: room ? room.name : "Room not found" };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = await params;
  const room = ROOMS.find((r) => r.id === roomId);
  if (!room) notFound();

  const photos = roomGallery(room);
  const rating = roomRating(room);
  const reviews = roomReviews(room);

  return (
    <>
      <Navbar />

      <main id="main" className="flex-1 bg-background text-foreground">
        <div className="h-20 bg-ink" aria-hidden />

        <div className="mx-auto max-w-7xl px-6 pt-8 pb-(--space-section) lg:px-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-gold">Home</Link>
            <CaretRight size={12} weight="bold" aria-hidden />
            <Link href="/book" className="transition-colors hover:text-gold">Rooms &amp; Suites</Link>
            <CaretRight size={12} weight="bold" aria-hidden />
            <span className="text-foreground">{room.name}</span>
          </nav>

          <div className="mt-6">
            <RoomGallery photos={photos} roomName={room.name} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_22rem]">
            <div>
              <p className="eyebrow text-[0.6rem] text-gold">{room.tagline}</p>
              <h1 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] text-foreground">{room.name}</h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Grand Malindo Hotel · Bukittinggi, West Sumatra, Indonesia
              </p>

              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y border-border py-5 text-sm text-muted-foreground">
                <Spec icon={<Ruler size={17} weight="light" aria-hidden />} value={room.size} />
                <Spec icon={<Mountains size={17} weight="light" aria-hidden />} value={room.view} />
                <Spec icon={<User size={17} weight="light" aria-hidden />} value={room.sleeps} />
              </dl>

              <p className="mt-6 leading-relaxed text-muted-foreground">{room.description}</p>

              <div className="mt-10">
                <RoomReviews rating={rating} reviewCount={reviews.length * 43} reviews={reviews} />
              </div>
            </div>

            <div className="lg:sticky lg:top-28 lg:self-start">
              <Suspense fallback={null}>
                <RoomBookingSection room={room} />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function Spec({ icon, value }: { icon: React.ReactNode; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-gold">{icon}</span>
      {value}
    </div>
  );
}
