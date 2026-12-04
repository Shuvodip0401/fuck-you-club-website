import type { MetadataRoute } from "next";

export default function Sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fuckyouclub.xyz",
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://fuckyouclub.xyz/about",
      lastModified: new Date("2026-12-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
