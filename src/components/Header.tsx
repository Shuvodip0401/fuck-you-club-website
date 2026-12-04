"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const NAV_ITEMS = [{ label: "ABOUT", href: "/about" }] as const;

interface HeaderProps {
  onJoinClick: () => void;
}

export function Header({ onJoinClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 1.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative z-20 flex w-full items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12 lg:pt-8"
    >
      <a
        href="#"
        className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label="FUCK YOU CLUB .XYZ Home"
      >
        <div className="relative size-6 sm:size-7 overflow-hidden rounded-[6px] shrink-0 transition-transform duration-200 ease-out group-hover:scale-105">
          <Image
            src="/brand/fuck-you-club-icon.png"
            alt="Fuck You Club crow icon"
            width={1254}
            height={1254}
            priority
            className="size-full object-cover"
          />
        </div>
        <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.18em] text-foreground uppercase">
          FUCK YOU CLUB{" "}
          <span className="text-secondary transition-colors duration-200 group-hover:text-accent">
            .XYZ
          </span>
        </span>
      </a>

      <nav aria-label="Primary Navigation" className="flex items-center gap-5 sm:gap-7">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="hidden sm:inline-block relative font-mono text-[11px] tracking-[0.2em] text-secondary uppercase transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:after:scale-x-100"
          >
            {item.label}
          </Link>
        ))}

        <button
          type="button"
          onClick={onJoinClick}
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.2em] text-foreground uppercase transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent cursor-pointer"
        >
          <span>JOIN</span>
          <ArrowRight
            className="size-3.5 text-accent transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </nav>
    </motion.header>
  );
}
