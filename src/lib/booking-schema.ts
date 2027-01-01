import { z } from "zod";
import { serviceData, serviceSlugs } from "@/content/business";
import {
  MAX_PETS,
  isBookable,
  maxLengths,
  periodIds,
  phonePattern,
  todayInMontreal,
  weightPattern,
} from "@/lib/booking-rules";

const petSchema = z
  .object({
    species: z.enum(["dog", "cat"]),
    name: z.string().trim().min(1).max(maxLengths.petName),
    breed: z.string().trim().max(maxLengths.breed),
    weight: z.string().trim().regex(weightPattern),
    weightUnit: z.enum(["kg", "lb"]),
    services: z.array(z.enum(serviceSlugs)).min(1).max(serviceSlugs.length),
  })
  .refine((pet) =>
    pet.services.every((slug) =>
      serviceData[slug].species.includes(pet.species)
    )
  );

export const bookingSchema = z.object({
  customerName: z.string().trim().min(1).max(maxLengths.customerName),
  phone: z.string().trim().regex(new RegExp(`^${phonePattern}$`)),
  notes: z.string().trim().max(maxLengths.notes),
  day: z.string().refine((iso) => isBookable(iso, todayInMontreal())),
  period: z.enum(periodIds),
  pets: z.array(petSchema).min(1).max(MAX_PETS),
});

export type NewBooking = z.infer<typeof bookingSchema>;
export type BookedPet = NewBooking["pets"][number];
