"use client";

import { motion, useReducedMotion } from "framer-motion";

import { fadeUpVariants } from "@/config/motion";

export function MotionPage({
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
      animate="visible"
      variants={fadeUpVariants}
    >
      {children}
    </motion.div>
  );
}
