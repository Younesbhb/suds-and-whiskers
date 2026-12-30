import { getServices } from "@/content";
import {
  business,
  openingHours,
  serviceData,
  siteUrl,
} from "@/content/business";
import type { Content } from "@/content/en";
import type { Lang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

const BUSINESS_ID = `${siteUrl}/#salon`;

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text in the data from closing the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const { street, city, province, postalCode } = business.address;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": BUSINESS_ID,
        name: business.name,
        url: siteUrl,
        telephone: business.phoneHref.replace("tel:", ""),
        email: business.email,
        image: `${siteUrl}/images/after-doodle.jpg`,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: street,
          addressLocality: city,
          addressRegion: province,
          postalCode,
          addressCountry: "CA",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: openingHours.days,
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
      }}
    />
  );
}

export function ServicesJsonLd({ lang }: { lang: Lang }) {
  const page = `${siteUrl}${pageHref(lang, "services")}`;
  return (
    <JsonLd
      data={getServices(lang).map((service) => ({
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${page}#${service.slug}`,
        name: service.name,
        description: service.description,
        provider: { "@id": BUSINESS_ID },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: serviceData[service.slug].priceFrom,
            priceCurrency: "CAD",
          },
        },
      }))}
    />
  );
}

export function FaqJsonLd({ items }: { items: Content["faqs"] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }}
    />
  );
}
