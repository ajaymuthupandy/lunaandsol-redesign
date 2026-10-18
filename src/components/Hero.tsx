"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { waLink } from "@/lib/wa";
import { classes } from "@/data/classes";
import { team } from "@/data/team";

const minutes = classes.map((c) => c.minutes);

/** Fact strip along the bottom of the hero */
const facts = [
  { value: classes.length, label: "class styles" },
  { value: team.length, label: "instructors" },
  { value: 2, label: "studios · Luna & Sol" },
  { value: `${Math.min(...minutes)}–${Math.max(...minutes)}`, label: "minutes per class" },
  { value: "All", label: "levels welcome" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    // Fills exactly one screen, so the next section never peeks in on load
    <section id="top" className="flex min-h-svh flex-col bg-olive pt-28 text-cream md:pt-20">
      <div className="mx-auto grid w-full max-w-[88rem] flex-1 items-center gap-6 px-4 py-4 md:gap-8 md:px-6 md:py-6 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        <div className="lg:col-span-6 lg:self-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="font-display text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[1.07] font-bold tracking-tight text-balance text-white"
          >
            Reformer, Mat, Barre &amp; Yoga
            <span className="block text-cream">in Berawa, Bali.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease }}
            className="mt-5 max-w-md text-base text-cream md:text-lg"
          >
            Two studios, Luna &amp; Sol. One flow for every level.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[30px] bg-cream px-7 py-3 text-sm font-medium text-olive-ink transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Book a class
            </a>
            <a
              href="#classes"
              className="rounded-[30px] border border-sand/70 px-7 py-3 text-sm text-cream transition-colors hover:bg-sand/10"
            >
              See classes
            </a>
          </motion.div>
        </div>

        {/* Photo mosaic: no entry animation, so the main photo paints immediately */}
        <div
          className="grid h-[214px] grid-cols-3 grid-rows-2 gap-3 sm:h-[420px] md:gap-4 lg:col-span-6 lg:h-auto lg:min-h-[360px]"
        >
          <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/class/hiit-mat.webp"
              alt="HIIT that Mat class at Luna & Sol"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 34vw, 66vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/class/powerhouse-reformer.webp"
              alt="Powerhouse Reformer class"
              fill
              sizes="(min-width: 1024px) 17vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="relative overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/class/yin-yoga.webp"
              alt="Yin Yoga class"
              fill
              sizes="(min-width: 1024px) 17vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-sand/30">
        <dl className="mx-auto grid w-full max-w-[88rem] grid-cols-2 gap-y-3 px-4 py-4 sm:grid-cols-5 sm:py-5 sm:divide-x sm:divide-sand/30 md:px-6">
          {facts.map((f) => (
            <div key={f.label} className="last:col-span-2 sm:px-4 sm:first:pl-0 sm:last:col-span-1 lg:px-6">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-xl font-bold text-cream sm:text-2xl md:text-3xl">{f.value}</dd>
              <dd className="text-xs tracking-wide text-cream md:text-sm">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
