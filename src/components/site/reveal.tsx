"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];
const DURATION = 0.8;
const STAGGER = 0.1;
const VIEWPORT = { once: true, margin: "0px 0px -15% 0px" };

export function Reveal({
  children,
  className,
  delay = 0,
  pop = false,
  distance = 48,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  pop?: boolean;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  const hidden = reduce
    ? { opacity: 0 }
    : pop
      ? { opacity: 0, scale: 0.6 }
      : { opacity: 0, y: distance };

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT}
      transition={
        pop && !reduce
          ? { type: "spring", stiffness: 45, damping: 8, delay }
          : { duration: DURATION, ease: EASE, delay }
      }
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({
  children,
  className,
  stagger = STAGGER,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 48 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

// Same idea as RevealGroup / RevealItem, but as <ul> / <li> so screen readers
// still announce a real list. The rows are much shorter than the home page
// cards, so they only travel 16 px.
export function RevealList({
  children,
  className,
  stagger = STAGGER,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.ul
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.ul>
  );
}

export function RevealListItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
  };

  return (
    <motion.li className={className} variants={variants}>
      {children}
    </motion.li>
  );
}
