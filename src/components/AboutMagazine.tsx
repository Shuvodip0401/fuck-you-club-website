"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { InviteDialog } from "@/components/InviteDialog";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const WHAT_WE_DO = [
  {
    index: "01",
    title: "CONNECT",
    body: "Meet entrepreneurs, founders, creators and independent thinkers from around the world.",
  },
  {
    index: "02",
    title: "LEARN",
    body: "Exchange knowledge, discover useful resources, develop skills and learn from real experiences.",
  },
  {
    index: "03",
    title: "BUILD",
    body: "Find collaborators, explore startup ideas and work together on meaningful projects.",
  },
  {
    index: "04",
    title: "GROW",
    body: "Share experiences, discover opportunities and grow alongside an ambitious community.",
  },
] as const;

const AUDIENCE_LIST = [
  "Aspiring entrepreneurs.",
  "Startup founders.",
  "Independent builders.",
  "Freelancers and creators.",
  "Students interested in entrepreneurship.",
  "Business owners.",
  "People exploring new ideas.",
] as const;

const MANIFESTO_LINES = [
  { text: "WE BUILD.", accent: false },
  { text: "WE FAIL.", accent: false },
  { text: "WE LEARN.", accent: false },
  { text: "WE COLLABORATE.", accent: false },
  { text: "WE BUILD AGAIN.", accent: true },
] as const;

export function AboutMagazine() {
  const [inviteOpen, setInviteOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background text-foreground px-3 py-4 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
      {/* Floating MAIN PAGE pill on wide viewports (reference-inspired) */}
      <div className="mx-auto mb-4 flex w-full max-w-[1040px] items-center justify-between xl:mb-0">
        <Link
          href="/"
          className="xl:fixed xl:top-8 xl:left-8 z-30 inline-flex items-center gap-2 rounded-full border border-accent/80 bg-background px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-foreground uppercase transition-colors duration-200 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <ArrowLeft className="size-3" aria-hidden="true" />
          <span>MAIN PAGE</span>
        </Link>

        <span className="font-mono text-[10px] tracking-[0.22em] text-secondary uppercase xl:hidden">
          ISSUE 01 — ABOUT
        </span>
      </div>

      {/* Off-white Editorial Magazine Sheet */}
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className="mx-auto w-full max-w-[1040px] bg-editorial text-black"
      >
        {/* Editorial Masthead */}
        <header className="flex items-center justify-between border-b border-black/15 px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <div className="relative size-6 overflow-hidden rounded-[5px] shrink-0">
              <Image
                src="/brand/fuck-you-club-icon.png"
                alt="Fuck You Club crow icon"
                width={1254}
                height={1254}
                priority
                className="size-full object-cover"
              />
            </div>
            <span className="font-sans text-sm font-bold tracking-tight uppercase">
              FUCK YOU CLUB
            </span>
          </Link>

          <nav
            aria-label="About Sections"
            className="hidden md:flex items-center gap-6 font-mono text-[10px] tracking-[0.2em] text-black/65 uppercase"
          >
            <a
              href="#who-we-are"
              className="transition-colors duration-200 hover:text-black"
            >
              WHO WE ARE
            </a>
            <a
              href="#philosophy"
              className="transition-colors duration-200 hover:text-black"
            >
              PHILOSOPHY
            </a>
            <a
              href="#what-we-do"
              className="transition-colors duration-200 hover:text-black"
            >
              WHAT WE DO
            </a>
            <a
              href="#manifesto"
              className="transition-colors duration-200 hover:text-black"
            >
              MANIFESTO
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-black uppercase transition-colors duration-200 hover:text-accent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>JOIN</span>
            <ArrowRight
              className="size-3.5 text-accent transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </header>

        {/* Masthead Display Title */}
        <div className="border-b border-black/15 px-5 py-6 sm:px-8 sm:py-8 text-center">
          <p className="font-mono text-[10px] tracking-[0.28em] text-black/55 uppercase">
            GLOBAL ENTREPRENEUR COLLECTIVE · FUCKYOUCLUB.XYZ
          </p>
          <p
            aria-hidden="true"
            className="mt-2 font-sans text-[clamp(2.25rem,1.2rem+5.2vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-black uppercase"
          >
            ABOUT THE CLUB
          </p>
        </div>

        {/* SECTION 01 — INTRODUCTION */}
        <section
          id="who-we-are"
          aria-labelledby="heading-who-we-are"
          className="grid grid-cols-1 border-b border-black/15 lg:grid-cols-12"
        >
          {/* Left Lead Story Column */}
          <div className="border-b border-black/15 p-5 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-10">
            <motion.div
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
              className="overflow-hidden bg-black"
            >
              <Image
                src="/brand/a_dramatic_high_contrast_black_background_with_a_c.png"
                alt="High-contrast raven emblem representing Fuck You Club"
                width={1672}
                height={941}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 580px"
                className="aspect-[16/9] h-auto w-full object-cover object-center"
              />
            </motion.div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-black/20 px-3 py-1">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-black uppercase">
                WHO WE ARE
              </span>
            </div>

            <h1
              id="heading-who-we-are"
              className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-normal leading-[1.08] tracking-[-0.015em] text-black text-balance"
            >
              WE DON&apos;T WAIT FOR OPPORTUNITIES. WE BUILD THEM.
            </h1>
          </div>

          {/* Right Editorial Copy + Brand Emblem Column */}
          <div className="flex flex-col justify-between gap-8 p-5 sm:p-8 lg:col-span-5 lg:p-10">
            <div className="space-y-4 text-[15px] leading-[1.68] text-black/80 text-pretty">
              <p>
                Fuck You Club is a global community for entrepreneurs, startup
                founders, creators, builders and independent thinkers.
              </p>
              <p>
                We bring ambitious people together to exchange ideas, share
                knowledge, learn new skills, collaborate on projects and explore
                opportunities to build meaningful businesses.
              </p>
              <p className="font-medium text-black">
                We believe great ideas deserve action, ambitious people deserve
                a community, and building something meaningful should never be a
                lonely journey.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-black/15 pt-6">
              <div className="bg-black p-3">
                <Image
                  src="/brand/fuck-you-club-logo-transparent.png"
                  alt="FUCK YOU CLUB .XYZ official logo"
                  width={1254}
                  height={1254}
                  sizes="96px"
                  className="aspect-square h-auto w-20 sm:w-24 object-contain"
                />
              </div>
              <div className="text-right font-mono text-[10px] tracking-[0.2em] text-black/60 uppercase">
                <p>ISSUE 01</p>
                <p className="mt-1 text-accent">EST. 2026</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02 — OUR PHILOSOPHY */}
        <motion.section
          id="philosophy"
          aria-labelledby="heading-philosophy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 border-b border-black/15 lg:grid-cols-12"
        >
          <div className="border-b border-black/15 p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
            <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-accent uppercase">
              OUR PHILOSOPHY
            </p>
            <h2
              id="heading-philosophy"
              className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.12] tracking-[-0.015em] text-black text-balance"
            >
              THE WORLD DOESN&apos;T NEED MORE FOLLOWERS. IT NEEDS MORE
              BUILDERS.
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-4 p-5 sm:p-8 lg:col-span-7 lg:p-10 text-[15px] sm:text-base leading-[1.7] text-black/80 text-pretty">
            <p className="font-medium text-black">
              We question conventions, challenge limitations and believe in
              taking action.
            </p>
            <p>
              We are not here to follow someone else&apos;s blueprint. We are
              here to experiment, learn from failure, share what we know and
              create opportunities together.
            </p>
          </div>
        </motion.section>

        {/* SECTION 03 — WHAT WE DO */}
        <section
          id="what-we-do"
          aria-labelledby="heading-what-we-do"
          className="border-b border-black/15"
        >
          <div className="flex items-center justify-between border-b border-black/15 px-5 py-4 sm:px-8 lg:px-10">
            <h2
              id="heading-what-we-do"
              className="font-sans text-lg sm:text-xl font-bold tracking-tight text-black uppercase"
            >
              WHAT WE DO
            </h2>
            <span className="font-mono text-[10px] tracking-[0.22em] text-black/55 uppercase">
              01 — 04
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {WHAT_WE_DO.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className="flex flex-col justify-between gap-6 border-b border-black/15 p-5 sm:p-7 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-[0.18em] text-accent">
                    {item.index}
                  </span>
                  <span className="h-px w-8 bg-black/20" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-sans text-base font-bold tracking-wide text-black uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-black/75 text-pretty">
                    {item.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SECTION 04 — WHO IS THIS FOR? */}
        <motion.section
          id="who-is-this-for"
          aria-labelledby="heading-who-is-this-for"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 border-b border-black/15 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between border-b border-black/15 p-5 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-10">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-accent uppercase">
                WHO IS THIS FOR?
              </p>
              <h2
                id="heading-who-is-this-for"
                className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.1] tracking-[-0.015em] text-black text-balance"
              >
                YOU DON&apos;T NEED TO HAVE IT FIGURED OUT.
              </h2>
            </div>

            <p className="mt-6 text-[15px] leading-[1.68] text-black/80 text-pretty">
              You don&apos;t need to have a successful company already.
              Curiosity, ambition and a willingness to build matter more.
            </p>
          </div>

          <div className="p-5 sm:p-8 lg:col-span-6 lg:p-10">
            <p className="font-mono text-[10px] tracking-[0.22em] text-black/60 uppercase">
              THIS COMMUNITY IS FOR:
            </p>
            <ul className="mt-4 divide-y divide-black/15 border-t border-b border-black/15">
              {AUDIENCE_LIST.map((entry, idx) => (
                <li
                  key={entry}
                  className="flex items-center gap-3 py-3 text-sm sm:text-[15px] text-black/90"
                >
                  <span className="font-mono text-[10px] font-semibold text-accent tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* SECTION 05 — OUR MANIFESTO */}
        <section
          id="manifesto"
          aria-labelledby="heading-manifesto"
          className="border-b border-black/15 px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
        >
          <h2
            id="heading-manifesto"
            className="font-mono text-[10px] font-semibold tracking-[0.24em] text-accent uppercase"
          >
            OUR MANIFESTO
          </h2>

          <div className="mt-6 space-y-1.5 sm:space-y-2">
            {MANIFESTO_LINES.map((line, idx) => (
              <motion.p
                key={line.text}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE_EDITORIAL,
                }}
                className={`font-sans text-[clamp(2rem,1.1rem+4.8vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.03em] uppercase ${
                  line.accent ? "text-accent" : "text-black"
                }`}
              >
                {line.text}
              </motion.p>
            ))}
          </div>

          <p className="mt-8 font-serif text-lg sm:text-xl italic text-black/75">
            No permission required.
          </p>
        </section>

        {/* SECTION 06 — JOIN THE CLUB */}
        <section aria-labelledby="heading-join-club" className="p-5 sm:p-8 lg:p-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="rounded-2xl bg-accent px-6 py-10 text-center text-white sm:px-10 sm:py-14"
          >
            <h2
              id="heading-join-club"
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight uppercase"
            >
              SOMETHING IS COOKING.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm sm:text-base leading-relaxed text-white/90 text-pretty">
              Meet people who think differently, exchange ideas and build
              something together.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setInviteOpen(true)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-black px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-white uppercase transition-transform duration-200 ease-out hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>REQUEST AN INVITE</span>
                <ArrowRight
                  className="size-4 text-accent transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </section>
      </motion.main>

      {/* Dark Outer Magazine Footer */}
      <footer className="mx-auto mt-8 flex w-full max-w-[1040px] flex-col items-center justify-between gap-5 border-t border-white/15 pt-8 pb-6 sm:flex-row">
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <Image
            src="/brand/fuck-you-club-footer-logo.png"
            alt="FUCK YOU CLUB .XYZ"
            width={2172}
            height={724}
            loading="lazy"
            sizes="160px"
            className="h-auto w-36 sm:w-44 object-contain opacity-90"
          />
        </Link>

        <div className="flex items-center gap-6 font-mono text-[11px] tracking-[0.2em] uppercase">
          <Link
            href="/"
            className="text-secondary transition-colors duration-200 hover:text-white"
          >
            MAIN PAGE
          </Link>
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="text-white transition-colors duration-200 hover:text-accent cursor-pointer"
          >
            JOIN
          </button>
          <span className="text-secondary/70">EST. 2026</span>
        </div>
      </footer>

      {/* Shared Invite-Only Join Popup */}
      <AnimatePresence>
        {inviteOpen && <InviteDialog onClose={() => setInviteOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
