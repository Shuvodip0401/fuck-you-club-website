import type { Metadata } from "next";
import { LandingHero } from "@/components/LandingHero";

export const metadata: Metadata = {
  title: "Fuck You Club — A Global Community for Entrepreneurs & Builders",
  description:
    "Fuck You Club is an invite-only global community for entrepreneurs, startup founders, builders and independent thinkers to connect, learn, collaborate and build together.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://fuckyouclub.xyz",
    siteName: "Fuck You Club",
    title: "Fuck You Club — A Global Community for Entrepreneurs & Builders",
    description:
      "Fuck You Club is an invite-only global community for entrepreneurs, startup founders, builders and independent thinkers to connect, learn, collaborate and build together.",
    images: [
      {
        url: "/brand/a_dramatic_high_contrast_black_background_with_a_c.png",
        width: 1672,
        height: 941,
        alt: "Fuck You Club — A Global Community for Entrepreneurs & Builders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fuck You Club — A Global Community for Entrepreneurs & Builders",
    description:
      "Fuck You Club is an invite-only global community for entrepreneurs, startup founders, builders and independent thinkers to connect, learn, collaborate and build together.",
    images: ["/brand/a_dramatic_high_contrast_black_background_with_a_c.png"],
  },
};

const homeJsonLd = {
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
      "@type": "WebSite",
      "@id": "https://fuckyouclub.xyz/#website",
      name: "Fuck You Club",
      url: "https://fuckyouclub.xyz",
      description:
        "Fuck You Club is an invite-only global community for entrepreneurs, startup founders, builders and independent thinkers to connect, learn, collaborate and build together.",
      publisher: {
        "@id": "https://fuckyouclub.xyz/#organization",
      },
    },
    {
      "@type": "WebPage",
      "@id": "https://fuckyouclub.xyz/#webpage",
      url: "https://fuckyouclub.xyz",
      name: "Fuck You Club — A Global Community for Entrepreneurs & Builders",
      description:
        "Fuck You Club is an invite-only global community for entrepreneurs, startup founders, builders and independent thinkers to connect, learn, collaborate and build together.",
      isPartOf: {
        "@id": "https://fuckyouclub.xyz/#website",
      },
      about: {
        "@id": "https://fuckyouclub.xyz/#organization",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd),
        }}
      />
      <LandingHero />
    </>
  );
}
