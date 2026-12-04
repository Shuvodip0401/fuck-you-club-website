"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Header } from "@/components/Header";
import { HeroFooter } from "@/components/HeroFooter";
import { InviteDialog } from "@/components/InviteDialog";

const HEADLINE_WORDS = [
  { text: "SOMETHING", accent: false },
  { text: "IS", accent: false },
  { text: "COOKING.", accent: true },
] as const;

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function LandingHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [inviteOpen, setInviteOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);

  return (
    <main className="relative bg-background text-foreground">
      {/* Primary 100svh Cinematic Hero */}
      <section
        ref={heroRef}
        aria-label="FUCK YOU CLUB Hero"
        className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-background"
      >
        {/* Background: Raven image with fade-in + subtle scroll parallax */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_CINEMATIC }}
          style={{ y: backgroundY, opacity: backgroundOpacity }}
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
        >
          <Image
            src="/brand/a_dramatic_high_contrast_black_background_with_a_c.png"
            alt=""
            fill
            priority
            fetchPriority="high"
            quality={92}
            sizes="100vw"
            className="object-cover object-[66%_center] md:object-center"
          />
          {/* Subtle solid scrim to preserve raven visibility while keeping center logo crisp */}
          <div className="absolute inset-0 bg-black/30" />
        </motion.div>

        {/* Minimal Top Header */}
        <Header onJoinClick={() => setInviteOpen(true)} />

        {/* Centerpiece: Original Transparent Logo + Staggered Headline + Supporting Copy + CTA */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 py-8 text-center sm:px-8">
          {/* Supplied Main Logo — Original Proportions Preserved */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.35, ease: EASE_CINEMATIC }}
            className="mb-4 sm:mb-6"
          >
            <Image
              src="/brand/fuck-you-club-logo-transparent.png"
              alt="FUCK YOU CLUB .XYZ"
              width={1254}
              height={1254}
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 220px, (max-width: 768px) 270px, (max-width: 1024px) 320px, 350px"
              className="aspect-square h-auto w-[210px] object-contain sm:w-[270px] md:w-[320px] lg:w-[350px]"
            />
          </motion.div>

          {/* Main Headline: Staggered Word Reveal */}
          <h1 className="flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-1 text-[clamp(1.75rem,1rem+3.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.02em] text-balance uppercase">
            {HEADLINE_WORDS.map((word, index) => (
              <motion.span
                key={word.text}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.72 + index * 0.09,
                  ease: EASE_CINEMATIC,
                }}
                className={word.accent ? "text-accent" : "text-foreground"}
              >
                {word.text}
              </motion.span>
            ))}
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1, ease: EASE_CINEMATIC }}
            className="mt-3.5 max-w-md font-mono text-[11px] sm:text-xs tracking-[0.22em] text-secondary text-pretty uppercase"
          >
            A GLOBAL COLLECTIVE OF ENTREPRENEURS.
          </motion.p>
        </div>

        {/* Bottom Hero Bar */}
        <HeroFooter />
      </section>

      {/* Minimal Scroll Continuation Strip */}
      <footer
        id="collective"
        aria-label="Colophon"
        className="border-t border-white/10 bg-background px-5 py-8 sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <Image
            src="/brand/fuck-you-club-footer-logo.png"
            alt="FUCK YOU CLUB .XYZ"
            width={2172}
            height={724}
            loading="lazy"
            sizes="180px"
            className="h-auto w-36 sm:w-44 object-contain opacity-90"
          />
          <p className="font-mono text-[11px] tracking-[0.22em] text-secondary uppercase text-center sm:text-right">
            FUCKYOUCLUB.XYZ — BY INVITATION · EST. 2026
          </p>
        </div>
      </footer>
      {/* Invite-Only Join Popup */}
      <AnimatePresence>
        {inviteOpen && <InviteDialog onClose={() => setInviteOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
