import type { Lang } from "@/lib/i18n";
import type { NewBooking } from "@/lib/booking-schema";

type SampleBooking = Omit<NewBooking, "day" | "notes"> & {
  notes: Record<Lang, string>;
};

export const sampleBookings: SampleBooking[] = [
  {
    customerName: "Sarah Miller",
    phone: "(514) 555-0117",
    period: "morning",
    notes: {
      en: "First groom ever. She's shy with strangers.",
      fr: "Tout premier toilettage. Elle est gênée avec les inconnus.",
    },
    pets: [
      {
        species: "dog",
        name: "Biscuit",
        breed: "Goldendoodle",
        weight: "42",
        weightUnit: "lb",
        services: ["full-groom"],
      },
    ],
  },
  {
    customerName: "Marc Gagnon",
    phone: "(514) 555-0163",
    period: "late-afternoon",
    notes: {
      en: "Milo has knots behind the ears.",
      fr: "Milo a des nœuds derrière les oreilles.",
    },
    pets: [
      {
        species: "cat",
        name: "Milo",
        breed: "Maine Coon",
        weight: "15",
        weightUnit: "lb",
        services: ["cat-grooming"],
      },
      {
        species: "cat",
        name: "Olive",
        breed: "",
        weight: "9",
        weightUnit: "lb",
        services: ["a-la-carte"],
      },
    ],
  },
  {
    customerName: "Aisha Khan",
    phone: "(514) 555-0188",
    period: "flexible",
    notes: { en: "", fr: "" },
    pets: [
      {
        species: "dog",
        name: "Rocky",
        breed: "Beagle",
        weight: "24",
        weightUnit: "lb",
        services: ["bath-brush", "a-la-carte"],
      },
    ],
  },
];

// Samples are saved once per visitor, but their notes follow the page's language.
export function sampleNotes(customerName: string, lang: Lang): string {
  return (
    sampleBookings.find((sample) => sample.customerName === customerName)
      ?.notes[lang] ?? ""
  );
}
