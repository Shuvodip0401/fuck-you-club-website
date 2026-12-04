import type { Metadata } from "next";
import { LandingHero } from "@/components/LandingHero";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <LandingHero />;
}
