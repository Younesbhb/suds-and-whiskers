"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { EASE } from "@/components/site/reveal";

export function RequestList({
  requests,
  leaveTo,
  empty,
}: {
  requests: { id: string; card: ReactNode }[];
  leaveTo: "left" | "right";
  empty: string;
}) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.4, ease: EASE }}
    >
      {/* Clipped at the edges of the screen, so a card sliding away can't make
          the page scroll sideways. */}
      <ul className="relative -mx-5 mt-6 flex flex-col gap-4 overflow-x-clip px-5 md:-mx-8 md:px-8">
        <AnimatePresence mode="popLayout">
          {requests.map(({ id, card }) => (
            <motion.li
              key={id}
              layout="position"
              exit={{
                opacity: 0,
                x: leaveTo === "right" ? 64 : -64,
                pointerEvents: "none",
              }}
            >
              {card}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {/* Only fades in after the last card has left, not when the tab opens. */}
      <AnimatePresence initial={false}>
        {requests.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="py-16 text-center text-muted-foreground"
          >
            {empty}
          </motion.p>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
