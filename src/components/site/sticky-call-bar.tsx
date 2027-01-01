"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { VariantProps } from "class-variance-authority";
import { CalendarCheck, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { business } from "@/content/business";
import { cn } from "@/lib/utils";

type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];

type Ripple = { id: number; x: number; y: number; size: number };

const pressClass =
  "relative overflow-hidden origin-bottom duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:z-10 active:scale-[1.05] group-has-[:active]:not-active:scale-[0.94]";

function useRipples() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const spawn = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.2;
    setRipples((current) => [
      ...current,
      {
        id: Date.now() + Math.random(),
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        size,
      },
    ]);
  };
  const clear = (id: number) =>
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  return { ripples, spawn, clear };
}

function RippleLayer({
  ripples,
  onDone,
}: {
  ripples: Ripple[];
  onDone: (id: number) => void;
}) {
  return (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden
          onAnimationEnd={() => onDone(ripple.id)}
          className="ripple pointer-events-none absolute rounded-full bg-white/35"
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </>
  );
}

function RippleAction({
  href,
  variant,
  internal = false,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  internal?: boolean;
  children: React.ReactNode;
}) {
  const { ripples, spawn, clear } = useRipples();
  const className = cn(buttonVariants({ variant }), pressClass);
  const content = (
    <>
      {children}
      <RippleLayer ripples={ripples} onDone={clear} />
    </>
  );
  return internal ? (
    <Link href={href} onPointerDown={spawn} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} onPointerDown={spawn} className={className}>
      {content}
    </a>
  );
}

export function StickyCallBar({
  callLabel,
  bookLabel,
  bookHref,
}: {
  callLabel: string;
  bookLabel: string;
  bookHref: string;
}) {
  // On the booking page it would cover the form and compete with its buttons.
  if (usePathname() === bookHref) return null;

  return (
    <>
      <div aria-hidden className="h-[84px] md:hidden" />
      <div
        data-slot="call-bar"
        className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 mx-auto max-w-md transition duration-300 ease-out rounded-full border border-white/40 bg-rose/10 bg-linear-to-b from-white/35 via-white/5 to-white/15 px-3 py-2 shadow-[0_18px_40px_-12px_rgba(42,26,38,0.3),0_2px_8px_-2px_rgba(42,26,38,0.15),inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(255,255,255,0.4)] backdrop-blur-2xl backdrop-saturate-200 md:hidden">
        <div className="group grid grid-cols-2 gap-2">
          <RippleAction href={business.phoneHref}>
            <Phone /> {callLabel}
          </RippleAction>
          <RippleAction href={bookHref} variant="rose" internal>
            <CalendarCheck /> {bookLabel}
          </RippleAction>
        </div>
      </div>
    </>
  );
}
