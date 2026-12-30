import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { signInDemo } from "@/actions/admin";
import { OwnerLoginForm } from "@/components/admin/owner-login-form";
import { SubmitButton } from "@/components/admin/submit-button";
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
  const { admin: t, contactPage } = getContent(lang);
  return (
    <div className="mx-auto max-w-md">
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
            pendingLabel={t.signingIn}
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
  );
}
