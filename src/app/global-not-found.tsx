import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontVariables } from "@/app/fonts";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | Suds & Whiskers",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="grid min-h-full place-items-center">
        <main className="mx-auto flex max-w-2xl flex-col items-center px-5 py-20 text-center">
          <p className="font-heading text-7xl font-bold text-plum">404</p>
          <h1 className="mt-4 text-3xl font-bold text-balance md:text-4xl">
            This page slipped off the leash
          </h1>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            It may have moved, or it never existed.{" "}
            <span lang="fr">Cette page n&apos;existe pas.</span>
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/en" className={buttonVariants({ variant: "rose" })}>
              Back to home
            </Link>
            <Link
              href="/fr"
              lang="fr"
              className={buttonVariants({ variant: "outline" })}
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
