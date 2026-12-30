import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "@/app/fonts";
import { business, siteUrl } from "@/content/business";
import { dateLocales, getLang, langs } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = await getLang(params);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: business.name, template: `%s | ${business.name}` },
    // The salon is fictional: it must never show up when someone in Montreal
    // searches for a real groomer.
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: dateLocales[lang].replace("-", "_"),
      siteName: business.name,
      images: [{ url: "/images/after-doodle.jpg", width: 1400, height: 933 }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const lang = await getLang(params);
  return (
    <html
      lang={dateLocales[lang]}
      data-scroll-behavior="smooth"
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
