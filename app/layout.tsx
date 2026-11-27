import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Providers } from "./providers";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rohitmandavkar.vercel.app"),
  title: {
    default: "Rohit Mandavkar — Web Engineer",
    template: "%s — Rohit Mandavkar",
  },
  description:
    "Web engineer building tools, platforms, and infrastructure for the web. CS student at BITS Pilani WILP, currently focused on web engineering, DevOps, and AI/ML.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Rohit Mandavkar",
    title: "Rohit Mandavkar — Web Engineer",
    description:
      "Web engineer building tools, platforms, and infrastructure for the web.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Mandavkar — Web Engineer",
    description:
      "Web engineer building tools, platforms, and infrastructure for the web.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
    { media: "(prefers-color-scheme: light)", color: "#f9f9f9" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <Providers>
          <div id="site" className="flex min-h-svh flex-col">
            <SiteHeader />
            <div className="flex-1">{children}</div>
            <SiteFooter />
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
