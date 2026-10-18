"use client";

import Image from "next/image";
import { forwardRef, useId, useState } from "react";
import { motion } from "motion/react";
import { variantLabels, type StudioClass, type Variant } from "@/data/classes";
import { waLink } from "@/lib/wa";

export type TileSize = "sm" | "lg";

const span: Record<TileSize, string> = {
  sm: "",
  lg: "col-span-2 row-span-2",
};

/** Hover reveal only on devices that can hover; touch uses the tap toggle */
const reveal = "[@media(hover:hover)]:group-hover";

function Stars({ count }: { count: number }) {
  return (
    <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-ink/55 px-2 py-0.5 text-xs text-cream">
      <span aria-hidden="true" className="tracking-[-1px] text-[#f2c14e]">★★★★★</span>
      {count} {count === 1 ? "review" : "reviews"}
    </span>
  );
}

type Props = {
  item: StudioClass;
  size: TileSize;
  /** Set when the grid is filtered to Bestie or Gangs */
  variant?: Variant;
};

export const ClassTile = forwardRef<HTMLElement, Props>(function ClassTile({ item, size, variant }, ref) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const big = size === "lg";

  const level = (variant && item.variants?.[variant]?.level) || item.level;
  const meta = `${item.minutes} mins · ${level}`;
  const badges = variant ? [variant] : (Object.keys(item.variants ?? {}) as Variant[]);
  const bookName = variant ? `${variantLabels[variant]} – ${item.name}` : item.name;
  const nameSize = big ? "text-2xl md:text-3xl" : "text-sm md:text-base";

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      data-open={open}
      onMouseLeave={() => setOpen(false)}
      className={`group relative overflow-hidden rounded-[var(--radius-card)] bg-sand ${span[size]}`}
    >
      <Image
        src={item.image}
        alt={item.name}
        fill
        sizes={big ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
        style={item.focus ? { objectPosition: item.focus } : undefined}
        className={`object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] ${reveal}:scale-105`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

      {/* Whole tile toggles the details for touch and keyboard users */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${open ? "Hide" : "Show"} details for ${item.name}`}
        onClick={() => setOpen((o) => !o)}
        className="absolute inset-0 z-10 cursor-pointer rounded-[var(--radius-card)] focus-visible:outline-offset-[-3px]"
      />

      {/* Bestie / Gangs availability */}
      {badges.length > 0 && (
        <ul className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
          {badges.map((b) => (
            <li key={b} className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-olive-ink">
              {b === "bestie" ? "Bestie" : "Gangs"}
            </li>
          ))}
        </ul>
      )}

      {/* Touch hint that the tile opens */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-20 grid size-7 place-items-center rounded-full bg-cream text-lg leading-none text-olive-ink transition-transform group-data-[open=true]:rotate-45 [@media(hover:hover)]:hidden"
      >
        +
      </span>

      {/* Details panel */}
      <div
        id={panelId}
        className={`absolute inset-0 z-20 flex translate-y-full flex-col justify-end bg-olive-ink/95 p-3 pb-16 text-cream transition-transform duration-500 ease-[var(--ease-out-soft)] group-data-[open=true]:translate-y-0 md:p-5 md:pb-5 md:pr-28 ${reveal}:translate-y-0`}
      >
        <p className="text-xs font-bold text-cream/90">{meta}</p>
        <p aria-hidden="true" className={`font-display font-bold leading-tight ${nameSize}`}>
          {item.name}
        </p>
        <p className={`mt-1.5 text-cream/90 ${big ? "text-sm md:text-base" : "line-clamp-3 text-xs md:text-sm"}`}>
          {item.blurb}
        </p>
      </div>

      {/* Resting label + always-visible Book button */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col gap-2 p-3 md:flex-row md:items-end md:justify-between md:gap-3 md:p-4">
        <div
          className={`min-w-0 transition-opacity duration-300 group-data-[open=true]:opacity-0 ${reveal}:opacity-0`}
        >
          {item.reviews ? <Stars count={item.reviews} /> : null}
          <h3 className={`font-display font-bold leading-tight text-white ${nameSize}`}>{item.name}</h3>
          <p className="mt-0.5 text-xs font-bold text-cream/90">{meta}</p>
        </div>
        <a
          href={waLink(`Hi Luna & Sol, I'd like to book ${bookName}.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Book ${bookName} on WhatsApp`}
          className="pointer-events-auto inline-flex h-11 shrink-0 items-center md:h-10 self-start rounded-[30px] bg-cream px-4 text-sm font-medium text-olive-ink transition-colors hover:bg-white md:self-auto md:px-5"
        >
          Book
        </a>
      </div>
    </motion.article>
  );
});
