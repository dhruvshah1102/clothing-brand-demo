import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LA — Himalayan Craft Brand from Sikkim",
  description: "Handmade textiles, dhurries, and lifestyle objects co-created with indigenous Lepcha communities in Dzongu, North Sikkim. Supported by UNDP India.",
  keywords: ["LA", "Himalayan Craft", "Sikkim", "Lepcha", "Handmade Dhurries", "Nettle Fiber", "Creative Mountain Economy", "Dzongu"],
  authors: [{ name: "LA Brand" }],
};

import SmoothScroll from "../components/SmoothScroll";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} scroll-smooth antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined' && sessionStorage.getItem('la_intro_played') === 'true') {
                document.documentElement.classList.add('intro-played');
              }
            `
          }}
        />
      </head>
      <body className="bg-brand-cream text-brand-charcoal min-h-screen font-sans">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

