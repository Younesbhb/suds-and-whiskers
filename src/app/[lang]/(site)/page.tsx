import type { Metadata } from "next";
import { AboutSection } from "@/components/home/about-section";
import { CtaSection } from "@/components/home/cta-section";
import { DemoLine } from "@/components/home/demo-line";
import { FaqSection } from "@/components/home/faq-section";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { HowItWorks } from "@/components/home/how-it-works";
import { PricePreview } from "@/components/home/price-preview";
import { ReviewsSection } from "@/components/home/reviews-section";
import { ScrollHero } from "@/components/home/scroll-hero";
import { ServicesSection } from "@/components/home/services-section";
import { VisitSection } from "@/components/home/visit-section";
import { getLang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/pages";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  return pageMetadata(await getLang(params), "home");
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const lang = await getLang(params);
  return (
    <div className="[--demo-line:2.75rem]">
      <DemoLine lang={lang} />
      <ScrollHero lang={lang} />
      <ServicesSection lang={lang} />
      <PricePreview lang={lang} />
      <GalleryPreview lang={lang} />
      <HowItWorks lang={lang} />
      <AboutSection lang={lang} />
      <ReviewsSection lang={lang} />
      <FaqSection lang={lang} />
      <VisitSection lang={lang} />
      <CtaSection lang={lang} />
    </div>
  );
}
