import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import AIChat from "@/components/ui/AIChat";

import { SITE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: SITE.title,
    template: `%s — ${SITE.name}`,
  },

  description: SITE.description,

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: SITE.title,
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
};

// Critical theme script — prevents flash of wrong theme on load
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    var shouldUseDark =
      stored === "dark" ||
      (stored === null && prefersDark);
    document.documentElement.classList.toggle(
      "dark",
      shouldUseDark
    );
  } catch (error) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={inter.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
      </head>

      <body className="font-text antialiased">
        <SmoothScroll />

        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />

        {/* AI Chat */}
        <AIChat />
       
      </body>
    </html>
  );
}