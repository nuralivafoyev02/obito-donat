"use client";

import { motion, useReducedMotion } from "framer-motion";

import { fadeUpVariants } from "@/config/motion";

export function Reveal({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUpVariants}
    >
      {children}
    </motion.div>
  );
}
