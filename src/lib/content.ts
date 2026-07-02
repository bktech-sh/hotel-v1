// Grand Malindo Hotel — site content.
// All copy is bespoke and place-specific (Minangkabau highlands, Bukittinggi,
// West Sumatra). Prices are indicative rack rates in IDR.
//
// Imagery: temporary Unsplash photography, matched by subject. These are stand-ins
// for commissioned on-property photography before launch. Sizes are tuned per use
// (?w=) and cropped (fit=crop) to preserve the declared aspect ratios (no CLS).

export const NAV_LINKS = [
  { label: "The Estate", href: "#story" },
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Getting Here", href: "#location" },
] as const;

export type Room = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  size: string;
  view: string;
  sleeps: string;
  priceIDR: number;
  image: string;
  alt: string;
  feature?: boolean;
};

export const ROOMS: Room[] = [
  {
    id: "deluxe",
    name: "Deluxe Highland Room",
    tagline: "The quiet beginning",
    description:
      "Forty-two square metres of warm teak and hand-loomed songket, opening to a private balcony where the morning mist lifts off the caldera. A considered first chapter.",
    size: "42 m²",
    view: "Garden & ridge",
    sleeps: "2 guests",
    priceIDR: 3_200_000,
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1100&auto=format&fit=crop",
    alt: "Deluxe Highland Room with warm interiors and a private balcony over the garden — temporary Unsplash photography.",
  },
  {
    id: "suite",
    name: "Highland Suite",
    tagline: "Room to breathe",
    description:
      "A separate sitting room framed by full-height glass and a soaking tub set toward Mount Marapi. Evenings begin with a fire lit and the ridgeline turning to amber.",
    size: "68 m²",
    view: "Marapi volcano",
    sleeps: "2–3 guests",
    priceIDR: 5_400_000,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1100&auto=format&fit=crop",
    alt: "Highland Suite with a sitting room, full-height glass and a soaking tub facing the mountains — temporary Unsplash photography.",
  },
  {
    id: "signature",
    name: "Grand Malindo Signature Suite",
    tagline: "The house at its fullest",
    description:
      "Our named suite: a rumah gadang-inspired peaked ceiling, a private terrace above the tea slopes, and a dedicated attendant who keeps the day unhurried. Reserved for those who arrive to disappear.",
    size: "124 m²",
    view: "Panoramic caldera",
    sleeps: "2–4 guests",
    priceIDR: 9_800_000,
    image:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1100&auto=format&fit=crop",
    alt: "Grand Malindo Signature Suite with a peaked ceiling and a private terrace above the tea slopes — temporary Unsplash photography.",
    feature: true,
  },
  {
    id: "villa",
    name: "Private Ridgeline Villa",
    tagline: "Your own edge of the mountain",
    description:
      "A free-standing villa with a heated plunge pool cantilevered over the valley, its own garden pavilion, and walls that fold away entirely. The highlands, and no one else.",
    size: "210 m²",
    view: "Valley & lake",
    sleeps: "4 guests",
    priceIDR: 18_500_000,
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1100&auto=format&fit=crop",
    alt: "Private Ridgeline Villa with a plunge pool over the valley and fold-away walls — temporary Unsplash photography.",
  },
];

export type Experience = {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  alt: string;
  span: "tall" | "wide" | "std";
};

export const EXPERIENCES: Experience[] = [
  {
    id: "spa",
    eyebrow: "Wellness",
    title: "The Thermal House",
    copy: "Spring-fed thermal pools and a jamu ritual drawn from Minangkabau herbal tradition, in a bathing house carved into the hillside.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop",
    alt: "The Thermal House — a serene spa and bathing space carved into the hillside — temporary Unsplash photography.",
    span: "tall",
  },
  {
    id: "dining",
    eyebrow: "The Table",
    title: "Rendang, Reconsidered",
    copy: "Padang haute cuisine at Rumah Api: eight-hour rendang, smoked highland fish, and a cellar of old-world wine at eleven degrees of altitude.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
    alt: "Rumah Api restaurant — an elegant fine-dining table set for Padang haute cuisine — temporary Unsplash photography.",
    span: "wide",
  },
  {
    id: "pool",
    eyebrow: "The Water",
    title: "The Cantilevered Pool",
    copy: "A heated infinity edge that reads as if it pours straight into the valley below. Swum best at first light, before the cloud rises.",
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1000&auto=format&fit=crop",
    alt: "A cantilevered infinity pool appearing to pour into the valley below — temporary Unsplash photography.",
    span: "std",
  },
  {
    id: "excursion",
    eyebrow: "The Highlands",
    title: "Guided Ascents & Lake Maninjau",
    copy: "Private guides to the Harau canyon walls, the forty-four bends down to Lake Maninjau, and dawn at the Marapi caldera rim.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop",
    alt: "A guided highland excursion into misty mountain valleys — temporary Unsplash photography.",
    span: "std",
  },
];

export const GALLERY = [
  { src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=900&auto=format&fit=crop", w: 900, h: 1200, alt: "A highland lake at first light, framed by mountains — temporary Unsplash photography." },
  { src: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=900&auto=format&fit=crop", w: 900, h: 700, alt: "Afternoon tea served on a terrace — temporary Unsplash photography." },
  { src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?q=80&w=900&auto=format&fit=crop", w: 900, h: 700, alt: "The arrival courtyard and reflecting pool — temporary Unsplash photography." },
  { src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=900&auto=format&fit=crop", w: 900, h: 1200, alt: "The wine cellar and private dining room — temporary Unsplash photography." },
  { src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=900&auto=format&fit=crop", w: 900, h: 700, alt: "Sunset over the ridge — temporary Unsplash photography." },
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We have stayed at the great houses across Asia. Grand Malindo is the first that made us feel the mountain was ours alone. Nothing was performed; everything was anticipated.",
    name: "Aria & Daniel Whitmore",
    role: "London · returning guests",
  },
  {
    quote:
      "The rendang at Rumah Api is the finest I have eaten in West Sumatra, and I was raised on it. That is not a compliment I give lightly.",
    name: "Reza Malik",
    role: "Jakarta · food writer",
  },
  {
    quote:
      "A property that understands the difference between luxury and excess. Restraint, warmth, and a genuine sense of place. Rare anywhere.",
    name: "Sofia Andersson",
    role: "Stockholm · travel editor",
  },
];

export const PRESS = ["Condé Nast Traveller", "Robb Report", "Travel + Leisure", "Monocle"] as const;

export const idr = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
