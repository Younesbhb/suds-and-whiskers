import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { signInDemo } from "@/actions/admin";
import { OwnerLoginForm } from "@/components/admin/owner-login-form";
import { SubmitButton } from "@/components/submit-button";
import { getContent } from "@/content";
import { getLang } from "@/lib/i18n";
import { getSession } from "@/lib/session";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/admin/login">): Promise<Metadata> {
  return { title: getContent(await getLang(params)).admin.loginTitle };
}

export default async function LoginPage({
  params,
}: PageProps<"/[lang]/admin/login">) {
  const lang = await getLang(params);
  if (await getSession()) redirect(`/${lang}/admin`);
  const { admin: t, contactPage, home } = getContent(lang);
  return (
    <div className="mx-auto grid max-w-md gap-6 lg:max-w-none lg:grid-cols-2 lg:gap-14">
      {/* Hidden on narrow phones, where it would push the demo button off screen. */}
      <div className="relative hidden h-32 overflow-hidden rounded-2xl bg-mist animate-in fade-in duration-700 motion-reduce:animate-none min-[380px]:block sm:h-48 lg:h-full">
        <Image
          src="/images/groomer.jpg"
          alt={home.about.photoAlt}
          fill
          sizes="(min-width: 1024px) 50rem, 28rem"
          className="object-cover"
          preload
        />
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 motion-reduce:animate-none">
        <h1 className="text-3xl font-bold leading-[1.1] text-balance md:text-4xl">
          {t.loginTitle}
        </h1>
        <p className="mt-3 text-muted-foreground text-pretty">{t.loginLead}</p>

        <section className="mt-8 rounded-2xl bg-mist p-6">
          <h2 className="text-lg font-bold">{t.demoTitle}</h2>
          <p className="mt-2 text-[15px] text-muted-foreground text-pretty">
            {t.demoText}
          </p>
          <form action={signInDemo.bind(null, lang)} className="mt-5">
            <SubmitButton
              variant="rose"
              size="lg"
              pendingLabel={t.openingDemo}
              className="w-full"
            >
              {t.demoButton}
            </SubmitButton>
          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold">{t.ownerTitle}</h2>
          <OwnerLoginForm
            lang={lang}
            labels={{
              email: contactPage.email,
              password: t.password,
              signIn: t.signIn,
              signingIn: t.signingIn,
              wrongLogin: t.wrongLogin,
              tooManyTries: t.tooManyTries,
              loginFailed: t.loginFailed,
            }}
          />
        </section>
      </div>
    </div>
  );
}
