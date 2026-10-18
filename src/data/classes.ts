export type Category = "reformer" | "yoga";
export type Variant = "bestie" | "gangs";
export type Filter = "all" | Category | Variant;

export type StudioClass = {
  name: string;
  category: Category;
  minutes: number;
  level: "Open to all" | "Intermediate";
  reviews?: number;
  image: string;
  /** Focus point for the photo crop, e.g. "50% 30%" */
  focus?: string;
  blurb: string;
  /** Large 2×2 tile. Only for photos sharp enough to show at that size (≥1000px). */
  featured?: boolean;
  /** Also bookable as Bring Your Bestie (duo) and/or Create Your Gangs (group of 4) */
  variants?: Partial<Record<Variant, { level?: StudioClass["level"] }>>;
};

export const variantLabels: Record<Variant, string> = {
  bestie: "Bring Your Bestie",
  gangs: "Create Your Gangs",
};

export const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "reformer", label: "Reformer" },
  { id: "yoga", label: "Yoga / Mat / Barre" },
  { id: "bestie", label: "Bring Your Bestie" },
  { id: "gangs", label: "Create Your Gangs" },
];

const img = (name: string) => `/images/class/${name}`;

export const classes: StudioClass[] = [
  {
    name: "HIIT that Mat",
    category: "yoga",
    minutes: 45,
    level: "Open to all",
    image: img("hiit-mat.webp"),
    blurb: "Core-focused Pilates with bursts of high intensity.",
    featured: true,
  },
  {
    name: "Powerhouse Reformer",
    category: "reformer",
    minutes: 50,
    level: "Open to all",
    reviews: 3,
    image: img("powerhouse-reformer.webp"),
    blurb: "Full-body strength for core, glutes and legs. Think heavier springs.",
    variants: { bestie: {}, gangs: {} },
  },
  {
    name: "Pulse & Burn Reformer",
    category: "reformer",
    minutes: 50,
    level: "Open to all",
    reviews: 1,
    image: img("pulse-burn.webp"),
    blurb: "Small pulses, continuous movement, a deep muscle burn.",
    variants: { bestie: { level: "Intermediate" }, gangs: { level: "Intermediate" } },
  },
  {
    name: "Reformer Stretch",
    category: "reformer",
    minutes: 50,
    level: "Open to all",
    reviews: 1,
    image: img("reformer-stretch.webp"),
    blurb: "Slow, deep release for flexibility and mobility.",
    variants: { bestie: {}, gangs: {} },
  },
  {
    name: "Private Reformer",
    category: "reformer",
    minutes: 45,
    level: "Open to all",
    image: img("private-reformer.webp"),
    blurb: "Personal reformer coaching for two.",
  },
  {
    name: "Barre",
    category: "yoga",
    minutes: 45,
    level: "Open to all",
    reviews: 3,
    image: "/images/team/rizka-utari.webp",
    focus: "50% 35%",
    blurb: "Low-impact, high-burn. Pilates meets ballet to sculpt and lengthen.",
    variants: { bestie: {} },
  },
  {
    name: "Powerhouse Mat",
    category: "yoga",
    minutes: 45,
    level: "Open to all",
    reviews: 2,
    image: img("powerhouse-mat.webp"),
    blurb: "Mat Pilates fundamentals for core strength and control.",
    variants: { bestie: {} },
  },
  {
    name: "Yogalates",
    category: "yoga",
    minutes: 50,
    level: "Open to all",
    image: img("yogalates.webp"),
    blurb: "Yoga and Pilates fused for strength, flexibility and balance.",
    variants: { bestie: {} },
  },
  {
    name: "Gentle Flow Yoga",
    category: "yoga",
    minutes: 50,
    level: "Open to all",
    image: img("gentle-flow.webp"),
    blurb: "Easy flow paired with deep, restorative stretches.",
    variants: { bestie: {} },
  },
  {
    name: "Yoga & Sound Healing with Wayan Wirati",
    category: "yoga",
    minutes: 60,
    level: "Open to all",
    image: img("yoga-day.webp"),
    blurb: "An immersive yoga and sound healing session for International Yoga Day.",
    featured: true,
  },
  {
    name: "Power Yoga",
    category: "yoga",
    minutes: 50,
    level: "Open to all",
    reviews: 1,
    image: img("power-yoga.webp"),
    blurb: "An early-morning flow to build heat, strength and intention.",
    variants: { bestie: {} },
  },
  {
    name: "Yin Yoga",
    category: "yoga",
    minutes: 60,
    level: "Open to all",
    image: img("yin-yoga.webp"),
    blurb: "Long, meditative holds for joints, fascia and deep tissue.",
    variants: { bestie: {} },
  },
  {
    name: "Stretch & Mobility",
    category: "yoga",
    minutes: 45,
    level: "Open to all",
    image: img("stretch-mobility.webp"),
    blurb: "Dynamic stretching and mobility drills to move better.",
  },
  {
    name: "Private Mat Pilates / Barre",
    category: "yoga",
    minutes: 45,
    level: "Open to all",
    image: img("private-mat.webp"),
    blurb: "Personal attention with shared motivation.",
  },
];

/** Every bookable listing, counting Bestie and Gangs versions separately (26) */
export const listingCount =
  classes.length + classes.reduce((n, c) => n + Object.keys(c.variants ?? {}).length, 0);
