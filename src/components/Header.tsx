import Image from "next/image";
import { waLink } from "@/lib/wa";
import { navText } from "@/lib/styles";
import { WhatsAppIcon } from "./CtaFooter";

const links = [
  { id: "classes", label: "Classes" },
  { id: "pricing", label: "Pricing" },
  { id: "team", label: "Instructors" },
  { id: "book", label: "Contact" },
];

/**
 * Sits on top of the hero and scrolls away with the page, so it never covers
 * any other section's content. On phones the links drop to a second row.
 */
export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-[88rem] flex-wrap items-center justify-between gap-x-4 px-4 pt-3 md:h-20 md:flex-nowrap md:px-6 md:pt-0">
        <a href="#top" aria-label="Luna & Sol, back to top" className="shrink-0 py-1">
          <Image src="/images/logo.webp" alt="Luna & Sol" width={727} height={179} preload className="h-9 w-auto" />
        </a>

        <nav
          aria-label="Sections"
          className="order-last -mx-2 flex w-[calc(100%+1rem)] justify-between md:order-none md:mx-0 md:w-auto md:justify-start md:gap-0 lg:gap-4"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`group relative px-2 py-3 ${navText} max-lg:text-[15px] transition-colors hover:text-white`}
            >
              {l.label}
              <span className="absolute bottom-1.5 left-2 h-px w-0 bg-sand transition-all duration-300 group-hover:w-[calc(100%-1rem)]" />
            </a>
          ))}
        </nav>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book now on WhatsApp"
          className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[30px] whitespace-nowrap border border-sand px-5 py-2 ${navText} transition-colors hover:bg-sand hover:text-olive-ink`}
        >
          <WhatsAppIcon className="size-[18px]" />
          Book now
        </a>
      </div>
    </header>
  );
}
