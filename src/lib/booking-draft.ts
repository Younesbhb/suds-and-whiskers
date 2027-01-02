import { breedName, type Species } from "@/content/breeds";
import type { ServiceSlug } from "@/content/business";
import {
  isBookable,
  todayInMontreal,
  type PeriodId,
} from "@/lib/booking-rules";
import type { Lang } from "@/lib/i18n";

export type WeightUnit = "kg" | "lb";

export type PetDraft = {
  species: Species;
  name: string;
  breed: string;
  weight: string;
  weightUnit: WeightUnit;
};

export type Pet = PetDraft & { id: number; services: ServiceSlug[] };

export type Contact = { name: string; phone: string; notes: string };

export type SavedBooking = {
  step: number;
  pets: Pet[];
  petDraft: PetDraft | null;
  editingPetId: number | null;
  showPetForm: boolean;
  activePetId: number | null;
  confirmedIds: number[];
  dayIso: string | null;
  periodId: PeriodId | null;
  contact: Contact;
  linkedService: string | null;
  preselectUsed: boolean;
};

// Change the number when SavedBooking changes: a tab left open during an update
// may still hold the old shape.
const KEY = "booking-1";
const DAY_STEP = 2;

function isSavedBooking(value: unknown): value is SavedBooking {
  return (
    typeof value === "object" &&
    value !== null &&
    "pets" in value &&
    Array.isArray(value.pets)
  );
}

// sessionStorage lasts through a refresh or a change of language, and goes away
// with the tab: it holds a name and a phone number. Browsers can block it, and
// the form then simply works without saving.
export function loadBooking(
  lang: Lang,
  linkedService: string | null
): SavedBooking | null {
  let saved: unknown;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
  if (!isSavedBooking(saved)) return null;
  // The visitor just picked another service on another page: a new booking.
  if (linkedService && linkedService !== saved.linkedService) return null;

  const translate = <T extends PetDraft>(pet: T): T => ({
    ...pet,
    breed: breedName(pet.species, pet.breed, lang),
  });
  const dayIsGone =
    saved.dayIso !== null && !isBookable(saved.dayIso, todayInMontreal());
  return {
    ...saved,
    pets: saved.pets.map(translate),
    petDraft: saved.petDraft && translate(saved.petDraft),
    dayIso: dayIsGone ? null : saved.dayIso,
    step: dayIsGone ? Math.min(saved.step, DAY_STEP) : saved.step,
  };
}

export function saveBooking(booking: SavedBooking): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(booking));
  } catch {}
}

export function clearBooking(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}
