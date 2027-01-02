"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Cat,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dog,
  Pencil,
  Plus,
  Search,
  X,
} from "lucide-react";
import { signInDemo } from "@/actions/admin";
import { submitBooking } from "@/actions/book";
import { SubmitButton } from "@/components/submit-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { Service } from "@/content";
import type { Species } from "@/content/breeds";
import type { ServiceSlug } from "@/content/business";
import type { Content } from "@/content/en";
import {
  clearBooking,
  loadBooking,
  saveBooking,
  type Contact,
  type Pet,
  type PetDraft,
  type SavedBooking,
} from "@/lib/booking-draft";
import {
  MAX_PETS,
  bookingDays,
  isoToDate,
  maxLengths,
  periodIds,
  phonePattern,
  todayInMontreal,
  weightPattern,
  type PeriodId,
} from "@/lib/booking-rules";
import { fill, normalize } from "@/lib/format";
import { dateLocales, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function petDetails(pet: Pet): string {
  return [pet.breed, `${pet.weight}\u00a0${pet.weightUnit}`]
    .filter(Boolean)
    .join(", ");
}

function getFormatters(lang: Lang) {
  const locale = dateLocales[lang];
  const day = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
  const month = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const weekday = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  });
  const list = new Intl.ListFormat(locale);
  return {
    day: (iso: string) => day.format(isoToDate(iso)),
    month: (yearMonth: string) => month.format(isoToDate(`${yearMonth}-01`)),
    names: (pets: Pet[]) => list.format(pets.map((pet) => pet.name)),
    // January 1, 2023 was a Sunday.
    weekdays: Array.from({ length: 7 }, (_, index) =>
      weekday.format(isoToDate(`2023-01-0${index + 1}`)).replace(".", "")
    ),
  };
}

const fieldClass = "h-11 w-full rounded-xl px-4 text-base";

const subscribeNoop = () => () => {};

type BookingCalendarProps = {
  lang: Lang;
  t: Content["booking"];
  periods: Content["periods"];
  services: Service[];
  breeds: Record<Species, string[]>;
};

// The server can't see what this tab has saved: the page arrives with an empty
// form, replaced right away if there is a booking to pick up again.
export function BookingCalendar(props: BookingCalendarProps) {
  const { lang } = props;
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  // Service picked on another page (?service=…). Read straight from the address:
  // the server doesn't know it when it builds this page ahead of time.
  const urlSlug = useSyncExternalStore(
    subscribeNoop,
    () => new URLSearchParams(window.location.search).get("service"),
    () => null
  );
  const saved = useMemo(
    () => (hydrated ? loadBooking(lang, urlSlug) : null),
    [hydrated, lang, urlSlug]
  );
  return (
    <BookingForm
      key={saved ? "saved" : "new"}
      {...props}
      hydrated={hydrated}
      linkedService={urlSlug ?? saved?.linkedService ?? null}
      saved={saved}
    />
  );
}

function BookingForm({
  lang,
  t,
  periods,
  services,
  breeds: breedsBySpecies,
  hydrated,
  linkedService,
  saved,
}: BookingCalendarProps & {
  hydrated: boolean;
  linkedService: string | null;
  saved: SavedBooking | null;
}) {
  const format = useMemo(() => getFormatters(lang), [lang]);

  const [step, setStep] = useState(saved?.step ?? 0);
  const [direction, setDirection] = useState<"forward" | "back" | null>(null);
  const [pets, setPets] = useState<Pet[]>(saved?.pets ?? []);
  // Null until the visitor types or edits something.
  const [startedDraft, setDraft] = useState<PetDraft | null>(
    saved?.petDraft ?? null
  );
  const [editingPetId, setEditingPetId] = useState<number | null>(
    saved?.editingPetId ?? null
  );
  const [breedOpen, setBreedOpen] = useState(false);
  const [showPetForm, setShowPetForm] = useState(saved?.showPetForm ?? true);
  // The form is already open on load: its entrance animation only plays when the
  // visitor reopens it, otherwise the page jumps.
  const [petFormAnimates, setPetFormAnimates] = useState(false);
  const [activePetId, setActivePetId] = useState<number | null>(
    saved?.activePetId ?? null
  );
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [confirmedIds, setConfirmedIds] = useState<number[]>(
    saved?.confirmedIds ?? []
  );
  const [monthIso, setMonthIso] = useState<string | null>(null);
  const [dayIso, setDayIso] = useState<string | null>(saved?.dayIso ?? null);
  const [periodId, setPeriodId] = useState<PeriodId | null>(
    saved?.periodId ?? null
  );
  const [contact, setContact] = useState<Contact>(
    saved?.contact ?? { name: "", phone: "", notes: "" }
  );
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<keyof typeof t.errors | null>(null);
  const [sending, startSending] = useTransition();
  // Once given to the first pet, the service from the address must not come back,
  // even if the visitor empties the list of pets.
  const [preselectUsed, setPreselectUsed] = useState(
    saved?.preselectUsed ?? false
  );

  const preselected = preselectUsed
    ? undefined
    : services.find((item) => item.slug === linkedService);
  const draft: PetDraft = startedDraft ?? {
    species: preselected?.species[0] ?? "dog",
    name: "",
    breed: "",
    weight: "",
    weightUnit: lang === "fr" ? "kg" : "lb",
  };

  const days = useMemo(
    () => (hydrated ? bookingDays(todayInMontreal()) : null),
    [hydrated]
  );

  const effectiveDayIso =
    dayIso ?? days?.find((day) => !day.closed)?.iso ?? null;
  const selectedDay = days?.find((day) => day.iso === effectiveDayIso);

  useEffect(() => {
    if (!hydrated) return;
    if (submitted || (pets.length === 0 && !startedDraft)) {
      clearBooking();
      return;
    }
    saveBooking({
      step,
      pets,
      petDraft: startedDraft,
      editingPetId,
      showPetForm,
      activePetId,
      confirmedIds,
      // Past the day step, a day left on its default counts as chosen.
      dayIso: step > 2 ? effectiveDayIso : dayIso,
      periodId,
      contact,
      linkedService,
      preselectUsed,
    });
  }, [
    hydrated,
    submitted,
    step,
    pets,
    startedDraft,
    editingPetId,
    showPetForm,
    activePetId,
    confirmedIds,
    effectiveDayIso,
    dayIso,
    periodId,
    contact,
    linkedService,
    preselectUsed,
  ]);

  const activePet = pets.find((pet) => pet.id === activePetId) ?? pets[0];
  const allConfirmed =
    pets.length > 0 && pets.every((pet) => confirmedIds.includes(pet.id));
  const activeConfirmed = activePet
    ? confirmedIds.includes(activePet.id)
    : false;

  const editingPet = pets.find((pet) => pet.id === editingPetId);

  const dayByIso = useMemo(
    () => new Map((days ?? []).map((day) => [day.iso, day])),
    [days]
  );
  const months = useMemo(
    () => [...new Set((days ?? []).map((day) => day.iso.slice(0, 7)))],
    [days]
  );
  const effectiveMonth =
    monthIso ?? effectiveDayIso?.slice(0, 7) ?? months[0] ?? null;
  const monthCells = useMemo(() => {
    if (!effectiveMonth) return null;
    const first = isoToDate(`${effectiveMonth}-01`);
    const count = new Date(
      Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)
    ).getUTCDate();
    return [
      ...Array.from({ length: first.getUTCDay() }, () => null),
      ...Array.from({ length: count }, (_, index) => {
        const iso = `${effectiveMonth}-${String(index + 1).padStart(2, "0")}`;
        return { iso, num: index + 1, day: dayByIso.get(iso) };
      }),
    ];
  }, [effectiveMonth, dayByIso]);
  const monthIndex = effectiveMonth ? months.indexOf(effectiveMonth) : -1;

  const breeds = breedsBySpecies[draft.species];
  const breedMatches = breeds.filter((breed) =>
    normalize(breed).includes(normalize(draft.breed))
  );
  const draftReady =
    draft.name.trim().length > 0 && weightPattern.test(draft.weight);
  const canContinueFromPets = pets.length > 0 || (showPetForm && draftReady);

  const rootRef = useRef<HTMLDivElement | null>(null);

  const scrollToTop = () => {
    requestAnimationFrame(() => {
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  // Closing the pet form shortens the page, which would leave the visitor below
  // the booking. Called in the same click, so the jump is never seen.
  const keepPetsInView = () => {
    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < 0) {
      root.scrollIntoView({ behavior: "instant", block: "start" });
    }
  };

  const goToStep = (next: number) => {
    setDirection(next >= step ? "forward" : "back");
    setStep(next);
    scrollToTop();
  };

  const stepAnimation = cn(
    "mt-8",
    direction !== null && "animate-in fade-in duration-700",
    direction === "forward" && "slide-in-from-right-8",
    direction === "back" && "slide-in-from-left-8"
  );

  const startEditing = (pet: Pet) => {
    setDraft({
      species: pet.species,
      name: pet.name,
      breed: pet.breed,
      weight: pet.weight,
      weightUnit: pet.weightUnit,
    });
    setEditingPetId(pet.id);
    setShowPetForm(true);
    setPetFormAnimates(true);
    setBreedOpen(false);
  };

  const cancelEditing = () => {
    setDraft(null);
    setEditingPetId(null);
    setShowPetForm(false);
    setBreedOpen(false);
    keepPetsInView();
  };

  const removePet = (pet: Pet) => {
    const next = pets.filter((item) => item.id !== pet.id);
    setPets(next);
    if (editingPetId === pet.id) {
      setDraft(null);
      setEditingPetId(null);
      setShowPetForm(next.length === 0);
      setPetFormAnimates(true);
      keepPetsInView();
    }
  };

  const servicesFor = (species: Species) =>
    services.filter((service) => service.species.includes(species));

  const commitDraft = (): Pet[] => {
    if (!draftReady) return pets;
    const fields = {
      species: draft.species,
      name: draft.name.trim(),
      breed: draft.breed.trim(),
      weight: draft.weight.trim(),
      weightUnit: draft.weightUnit,
    };
    let next: Pet[];
    if (editingPetId !== null) {
      next = pets.map((pet) =>
        pet.id === editingPetId
          ? {
              ...pet,
              ...fields,
              services: pet.services.filter((slug) =>
                servicesFor(fields.species).some((item) => item.slug === slug)
              ),
            }
          : pet
      );
      if (fields.species !== editingPet?.species) {
        setConfirmedIds(confirmedIds.filter((id) => id !== editingPetId));
      }
    } else {
      if (pets.length >= MAX_PETS) return pets;
      const chosen =
        pets.length === 0 && preselected?.species.includes(fields.species)
          ? [preselected.slug]
          : [];
      next = [...pets, { id: Date.now(), services: chosen, ...fields }];
      if (preselected) setPreselectUsed(true);
    }
    setPets(next);
    setDraft(null);
    setEditingPetId(null);
    setBreedOpen(false);
    setShowPetForm(false);
    return next;
  };

  const toggleService = (slug: ServiceSlug) => {
    if (!activePet) return;
    setPets(
      pets.map((pet) =>
        pet.id === activePet.id
          ? {
              ...pet,
              services: pet.services.includes(slug)
                ? pet.services.filter((item) => item !== slug)
                : [...pet.services, slug],
            }
          : pet
      )
    );
    setConfirmedIds(confirmedIds.filter((id) => id !== activePet.id));
  };

  const showPet = (id: number) => {
    setActivePetId(id);
    scrollToTop();
  };

  const confirmActivePet = () => {
    if (!activePet || activePet.services.length === 0) return;
    const ids = confirmedIds.includes(activePet.id)
      ? confirmedIds
      : [...confirmedIds, activePet.id];
    setConfirmedIds(ids);
    const nextPet = pets.find((pet) => !ids.includes(pet.id));
    if (nextPet) {
      showPet(nextPet.id);
    } else {
      goToStep(2);
    }
  };

  const serviceNames = (pet: Pet) =>
    pet.services
      .map((slug) => services.find((service) => service.slug === slug)?.name)
      .join(" + ");

  const send = (form: FormData) => {
    // Hidden field: people never see it, but bots fill in everything.
    if (form.get("website")) return;
    startSending(async () => {
      setError(null);
      try {
        const result = await submitBooking({
          customerName: form.get("name"),
          phone: form.get("phone"),
          notes: form.get("notes"),
          day: effectiveDayIso,
          period: periodId,
          pets,
        });
        if (result.ok) {
          setSubmitted(true);
          scrollToTop();
        } else {
          setError(result.error);
        }
      } catch {
        setError("server");
      }
    });
  };

  if (submitted && selectedDay && periodId && pets.length > 0) {
    return (
      <div
        ref={rootRef}
        className="min-w-0 rounded-2xl bg-mist/60 px-6 py-14 text-center scroll-mt-24 animate-in fade-in zoom-in-95 duration-300"
      >
        <CheckCircle2
          className="mx-auto size-14 text-plum animate-in zoom-in-50 duration-500"
          aria-hidden
        />
        <h2 className="mt-5 text-2xl font-bold md:text-3xl">
          {t.doneTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground text-pretty first-letter:uppercase">
          {fill(t.doneText, {
            day: format.day(selectedDay.iso),
            period: periods[periodId].label.toLowerCase(),
            pets: format.names(pets),
          })}
        </p>
        <ul className="mx-auto mt-5 inline-flex flex-col gap-1.5 text-left text-[15px]">
          {pets.map((pet) => (
            <li key={pet.id}>
              <span className="font-semibold">
                {pet.name}
                {t.colon}
              </span>{" "}
              <span className="text-muted-foreground">{serviceNames(pet)}</span>
            </li>
          ))}
        </ul>
        <form action={signInDemo.bind(null, lang)} className="mt-8">
          <SubmitButton
            variant="rose"
            size="lg"
            className="w-full px-2 leading-tight whitespace-normal sm:w-auto sm:px-7"
            pendingLabel={t.openingDemo}
          >
            {t.seeAsOwner} <ArrowRight />
          </SubmitButton>
          <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground text-pretty">
            {t.seeAsOwnerHint}
          </p>
        </form>
        <Link
          href={`/${lang}`}
          className={cn(buttonVariants({ variant: "ghost" }), "mt-4")}
        >
          {t.backHome}
        </Link>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="min-w-0 scroll-mt-24">
      {/* pt-0.5 keeps the enlarged circle inside this box. iPhone Safari doesn't
          erase the part that sticks out when the success screen replaces it. */}
      <ol
        className="flex items-center justify-center gap-2.5 pt-0.5"
        aria-label={t.stepsLabel}
      >
        {t.steps.map((label, index) => {
          const done = index < step;
          const current = index === step;
          return (
            <li key={label} className="flex items-center gap-2.5">
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full font-heading text-base font-bold transition-all duration-300",
                  current && "scale-110 bg-plum text-paper",
                  done && "bg-mist text-plum",
                  !current && !done && "bg-mist/60 text-muted-foreground"
                )}
              >
                {done ? <Check className="size-5" aria-hidden /> : index + 1}
              </span>
              {current && (
                <span className="hidden text-[15px] font-semibold whitespace-nowrap text-ink lg:block">
                  {label}
                </span>
              )}
              {index < t.steps.length - 1 && (
                <span
                  className={cn(
                    "h-px w-6 transition-colors duration-300 sm:w-10",
                    index < step ? "bg-plum/40" : "bg-border"
                  )}
                  aria-hidden
                />
              )}
            </li>
          );
        })}
      </ol>

      {step === 0 && (
        <div className={stepAnimation}>
          <h2 className="text-xl font-bold">{t.petsTitle}</h2>
          <p className="mt-1 text-[15px] text-muted-foreground">
            {fill(t.petsLead, { max: MAX_PETS })}
          </p>

          {pets.length > 0 && (
            <ul className="mt-5 space-y-3">
              {pets.map((pet) => (
                <li
                  key={pet.id}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl border bg-card p-3.5 animate-in fade-in zoom-in-95 duration-200",
                    editingPetId === pet.id
                      ? "border-plum ring-2 ring-plum/20"
                      : "border-border"
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist text-plum">
                    {pet.species === "dog" ? (
                      <Dog className="size-5" aria-hidden />
                    ) : (
                      <Cat className="size-5" aria-hidden />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{pet.name}</span>
                    <span className="block break-words text-sm text-muted-foreground">
                      {petDetails(pet)}
                    </span>
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={fill(t.editPet, { name: pet.name })}
                    onClick={() => startEditing(pet)}
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={fill(t.removePet, { name: pet.name })}
                    onClick={() => removePet(pet)}
                  >
                    <X className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}

          {showPetForm && (editingPetId !== null || pets.length < MAX_PETS) && (
            <div
              className={cn(
                "mt-5 space-y-5 rounded-2xl bg-mist/40 p-4 sm:p-5",
                petFormAnimates &&
                  "animate-in fade-in slide-in-from-top-2 duration-200"
              )}
            >
              {editingPet && (
                <p className="font-bold">
                  {fill(t.editPet, { name: editingPet.name })}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { value: "dog", label: t.dog, icon: Dog },
                    { value: "cat", label: t.cat, icon: Cat },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={draft.species === option.value}
                    onClick={() => {
                      setDraft({ ...draft, species: option.value, breed: "" });
                      setBreedOpen(false);
                    }}
                    className={cn(
                      "flex h-12 items-center justify-center gap-2 rounded-xl border font-semibold transition-all active:scale-[0.98]",
                      draft.species === option.value
                        ? "border-plum bg-plum text-paper"
                        : "border-border bg-card hover:border-plum/50"
                    )}
                  >
                    <option.icon className="size-5" aria-hidden />
                    {option.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="pet-name">{t.petName}</Label>
                  <Input
                    id="pet-name"
                    value={draft.name}
                    onChange={(event) =>
                      setDraft({ ...draft, name: event.target.value })
                    }
                    maxLength={maxLengths.petName}
                    placeholder={t.petNamePlaceholder}
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pet-weight">{t.petWeight}</Label>
                  <div className="flex gap-2">
                    <Input
                      id="pet-weight"
                      value={draft.weight}
                      onChange={(event) =>
                        setDraft({
                          ...draft,
                          weight: event.target.value.replace(/[^\d.,]/g, ""),
                        })
                      }
                      inputMode="decimal"
                      maxLength={6}
                      placeholder={draft.weightUnit === "kg" ? "8" : "18"}
                      className={cn(fieldClass, "min-w-0 flex-1")}
                    />
                    <div className="flex h-11 shrink-0 overflow-hidden rounded-xl border border-input">
                      {(["kg", "lb"] as const).map((unit) => (
                        <button
                          key={unit}
                          type="button"
                          aria-pressed={draft.weightUnit === unit}
                          onClick={() =>
                            setDraft({ ...draft, weightUnit: unit })
                          }
                          className={cn(
                            "w-11 text-sm font-semibold transition-colors",
                            draft.weightUnit === unit
                              ? "bg-plum text-paper"
                              : "text-muted-foreground hover:bg-mist"
                          )}
                        >
                          {unit}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pet-breed">{t.petBreed}</Label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Input
                    id="pet-breed"
                    role="combobox"
                    aria-expanded={breedOpen}
                    aria-controls="pet-breed-list"
                    autoComplete="off"
                    value={draft.breed}
                    onChange={(event) => {
                      setDraft({ ...draft, breed: event.target.value });
                      setBreedOpen(true);
                    }}
                    onFocus={() => setBreedOpen(true)}
                    onBlur={() => setBreedOpen(false)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape" || event.key === "Enter") {
                        setBreedOpen(false);
                      }
                    }}
                    maxLength={maxLengths.breed}
                    placeholder={t.breedPlaceholder}
                    className={cn(fieldClass, "pl-10")}
                  />
                  {breedOpen && (
                    <ul
                      id="pet-breed-list"
                      role="listbox"
                      aria-label={t.breedSuggestions}
                      className="absolute top-full z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-lg shadow-plum/15 animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150"
                    >
                      {breedMatches.length > 0 ? (
                        breedMatches.map((breed) => (
                          <li key={breed}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={draft.breed === breed}
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => {
                                setDraft({ ...draft, breed });
                                setBreedOpen(false);
                              }}
                              className={cn(
                                "flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] transition-colors hover:bg-mist",
                                draft.breed === breed &&
                                  "bg-mist font-semibold text-plum"
                              )}
                            >
                              {breed}
                              {draft.breed === breed && (
                                <Check className="size-4" aria-hidden />
                              )}
                            </button>
                          </li>
                        ))
                      ) : (
                        <li className="px-3.5 py-3 text-sm text-muted-foreground">
                          {t.breedNotFound}
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  size="lg"
                  className="w-full sm:flex-1"
                  disabled={!draftReady}
                  onClick={() => {
                    commitDraft();
                    keepPetsInView();
                  }}
                >
                  {editingPetId !== null ? (
                    <>
                      <Check /> {t.save}
                    </>
                  ) : (
                    <>
                      <Plus /> {t.addPet}
                    </>
                  )}
                </Button>
                {editingPetId !== null && (
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={cancelEditing}
                  >
                    {t.cancel}
                  </Button>
                )}
              </div>
            </div>
          )}

          {!showPetForm && pets.length < MAX_PETS && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="mt-5 w-full"
              onClick={() => {
                setShowPetForm(true);
                setPetFormAnimates(true);
              }}
            >
              <Plus /> {t.addAnother}
            </Button>
          )}

          <div className="mt-6">
            <Button
              variant="rose"
              size="lg"
              className="w-full sm:w-auto"
              disabled={!canContinueFromPets}
              onClick={() => {
                const list = showPetForm && draftReady ? commitDraft() : pets;
                if (list.length > 0) {
                  const nextPet =
                    list.find((pet) => !confirmedIds.includes(pet.id)) ??
                    list[0];
                  setActivePetId(nextPet.id);
                  goToStep(1);
                }
              }}
            >
              {t.continue} <CalendarCheck />
            </Button>
          </div>
        </div>
      )}

      {step === 1 && activePet && (
        <div className={stepAnimation}>
          <h2 className="text-xl font-bold">
            {pets.length > 1
              ? t.whichServiceForWho
              : fill(t.whichServiceFor, { name: activePet.name })}
          </h2>
          <p className="mt-1 text-[15px] text-muted-foreground">
            {pets.length > 1 ? t.severalPetsHint : t.onePetHint}
          </p>

          {pets.length > 1 && (
            <>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {t.pickPet}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {pets.map((pet) => {
                  const isActive = pet.id === activePet.id;
                  return (
                    <button
                      key={pet.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActivePetId(pet.id)}
                      className={cn(
                        "flex h-11 items-center gap-2 rounded-full border px-4 font-semibold transition-all active:scale-[0.97]",
                        isActive
                          ? "border-plum bg-plum text-paper"
                          : "border-border bg-card hover:border-plum/50"
                      )}
                    >
                      {pet.species === "dog" ? (
                        <Dog className="size-4" aria-hidden />
                      ) : (
                        <Cat className="size-4" aria-hidden />
                      )}
                      {pet.name}
                      {confirmedIds.includes(pet.id) && (
                        <span
                          className={cn(
                            "grid size-[18px] place-items-center rounded-full",
                            isActive
                              ? "bg-rose text-ink"
                              : "bg-plum text-paper"
                          )}
                          aria-hidden
                        >
                          <Check className="size-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {fill(t.servicesFor, { name: activePet.name })}
              </p>
            </>
          )}

          <div
            key={activePet.id}
            className={cn(
              "space-y-3 animate-in fade-in duration-200",
              pets.length > 1 ? "mt-3" : "mt-6"
            )}
          >
            {servicesFor(activePet.species).map((item) => {
              const chosen = activePet.services.includes(item.slug);
              const expanded = expandedService === item.slug;
              return (
                <div
                  key={item.slug}
                  className={cn(
                    "rounded-2xl border bg-card transition-all",
                    chosen
                      ? "border-plum ring-2 ring-plum/20"
                      : "border-border hover:border-plum/50"
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={chosen}
                    aria-label={fill(t.serviceForPet, {
                      service: item.name,
                      name: activePet.name,
                    })}
                    onClick={() => toggleService(item.slug)}
                    className="flex w-full items-start gap-3 p-5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[15px] text-muted-foreground">
                        {item.short}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border transition-colors",
                        chosen
                          ? "border-plum bg-plum text-paper"
                          : "border-border"
                      )}
                    >
                      {chosen && <Check className="size-4" />}
                    </span>
                  </button>
                  <div className="px-5 pb-3">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setExpandedService(expanded ? null : item.slug)
                      }
                      className="-mt-2 flex h-11 items-center gap-1 text-sm font-semibold text-plum"
                    >
                      {expanded ? t.hideDetails : t.showDetails}
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          expanded && "rotate-180"
                        )}
                        aria-hidden
                      />
                    </button>
                    {expanded && (
                      <div className="pb-2 animate-in fade-in slide-in-from-top-1 duration-200">
                        <p className="text-[15px] text-muted-foreground">
                          {item.description}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {item.includes.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2 text-[15px]"
                            >
                              <Check
                                className="mt-1 size-4 shrink-0 text-plum"
                                aria-hidden
                              />
                              {line}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:flex-wrap-reverse sm:items-center sm:justify-between">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => goToStep(0)}
            >
              <ArrowLeft /> {t.backToPets}
            </Button>
            {!activeConfirmed ? (
              <Button
                variant="rose"
                size="lg"
                className="w-full sm:w-auto"
                disabled={activePet.services.length === 0}
                onClick={confirmActivePet}
              >
                {pets.length > 1 ? (
                  <>
                    {fill(t.confirmFor, { name: activePet.name })} <Check />
                  </>
                ) : (
                  <>
                    {t.continue} <CalendarCheck />
                  </>
                )}
              </Button>
            ) : allConfirmed ? (
              <Button
                variant="rose"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => goToStep(2)}
              >
                {t.continue} <CalendarCheck />
              </Button>
            ) : (
              <Button
                variant="rose"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  const nextPet = pets.find(
                    (pet) => !confirmedIds.includes(pet.id)
                  );
                  if (nextPet) showPet(nextPet.id);
                }}
              >
                {t.nextPet} <ArrowRight />
              </Button>
            )}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className={stepAnimation}>
          {!days && (
            <p className="py-10 text-center text-muted-foreground">
              {t.loadingCalendar}
            </p>
          )}
          {days && (
            <>
              <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {t.pickDay}
              </p>
              <div className="mt-3 max-w-md rounded-2xl border border-border bg-card p-2 sm:p-4">
                <div className="flex items-center justify-between">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={t.previousMonth}
                    disabled={monthIndex <= 0}
                    onClick={() => setMonthIso(months[monthIndex - 1])}
                  >
                    <ChevronLeft className="size-5" />
                  </Button>
                  <p className="font-heading text-lg font-bold capitalize">
                    {effectiveMonth && format.month(effectiveMonth)}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={t.nextMonth}
                    disabled={
                      monthIndex < 0 || monthIndex >= months.length - 1
                    }
                    onClick={() => setMonthIso(months[monthIndex + 1])}
                  >
                    <ChevronRight className="size-5" />
                  </Button>
                </div>
                <div className="mt-2 grid grid-cols-7 gap-0.5 text-center sm:gap-1">
                  {format.weekdays.map((label) => (
                    <span
                      key={label}
                      className="py-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
                    >
                      {label}
                    </span>
                  ))}
                </div>
                <div
                  key={effectiveMonth}
                  className="grid grid-cols-7 gap-0.5 animate-in fade-in duration-200 sm:gap-1"
                >
                  {monthCells?.map((cell, index) =>
                    cell === null ? (
                      <div key={`empty-${index}`} />
                    ) : (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={!cell.day || cell.day.closed}
                        aria-pressed={cell.iso === effectiveDayIso}
                        aria-label={
                          cell.day
                            ? `${format.day(cell.iso)}${cell.day.closed ? ` (${t.closed})` : ""}`
                            : undefined
                        }
                        onClick={() => {
                          setDayIso(cell.iso);
                          setPeriodId(null);
                        }}
                        className={cn(
                          "grid aspect-square w-full place-items-center rounded-xl text-[15px] font-semibold transition-all",
                          cell.iso === effectiveDayIso
                            ? "bg-plum text-paper shadow-md shadow-plum/20"
                            : cell.day && !cell.day.closed
                              ? "text-ink hover:bg-mist active:scale-95"
                              : "text-muted-foreground/35"
                        )}
                      >
                        {cell.num}
                      </button>
                    )
                  )}
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                {t.daysHint}
              </p>

              {selectedDay && (
                <>
                  <p className="mt-7 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.pickPeriod}
                  </p>
                  <div
                    key={selectedDay.iso}
                    className="mt-3 grid grid-cols-1 gap-2 animate-in fade-in duration-200 sm:grid-cols-2"
                  >
                    {periodIds.map((id) => (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={periodId === id}
                        onClick={() => setPeriodId(id)}
                        className={cn(
                          "rounded-xl border border-border px-4 py-3.5 text-left transition-all active:scale-[0.98]",
                          periodId === id
                            ? "border-plum bg-plum text-paper"
                            : "bg-card hover:border-plum/50"
                        )}
                      >
                        <span className="block font-semibold">
                          {periods[id].label}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 block text-sm",
                            periodId === id
                              ? "text-paper/70"
                              : "text-muted-foreground"
                          )}
                        >
                          {periods[id].hint}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <p className="mt-4 text-sm text-muted-foreground">
                {t.periodHint}
              </p>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() => goToStep(1)}
                >
                  <ArrowLeft /> {t.backToServices}
                </Button>
                <Button
                  variant="rose"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={periodId === null}
                  onClick={() => goToStep(3)}
                >
                  {t.continue} <CalendarCheck />
                </Button>
              </div>
            </>
          )}
        </div>
      )}

      {step === 3 && selectedDay && periodId && pets.length > 0 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(new FormData(event.currentTarget));
          }}
          className={cn(stepAnimation, "space-y-6")}
        >
          <div className="rounded-2xl bg-mist/60 p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="font-bold first-letter:uppercase">
                {format.day(selectedDay.iso)} · {periods[periodId].label} (
                {periods[periodId].hint})
              </p>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={t.editDay}
                onClick={() => goToStep(2)}
              >
                <Pencil className="size-4" />
              </Button>
            </div>
            <ul className="mt-3 space-y-1">
              {pets.map((pet) => (
                <li key={pet.id} className="text-[15px]">
                  <span className="font-semibold">{pet.name}</span>{" "}
                  <span className="text-muted-foreground">
                    ({t[pet.species]}, {petDetails(pet)}){t.colon}{" "}
                    {serviceNames(pet)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">{t.yourName}</Label>
              <Input
                id="name"
                name="name"
                required
                value={contact.name}
                onChange={(event) =>
                  setContact({ ...contact, name: event.target.value })
                }
                maxLength={maxLengths.customerName}
                autoComplete="name"
                placeholder={t.yourNamePlaceholder}
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t.phone}</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                value={contact.phone}
                onChange={(event) =>
                  setContact({ ...contact, phone: event.target.value })
                }
                pattern={phonePattern}
                title={t.phonePlaceholder}
                autoComplete="tel"
                placeholder={t.phonePlaceholder}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">
              {pets.length > 1 ? t.notesMany : t.notesOne}
            </Label>
            <Textarea
              id="notes"
              name="notes"
              rows={2}
              value={contact.notes}
              onChange={(event) =>
                setContact({ ...contact, notes: event.target.value })
              }
              maxLength={maxLengths.notes}
              placeholder={t.notesPlaceholder}
              className="min-h-22 w-full rounded-xl px-4 py-3 text-base"
            />
          </div>

          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
          />

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-4 py-3 text-[15px] font-medium text-destructive"
            >
              {t.errors[error]}
            </p>
          )}

          <Button
            type="submit"
            variant="rose"
            size="lg"
            className="w-full"
            disabled={sending}
          >
            {sending ? <Spinner aria-hidden /> : <CalendarCheck />}
            {sending ? t.submitting : t.submit}
          </Button>
          <p className="text-center text-sm text-muted-foreground text-pretty">
            {t.demoNotice}
          </p>
        </form>
      )}
    </div>
  );
}
