import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const manrope = localFont({
  src: [{ path: "./fonts/Manrope-latin.woff2", weight: "400 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

const playfair = localFont({
  src: [
    {
      path: "./fonts/PlayfairDisplay-latin.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "./fonts/PlayfairDisplay-Italic-latin.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Iowan Old Style", "Georgia", "serif"],
});

const greatVibes = localFont({
  src: [{ path: "./fonts/GreatVibes-latin.woff2", weight: "400", style: "normal" }],
  variable: "--font-great-vibes",
  display: "swap",
  fallback: ["Brush Script MT", "cursive"],
});

const title = "Happy Birthday, Sharifa | December 24";
const description =
  "A candle-lit birthday celebration from Maxim for Sharifa, favourite memories, film reels, a birthday wish, and a letter sealed with love. Happy birthday, Sharifa!";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Happy Birthday, Sharifa - December 24",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Sharifa's Birthday",
  authors: [{ name: "Maxim" }],
  creator: "Maxim",
  keywords: ["Sharifa", "Happy Birthday", "December 24", "Birthday Celebration"],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Sharifa's Birthday",
    locale: "en_US",
    url: "/",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#170611",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} ${greatVibes.variable}`}
    >
      <body>
        {children}
        {/* Vercel's analytics scripts only exist on Vercel deployments. */}
        {process.env.VERCEL ? (
          <>
            <Suspense fallback={null}>
              <Analytics />
            </Suspense>
            <Suspense fallback={null}>
              <SpeedInsights />
            </Suspense>
          </>
        ) : null}
      </body>
    </html>
  );
}
