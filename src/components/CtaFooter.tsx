import Image from "next/image";
import { INSTAGRAM, SITE, WA_DISPLAY, waLink } from "@/lib/wa";
import { navText } from "@/lib/styles";
import { Sparkle } from "./Sparkle";

const sections = [
  { label: "Classes", href: "#classes" },
  { label: "Pricing", href: "#pricing" },
  { label: "Instructors", href: "#team" },
  { label: "Back to top ↑", href: "#top" },
];

/** The two studios, as named on the live timetable */
const rooms = ["Luna Room", "Sol Room"];

/** Shared footer column + link styles, so every row lines up */
const column = "flex flex-col";
const link = `${navText} py-1.5 leading-6 transition-colors hover:text-white`;
const iconRow = "inline-flex items-center gap-2.5 py-1.5 leading-6";

/** Footer column 1, under the logo */
const studioInfo = [
  "Berawa, Bali · Indonesia (GMT+8)",
  "© 2026 PT. Pelangi Bahagia Indonesia",
  "Reg. 106230141206",
];

const legal = [
  { label: "Live schedule", href: `${SITE}/timetable` },
  { label: "Contact Us", href: `${SITE}/contact-us` },
  { label: "FAQ", href: `${SITE}/faqs` },
  { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
];

/** Booking CTA + footer as one olive surface, continuing straight on from the olive Instructors section. */
export function CtaFooter() {
  return (
    <footer id="book" className="bg-olive text-cream">
      <div className="mx-auto max-w-[88rem] px-4 pt-2 pb-8 md:px-6 md:pt-4 md:pb-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Same scale as the section headings above */}
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-bold text-white">
            Your flow <span className="text-cream">starts here.</span>
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[30px] bg-cream px-7 py-3 text-sm whitespace-nowrap font-medium text-olive-ink transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="size-4" />
              Book on WhatsApp
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[30px] border border-sand/70 px-7 py-3 text-sm whitespace-nowrap text-cream transition-colors hover:bg-sand/10"
            >
              <InstagramIcon className="size-4" />
              @lunaandsol_bali
            </a>
          </div>
        </div>

        {/*
          Four columns spread with equal gaps: the first starts on the left page
          edge, the last ends on the right one, and every column is left-aligned.
        */}
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-sand/30 pt-6 lg:flex lg:justify-between">
          {/* Logo + location + legal, each on a 36px row matching the link rows beside it */}
          <div className="col-span-2 flex flex-col">
            <div className="flex h-9 items-center">
              <Image src="/images/logo.webp" alt="Luna & Sol" width={727} height={179} className="h-8 w-auto" />
            </div>
            {studioInfo.map((line) => (
              <p key={line} className="flex h-9 items-center text-sm text-cream">
                {line}
              </p>
            ))}
          </div>
          <nav aria-label="Sections" className={column}>
            {sections.map((l) => (
              <a key={l.label} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className={column}>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${iconRow} ${link}`}>
              <WhatsAppIcon className="size-4 shrink-0" />
              {WA_DISPLAY}
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={`${iconRow} ${link}`}>
              <InstagramIcon className="size-4 shrink-0" />
              @lunaandsol_bali
            </a>
            {rooms.map((r) => (
              <p key={r} className={`${iconRow} ${navText}`}>
                <Sparkle className="size-4 shrink-0 p-0.5 text-cream/80" />
                {r}
              </p>
            ))}
          </div>
          <nav aria-label="Studio information" className={column}>
            {legal.map((l) => (
              <a key={l.label} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.44 9.43zm8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
