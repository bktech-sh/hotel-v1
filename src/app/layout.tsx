import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import "./globals.css";

// Design system: "Classic Elegant" pairing (ui-ux-pro-max --domain typography)
// Playfair Display = high-contrast editorial display; Inter = refined humanist body.
const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://grandmalindo.example";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Grand Malindo Hotel — Highland Sanctuary, West Sumatra",
    template: "%s · Grand Malindo Hotel",
  },
  description:
    "A private highland retreat above Bukittinggi in the Minangkabau highlands of West Sumatra. Suites and villas framed by volcanic ridgelines, Padang haute cuisine, and quiet, unhurried luxury.",
  keywords: [
    "Grand Malindo Hotel",
    "luxury hotel West Sumatra",
    "Bukittinggi hotel",
    "Minangkabau highlands resort",
    "Sumatera Barat luxury",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Grand Malindo Hotel",
    title: "Grand Malindo Hotel — Highland Sanctuary, West Sumatra",
    description:
      "A private highland retreat above Bukittinggi in the Minangkabau highlands of West Sumatra.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Grand Malindo Hotel — poolside pavilions and palms at dusk, a luxury highland retreat in West Sumatra, Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grand Malindo Hotel — Highland Sanctuary, West Sumatra",
    description:
      "A private highland retreat above Bukittinggi in the Minangkabau highlands of West Sumatra.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <WhatsAppFab />
      </body>
    </html>
  );
}
