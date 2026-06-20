import { Variants, Transition } from "framer-motion";

// ── Easing curves (Stripe/Linear-quality) ──
export const smoothEase: Transition = {
  duration: 0.8,
  ease: [0.25, 0.1, 0.25, 1],
};

export const sharpEase: Transition = {
  duration: 0.5,
  ease: [0.33, 1, 0.68, 1],
};

export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
  mass: 0.8,
};

export const slowSpring: Transition = {
  type: "spring",
  stiffness: 50,
  damping: 25,
  mass: 1,
};

export const bouncySpring: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 18,
  mass: 0.6,
};

// ── Fade + direction variants ──
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothEase,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothEase,
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothEase,
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothEase,
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: sharpEase,
  },
};

// ── Stagger system ──
export const staggerChildren: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const staggerItemScale: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// ── Card hover effects ──
export const cardHover = {
  whileHover: {
    y: -6,
    scale: 1.02,
    boxShadow: "0 24px 48px -12px rgba(0,0,0,0.12)",
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
  whileTap: { y: 0, scale: 0.99, transition: { duration: 0.15 } },
};

export const hoverLift = {
  whileHover: { y: -4, transition: { duration: 0.3, ease: "easeOut" } },
  whileTap: { y: 0, transition: { duration: 0.15 } },
};

export const hoverScale = {
  whileHover: { scale: 1.04, transition: { duration: 0.3, ease: "easeOut" } },
  whileTap: { scale: 0.97, transition: { duration: 0.15 } },
};

export const hoverGlow = {
  whileHover: {
    scale: 1.02,
    transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
  },
  whileTap: { scale: 0.99, transition: { duration: 0.15 } },
};

// ── Image zoom on hover ──
export const imageHoverScale = {
  whileHover: { scale: 1.06 },
  transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
};

// ── Parallax scroll variants ──
export const parallaxY = (offset: number = 40): Variants => ({
  hidden: { opacity: 0, y: offset },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] },
  },
});

// ── Viewport configs ──
export const viewportConfig = {
  once: true,
  margin: "-80px",
  amount: 0.15,
};

export const viewportEarly = {
  once: true,
  margin: "-40px",
  amount: 0.05,
};

export const viewportStagger = {
  once: true,
  margin: "-60px",
  amount: 0.08,
};

// ── Section entrance mask (for full-section reveals) ──
export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  },
};
