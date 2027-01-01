"use client";

import type { ComponentProps, ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  pendingLabel,
  className,
  ...props
}: Omit<ComponentProps<typeof Button>, "type" | "disabled" | "className"> & {
  children: ReactNode;
  // Read aloud by screen readers, which can't see the circle.
  pendingLabel: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      {...props}
      type="submit"
      disabled={pending}
      className={cn("relative", className)}
    >
      {pending ? (
        <>
          {/* Still takes up its space, so the button keeps its size. */}
          <span className="invisible contents">{children}</span>
          <Spinner
            aria-label={pendingLabel}
            className="absolute inset-0 m-auto size-5"
          />
        </>
      ) : (
        children
      )}
    </Button>
  );
}
