export const membership = {
  name: "Monthly Membership",
  price: "Rp3,500,000",
  perks: [
    "Unlimited class credits",
    "Unlimited outlet access",
    "Credits renewed monthly",
    "2 class bookings per day",
    "Valid for 1 month",
  ],
};

export type Promo = {
  name: string;
  price: string;
  tagline: string;
  chips: string[];
  terms: string[];
};

export const promos: Promo[] = [
  {
    name: "Create Your Gangs",
    price: "Rp950,000",
    tagline: "One class for your crew of four.",
    chips: ["4 people", "Group classes", "14 days"],
    terms: [
      "Valid for 14 days from purchase",
      "Group classes only, all levels welcome",
      "Non-refundable, cannot be combined with other offers",
    ],
  },
  {
    name: "Dynamix Package",
    price: "Rp1,100,000",
    tagline: "3 Reformer + 2 Yoga/Mat classes.",
    chips: ["1 person", "5 classes", "30 days"],
    terms: [
      "Valid for 30 days from purchase",
      "Group classes only, all levels welcome",
      "Non-shareable, non-transferable, non-refundable",
    ],
  },
  {
    name: "Bestie BOGO Yoga / Mat",
    price: "Rp400,000",
    tagline: "Buy one, get one. Bring your favourite person.",
    chips: ["2 people", "Shareable", "14 days"],
    terms: [
      "Valid for 14 days from purchase",
      "Both must attend the same class",
      "Non-refundable, cannot be combined with other promotions",
    ],
  },
  {
    name: "Bestie BOGO Reformer",
    price: "Rp500,000",
    tagline: "Double the motivation on the reformer.",
    chips: ["2 people", "Shareable", "14 days"],
    terms: [
      "Valid for 14 days from purchase",
      "Both must attend the same class",
      "Non-refundable, cannot be combined with other promotions",
    ],
  },
];
