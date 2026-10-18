"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { classes, filters, variantLabels, type Filter, type StudioClass, type Variant } from "@/data/classes";
import { waLink } from "@/lib/wa";
import { ClassTile, type TileSize } from "./ClassTile";

const CELLS: Record<TileSize, number> = { sm: 1, lg: 4 };

const isVariant = (f: Filter): f is Variant => f === "bestie" || f === "gangs";

function matches(c: StudioClass, f: Filter) {
  if (f === "all") return true;
  if (isVariant(f)) return Boolean(c.variants?.[f]);
  return c.category === f;
}

// Static class names so Tailwind can see them
const FILL_MOBILE = ["hidden", "flex col-span-1"];
const FILL_DESKTOP = ["md:hidden", "md:flex md:col-span-1", "md:flex md:col-span-2", "md:flex md:col-span-3"];

/** Help tile that completes the last row, so a filter never leaves holes */
function FillerTile({ cells, filter }: { cells: number; filter: Filter }) {
  const mobile = cells % 2 ? 1 : 0;
  const desktop = (4 - (cells % 4)) % 4;
  if (!mobile && !desktop) return null;

  const what = isVariant(filter) ? variantLabels[filter] : "a class";
  return (
    <motion.div
      layout
      className={`${FILL_MOBILE[mobile]} ${FILL_DESKTOP[desktop]} flex-col justify-between rounded-[var(--radius-card)] bg-olive-ink p-4 text-cream md:p-5`}
    >
      <p className="font-display text-base leading-snug font-bold md:text-xl">
        Not sure which to pick? We’ll help you choose.
      </p>
      <a
        href={waLink(`Hi Luna & Sol, can you help me choose ${what}?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center self-start md:h-10 rounded-[30px] bg-cream px-4 text-sm font-medium text-olive-ink transition-colors hover:bg-white md:px-5"
      >
        Ask on WhatsApp
      </a>
    </motion.div>
  );
}

export function ClassGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const tiles = useMemo(
    () =>
      classes
        .filter((c) => matches(c, filter))
        .map((item) => ({ item, size: (item.featured ? "lg" : "sm") as TileSize })),
    [filter],
  );
  const cells = tiles.reduce((n, t) => n + CELLS[t.size], 0);

  return (
    <section id="classes" className="bg-cream py-8 md:py-10">
      <div className="mx-auto max-w-[88rem] px-4 md:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold text-olive-ink">
            Classes
          </h2>

          {/* Toggle buttons; wraps on small screens so nothing is clipped */}
          <div role="group" aria-label="Filter classes" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const count = classes.filter((c) => matches(c, f.id)).length;
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f.id)}
                  className={`relative min-h-11 shrink-0 rounded-[30px] px-4 py-2.5 text-[15px] whitespace-nowrap transition-colors md:px-5 md:text-base ${
                    selected ? "text-cream" : "text-olive-ink hover:bg-sand/60 max-md:ring-1 max-md:ring-olive-ink/25 max-md:ring-inset"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-[30px] bg-olive-ink"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">
                    {f.label} <span className={selected ? "text-sand" : "text-olive-ink/80"}>{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-5 grid auto-rows-[210px] grid-cols-2 gap-3 grid-flow-dense sm:auto-rows-[220px] md:mt-6 md:grid-cols-4 md:auto-rows-[220px] md:gap-4"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {tiles.map(({ item, size }) => (
              <ClassTile key={item.name} item={item} size={size} variant={isVariant(filter) ? filter : undefined} />
            ))}
          </AnimatePresence>
          <FillerTile key={`fill-${filter}`} cells={cells} filter={filter} />
        </motion.div>
      </div>
    </section>
  );
}
