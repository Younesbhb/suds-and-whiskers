import type { Metadata } from "next";
import { BadgeDollarSign, HeartHandshake, Images } from "lucide-react";
import { SpeciesPage } from "@/components/site/species-page";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/dog-grooming">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "dog");
}

export default async function DogGroomingPage({
  params,
}: PageProps<"/[lang]/dog-grooming">) {
  return (
    <SpeciesPage
      lang={await getLang(params)}
      species="dog"
      icons={[BadgeDollarSign, HeartHandshake, Images]}
      faqIds={["price", "not-right", "nervous"]}
    />
  );
}
