"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

type BeforeAfterSliderProps = {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  labels: { before: string; after: string; label: string };
  className?: string;
  sizes?: string;
  preload?: boolean;
};

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  labels,
  className,
  sizes = "(min-width: 1024px) 34rem, 100vw",
  preload = false,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [active, setActive] = useState(false);

  return (
    <div
      className={cn(
        "relative select-none overflow-hidden rounded-2xl bg-mist",
        className
      )}
    >
      <Image
        src={beforeSrc}
        alt={beforeAlt}
        fill
        sizes={sizes}
        preload={preload}
        draggable={false}
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      >
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          sizes={sizes}
          preload={preload}
          draggable={false}
          className="object-cover"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0"
        style={{ left: `${position}%` }}
      >
        <div className="absolute inset-y-0 -left-px w-0.5 bg-ink/75" />
        <div
          className={cn(
            "absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/55 text-paper backdrop-blur-sm transition-shadow duration-200",
            active
              ? "shadow-[0_0_0_1px_rgba(255,255,255,0.55),0_0_18px_6px_rgba(255,255,255,0.5)]"
              : "shadow-lg"
          )}
        >
          <ChevronsLeftRight className="size-5" aria-hidden />
        </div>
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-ink/55 px-3 py-1 text-xs font-semibold text-paper backdrop-blur-sm">
        {labels.before}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-ink/55 px-3 py-1 text-xs font-semibold text-paper backdrop-blur-sm">
        {labels.after}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        onPointerDown={() => setActive(true)}
        onPointerUp={() => setActive(false)}
        onPointerCancel={() => setActive(false)}
        onBlur={() => setActive(false)}
        aria-label={labels.label}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
