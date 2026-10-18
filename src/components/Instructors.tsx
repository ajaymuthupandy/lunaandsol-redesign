import Image from "next/image";
import { team } from "@/data/team";
import { Sparkle } from "./Sparkle";

/** Ribbon between the instructors and the footer (larger screens only) */
const ribbon = ["Reformer", "Mat Pilates", "Barre", "Yoga", "Bring Your Bestie", "Create Your Gangs", "Berawa, Bali"];

const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

export function Instructors() {
  // Rendered twice so the -50% translate loops seamlessly
  const loop = [...team, ...team];

  return (
    <section id="team" className="flex flex-1 flex-col overflow-hidden bg-olive pt-8 md:pt-10">
      <div className="mx-auto mb-5 flex w-full max-w-[88rem] items-end justify-between gap-4 px-4 md:mb-6 md:px-6">
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold text-white">
          Instructors
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <p className="rounded-[30px] bg-cream px-4 py-1.5 text-sm font-medium whitespace-nowrap text-olive-ink">
            {team.length} teachers
          </p>
        </div>
      </div>

      <div className="marquee overflow-hidden">
        <ul
          className="marquee-track flex w-max gap-3 md:gap-4"
          style={{ "--marquee-duration": "110s" } as React.CSSProperties}
        >
          {loop.map((p, i) => (
            <li
              key={`${p.name}-${i}`}
              aria-hidden={i >= team.length}
              className="group relative h-64 w-44 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-sand md:h-[clamp(20rem,48svh,32rem)] md:w-[clamp(15rem,36svh,24rem)]"
            >
              {p.placeholder ? (
                // No portrait yet: a designed fallback instead of placeholder art
                <div className="absolute inset-0 grid place-items-center pb-10">
                  <span className="font-display text-5xl font-bold text-olive-ink/70 md:text-6xl">{initials(p.name)}</span>
                </div>
              ) : (
                <Image
                  src={p.image}
                  alt={i < team.length ? p.name : ""}
                  fill
                  sizes="384px"
                  className="object-cover transition duration-500 [@media(hover:hover)]:grayscale-[35%] [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:grayscale-0"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 md:p-4 md:pt-12">
                <p className="font-display text-sm font-bold text-white md:text-base">{p.name}</p>
                <p className="text-xs text-cream">{p.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Static row; takes up any spare screen height, centring itself in it */}
      <div className="flex flex-1 items-center py-6 md:py-8">
        <div className="mx-auto hidden w-full max-w-[88rem] px-4 md:block md:px-6">
          <ul className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-y border-sand/25 py-3">
            {ribbon.map((r, i) => (
              <li key={r} className="flex items-center gap-4">
                {i > 0 && <Sparkle className="size-2.5 text-cream/70" />}
                <span className="font-display text-sm tracking-[0.18em] whitespace-nowrap text-cream uppercase">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
