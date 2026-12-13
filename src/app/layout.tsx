import CustomCursor from "@/components/CustomCursor";
import { SITE_URL } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
    verification: {
    google: "ISkGKfM0yQWwVAYmF8FKOXmIcgWkKRqcNAk3BooI158",
  },
  metadataBase: new URL(SITE_URL),
  title: {
    default: "a2m8r | Automation & Custom Software Agency",
    template: "%s | a2m8r",
  },
  description:
    "a2m8r automates the work you shouldn't be doing and builds the custom websites, web apps, and AI agents your business needs. Get a free workflow audit.",
  keywords: [
    "automation agency",
    "workflow automation",
    "AI agents",
    "custom software development",
    "n8n automation",
    "WhatsApp automation",
    "Next.js development agency",
    "a2m8r",
  ],
  applicationName: "a2m8r",
  authors: [{ name: "a2m8r" }],
  creator: "a2m8r",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "a2m8r",
    title: "a2m8r | Automation & Custom Software Agency",
    description:
      "We automate the work you shouldn't be doing and build the custom websites, web apps, and AI agents you need. Get a free audit.",
  },
  twitter: {
    card: "summary_large_image",
    title: "a2m8r | Automation & Custom Software Agency",
    description:
      "We automate the work you shouldn't be doing and build the custom websites, web apps, and AI agents you need. Get a free audit.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0E13",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <div aria-hidden="true" className="aurora">
          <span />
          <span />
          <span />
        </div>
        <div aria-hidden="true" className="grain" />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}