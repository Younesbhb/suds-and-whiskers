import type { Species } from "@/content/breeds";

// Everything that is the same in both languages. The business is fictional:
// 555-01xx numbers, .example domains and H0H 0H0 can't belong to anyone real.
export const business = {
  name: "Suds & Whiskers",
  phone: "(514) 555-0142",
  phoneHref: "tel:+15145550142",
  email: "hello@suds.example",
  address: {
    street: "210 Rue des Moustaches",
    city: "Montréal",
    province: "QC",
    postalCode: "H0H 0H0",
  },
  // The street doesn't exist, so the map shows the neighborhood.
  mapQuery: "Le Plateau-Mont-Royal, Montréal, QC",
  groomer: "Nora",
};

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.mapQuery)}`;

export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const openingHours = {
  days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "09:00",
  closes: "17:00",
};

export const serviceSlugs = [
  "full-groom",
  "bath-brush",
  "cat-grooming",
  "a-la-carte",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export const serviceData: Record<
  ServiceSlug,
  { image: string; priceFrom: number; species: readonly Species[] }
> = {
  "full-groom": {
    image: "/images/service-trim.jpg",
    priceFrom: 65,
    species: ["dog"],
  },
  "bath-brush": {
    image: "/images/service-bath.jpg",
    priceFrom: 45,
    species: ["dog"],
  },
  "cat-grooming": {
    image: "/images/service-cat.jpg",
    priceFrom: 70,
    species: ["cat"],
  },
  "a-la-carte": {
    image: "/images/service-finishing.jpg",
    priceFrom: 12,
    species: ["dog", "cat"],
  },
};

export const priceRows = [
  { id: "small", bath: 45, full: 65 },
  { id: "medium", bath: 60, full: 85 },
  { id: "large", bath: 75, full: 105 },
  { id: "giant", bath: 90, full: 130 },
  { id: "cat", bath: 70, full: 95 },
] as const;

export type PriceRowId = (typeof priceRows)[number]["id"];

export const priceExtras = [
  { id: "nails", price: 15, perMinute: false },
  { id: "ears", price: 12, perMinute: false },
  { id: "sanitary", price: 20, perMinute: false },
  { id: "dematting", price: 1, perMinute: true },
] as const;

export const reviews = [
  { id: "maine-coon", author: "Emma R.", species: "cat" },
  { id: "cat-nails", author: "Lucas T.", species: "cat" },
  { id: "muddy-golden", author: "Priya S.", species: "dog" },
  { id: "schnauzer-cut", author: "Daniel M.", species: "dog" },
] as const;

export const galleryPairs = [
  {
    id: "doodle",
    before: "/images/before-doodle.jpg",
    after: "/images/after-doodle.jpg",
  },
  {
    id: "white",
    before: "/images/before-white.jpg",
    after: "/images/after-white.jpg",
  },
  {
    id: "terrier",
    before: "/images/before-terrier.jpg",
    after: "/images/after-terrier.jpg",
  },
] as const;

export const snapshots = [
  { id: "cat", src: "/images/gallery-cat.jpg" },
  { id: "poodle", src: "/images/gallery-poodle.jpg" },
  { id: "doodle-park", src: "/images/gallery-doodle-park.jpg" },
  { id: "green-towel", src: "/images/gallery-green-towel.jpg" },
  { id: "orange-cat", src: "/images/service-cat.jpg" },
  { id: "spaniel", src: "/images/gallery-spaniel.jpg" },
  { id: "dachshund", src: "/images/gallery-dachshund.jpg" },
  { id: "shirt", src: "/images/gallery-shirt.jpg" },
  { id: "pug", src: "/images/gallery-pug.jpg" },
] as const;
