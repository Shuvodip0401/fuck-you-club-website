import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Newsreader } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fuckyouclub.xyz"),
  title: "FUCK YOU CLUB — Something Is Cooking.",
  description:
    "A global collective of entrepreneurs. Official landing page for FUCK YOU CLUB at fuckyouclub.xyz. EST. 2026.",
  applicationName: "FUCK YOU CLUB",
  keywords: [
    "FUCK YOU CLUB",
    "fuckyouclub.xyz",
    "entrepreneurs collective",
    "creative studio",
    "underground collective",
  ],
  authors: [{ name: "FUCK YOU CLUB" }],
  openGraph: {
    type: "website",
    url: "https://fuckyouclub.xyz",
    siteName: "FUCK YOU CLUB",
    title: "FUCK YOU CLUB — Something Is Cooking.",
    description: "A global collective of entrepreneurs. EST. 2026.",
    images: [
      {
        url: "/brand/a_dramatic_high_contrast_black_background_with_a_c.png",
        width: 1672,
        height: 941,
        alt: "FUCK YOU CLUB — Dramatic raven on pure black",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FUCK YOU CLUB — Something Is Cooking.",
    description: "A global collective of entrepreneurs. EST. 2026.",
    images: ["/brand/a_dramatic_high_contrast_black_background_with_a_c.png"],
  },
  icons: {
    icon: [
      {
        url: "/brand/fuck-you-club-icon.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/brand/fuck-you-club-icon.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${newsreader.variable}`}
    >
      <body className="bg-background text-foreground antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
