"use client";

import { motion } from "motion/react";
import { Instagram, type LucideIcon } from "lucide-react";
import { Barcode } from "@/components/Barcode";

interface SocialLink {
  name: string;
  href: string;
  ariaLabel: string;
  icon: LucideIcon;
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/fuckyouclub.xyz/",
    ariaLabel: "FUCK YOU CLUB on Instagram",
    icon: Instagram,
  },
];

export function HeroFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 1.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative z-20 flex w-full items-end justify-between px-5 pb-5 sm:px-8 sm:pb-7 lg:px-12 lg:pb-8"
    >
      {/* Left: EST. 2026 + discreet social links */}
      <div className="flex items-center gap-4 sm:gap-5">
        <span className="font-mono text-[11px] tracking-[0.22em] text-secondary uppercase tabular-nums">
          EST. 2026
        </span>

        <div className="h-3 w-px bg-white/15 hidden sm:block" aria-hidden="true" />

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map(({ name, href, ariaLabel, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="text-secondary transition-all duration-200 ease-out hover:-translate-y-0.5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Icon className="size-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      {/* Right: Decorative barcode */}
      <Barcode />
    </motion.footer>
  );
}
