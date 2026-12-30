"use client";

import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { createAuthClient } from "better-auth/client";
import { SubmitButton } from "@/components/admin/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Lang } from "@/lib/i18n";

const authClient = createAuthClient();

type LoginError = "wrongLogin" | "tooManyTries" | "loginFailed";

function errorFor(status: number): LoginError {
  if (status === 429) return "tooManyTries";
  return status === 400 || status === 401 ? "wrongLogin" : "loginFailed";
}

export function OwnerLoginForm({
  lang,
  labels,
}: {
  lang: Lang;
  labels: Record<
    "email" | "password" | "signIn" | "signingIn" | LoginError,
    string
  >;
}) {
  const router = useRouter();
  // Called from the browser on purpose: Better Auth only counts wrong attempts
  // for requests that come through its own address.
  const [state, action] = useActionState(
    async (
      _previous: { email: string; error: LoginError | null },
      formData: FormData
    ) => {
      const email = String(formData.get("email"));
      const password = String(formData.get("password"));
      const { error } = await authClient.signIn.email({ email, password });
      if (error) return { email, error: errorFor(error.status) };
      router.replace(`/${lang}/admin`);
      return { email, error: null };
    },
    { email: "", error: null }
  );
  const described = {
    "aria-invalid": state.error === "wrongLogin",
    "aria-describedby": state.error ? "login-error" : undefined,
    className: "h-11 w-full rounded-xl px-4 text-base",
  };
  return (
    <form action={action} className="mt-5 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">{labels.email}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue={state.email}
          {...described}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">{labels.password}</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          {...described}
        />
      </div>
      {state.error && (
        <p
          id="login-error"
          role="alert"
          className="text-sm font-medium text-destructive"
        >
          {labels[state.error]}
        </p>
      )}
      <SubmitButton
        variant="outline"
        pendingLabel={labels.signingIn}
        className="w-full"
      >
        {labels.signIn}
      </SubmitButton>
    </form>
  );
}
