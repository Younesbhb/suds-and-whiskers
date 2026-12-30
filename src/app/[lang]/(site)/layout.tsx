import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LocalBusinessJsonLd } from "@/components/site/json-ld";
import { StickyCallBar } from "@/components/site/sticky-call-bar";
import { getContent } from "@/content";
import { getLang } from "@/lib/i18n";
import { pageHref } from "@/lib/pages";

export default async function SiteLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const lang = await getLang(params);
  const { actions } = getContent(lang);
  return (
    <>
      <LocalBusinessJsonLd />
      <Header lang={lang} />
      <main className="flex-1">{children}</main>
      <Footer lang={lang} />
      <StickyCallBar
        callLabel={actions.call}
        bookLabel={actions.book}
        bookHref={pageHref(lang, "book")}
      />
    </>
  );
}
