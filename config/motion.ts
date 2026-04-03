export const motionDurations = {
  instant: 0.14,
  fast: 0.22,
  base: 0.32,
  slow: 0.48,
  leisurely: 0.7
} as const;

export const motionEase = {
  standard: [0.22, 1, 0.36, 1],
  entrance: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1]
} as const;

export const motionSprings = {
  soft: {
    type: "spring" as const,
    stiffness: 260,
    damping: 26,
    mass: 0.9
  },
  snappy: {
    type: "spring" as const,
    stiffness: 320,
    damping: 28,
    mass: 0.85
  },
  sheet: {
    type: "spring" as const,
    stiffness: 280,
    damping: 30,
    mass: 0.95
  }
} as const;

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: motionDurations.base,
      ease: motionEase.entrance
    }
  }
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04
    }
  }
};

export const scaleTap = {
  whileTap: { scale: 0.985 },
  whileHover: { y: -2 }
};
