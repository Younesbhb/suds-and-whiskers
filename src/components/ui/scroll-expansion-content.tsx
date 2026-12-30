"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function ScrollExpandContent({
  show,
  children,
}: {
  show: boolean;
  children?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="flex flex-col w-full px-5 py-10 md:px-8 lg:py-20"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 48 }}
      animate={{
        opacity: show ? 1 : 0,
        y: show || reduceMotion ? 0 : 48,
      }}
      transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
