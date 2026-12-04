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
    siteName: "Fuck You Club",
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

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://fuckyouclub.xyz/#organization",
      name: "Fuck You Club",
      url: "https://fuckyouclub.xyz",
      logo: "https://fuckyouclub.xyz/brand/fuck-you-club-logo-transparent.png",
      description:
        "An invite-only global collective of entrepreneurs, builders and independent thinkers.",
      sameAs: ["https://www.instagram.com/fuckyouclub.xyz/"],
    },
    {
      "@type": "WebPage",
      "@id": "https://fuckyouclub.xyz/about#webpage",
      url: "https://fuckyouclub.xyz/about",
      name: "About Fuck You Club | Global Entrepreneur & Startup Community",
      description:
        "Discover Fuck You Club, a global entrepreneur community connecting founders, startup builders, creators and independent thinkers to learn, collaborate and build together.",
      isPartOf: {
        "@id": "https://fuckyouclub.xyz/#website",
      },
      about: {
        "@id": "https://fuckyouclub.xyz/#organization",
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd),
        }}
      />
      <AboutMagazine />
    </>
  );
}
