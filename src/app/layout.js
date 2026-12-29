import { Suspense } from "react";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import CursorAura from "@/components/ui/CursorAura";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com"
).replace(/\/+$/, "");

const defaultTitle = "CODE & DESIGN — Graphic Design & Web Development";
const defaultDescription =
  "Creative Designer & Web Developer portfolio and admin dashboard built with Next.js.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: "%s | CODE & DESIGN",
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "CODE & DESIGN",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CODE & DESIGN Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "CODE & DESIGN",
  url: siteUrl,
  jobTitle: ["Graphic Designer", "Full-Stack MERN Developer"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#060B11] font-sans text-[#F3F7FA] antialiased selection:bg-[#10B981]/30 selection:text-[#6EE7B7]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-32 -left-32 z-0 h-96 w-96 rounded-full bg-[#0D9488]/20 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-24 -right-32 z-0 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-[130px]"
          />
          <CursorAura />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Suspense fallback={<div className="min-h-screen" />}>
              <AppShell>{children}</AppShell>
            </Suspense>
          </div>
        </div>
      </body>
    </html>
  );
}