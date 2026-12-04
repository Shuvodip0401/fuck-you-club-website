import type { Metadata } from "next";
import { AboutMagazine } from "@/components/AboutMagazine";

export const metadata: Metadata = {
  title: "About Fuck You Club | Global Entrepreneur & Startup Community",
  description:
    "Discover Fuck You Club, a global entrepreneur community connecting founders, startup builders, creators and independent thinkers to learn, collaborate and build together.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "global entrepreneur community",
    "entrepreneur network",
    "startup founders community",
    "business networking community",
    "community for entrepreneurs",
    "startup collaboration",
    "entrepreneurship resources",
    "startup learning community",
    "connect with entrepreneurs",
  ],
  openGraph: {
    type: "website",
    url: "https://fuckyouclub.xyz/about",
    siteName: "FUCK YOU CLUB",
    title: "About Fuck You Club | Global Entrepreneur & Startup Community",
    description:
      "Discover Fuck You Club, a global entrepreneur community connecting founders, startup builders, creators and independent thinkers to learn, collaborate and build together.",
    images: [
      {
        url: "/brand/a_dramatic_high_contrast_black_background_with_a_c.png",
        width: 1672,
        height: 941,
        alt: "About Fuck You Club — Global Entrepreneur & Startup Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Fuck You Club | Global Entrepreneur & Startup Community",
    description:
      "Discover Fuck You Club, a global entrepreneur community connecting founders, startup builders, creators and independent thinkers to learn, collaborate and build together.",
    images: ["/brand/a_dramatic_high_contrast_black_background_with_a_c.png"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FUCK YOU CLUB",
  url: "https://fuckyouclub.xyz",
  logo: "https://fuckyouclub.xyz/brand/fuck-you-club-icon.png",
  foundingDate: "2026",
  description:
    "A global community for entrepreneurs, startup founders, creators, builders and independent thinkers.",
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd),
        }}
      />
      <AboutMagazine />
    </>
  );
}
