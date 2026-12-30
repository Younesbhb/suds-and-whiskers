import type { Metadata } from "next";
import { Cat, Clock, Scissors } from "lucide-react";
import { SpeciesPage } from "@/components/site/species-page";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/cat-grooming">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "cat");
}

export default async function CatGroomingPage({
  params,
}: PageProps<"/[lang]/cat-grooming">) {
  return (
    <SpeciesPage
      lang={await getLang(params)}
      species="cat"
      icons={[Cat, Scissors, Clock]}
      faqIds={["cats", "mats", "nervous", "nails"]}
    />
  );
}
