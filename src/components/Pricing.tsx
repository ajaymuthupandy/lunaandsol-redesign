import { membership, promos } from "@/data/pricing";
import { waLink } from "@/lib/wa";

export function Pricing() {
  return (
    <section
      id="pricing"
      className="flex flex-col bg-sand py-8 md:py-10 lg:min-h-svh"
    >
      {/* Fits one screen on desktop; promo cards stretch to fill but are capped so they never look empty */}
      <div className="mx-auto flex w-full max-w-[88rem] flex-1 flex-col justify-center px-4 md:px-6">
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold text-olive-ink">
          Pricing
        </h2>

        {/* Membership */}
        <article className="relative mt-5 grid gap-5 overflow-hidden rounded-[var(--radius-card)] bg-olive-ink p-6 text-cream md:mt-6 md:p-7 lg:grid-cols-12 lg:items-center">
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 hidden size-64 text-sand/20 lg:block"
          >
            <circle cx="100" cy="100" r="99" fill="none" stroke="currentColor" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" />
            <circle cx="100" cy="100" r="40" fill="currentColor" />
          </svg>
          <div className="relative lg:col-span-4">
            <h3 className="font-display text-xl font-bold md:text-2xl">{membership.name}</h3>
            <p className="mt-1 font-display text-4xl font-bold md:text-5xl">
              {membership.price}
              <span className="ml-2 align-middle text-sm font-normal text-cream">/ month</span>
            </p>
          </div>
          <ul className="relative grid gap-x-6 gap-y-2 lg:col-span-6 lg:grid-cols-2">
            {membership.perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm md:text-base">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-sand" />
                {p}
              </li>
            ))}
          </ul>
          <a
            href={waLink(`Hi Luna & Sol, I'd like the ${membership.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="relative self-start justify-self-start rounded-[30px] bg-cream px-7 py-3 text-sm font-medium whitespace-nowrap text-olive-ink transition-transform hover:-translate-y-0.5 lg:col-span-2 lg:self-center lg:justify-self-end"
          >
            Join via WhatsApp
          </a>
        </article>

        {/* Promotions */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2 md:mt-4 md:gap-4 lg:min-h-[20rem] lg:flex-1 lg:grid-cols-4 lg:max-h-[24rem]">
          {promos.map((p) => (
            <article key={p.name} className="flex flex-col rounded-[var(--radius-card)] bg-white p-5">
              <h3 className="font-display text-base font-bold leading-snug text-olive-ink md:text-lg">{p.name}</h3>
              <p className="mt-1 font-display text-2xl font-bold text-ink md:text-3xl">{p.price}</p>
              <p className="mt-1 text-sm text-ink/70">{p.tagline}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {p.chips.map((c) => (
                  <li key={c} className="rounded-[30px] bg-cream px-3 py-1 text-xs font-medium text-olive-ink">
                    {c}
                  </li>
                ))}
              </ul>
              <ul className="mt-3 space-y-1 border-t border-cream pt-3 text-xs text-ink/70 md:text-[13px]">
                {p.terms.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[7px] size-1 shrink-0 rounded-full bg-olive" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex pt-4 lg:justify-end">
                <a
                  href={waLink(`Hi Luna & Sol, I'd like to buy the ${p.name} (${p.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center rounded-[30px] bg-olive-ink px-5 text-sm text-white transition-colors hover:bg-ink"
                >
                  Buy now
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
