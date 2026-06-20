"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { viewportConfig } from "@/animations";

type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  as?: "div" | "section";
  amount?: number;
  once?: boolean;
};

const directionVariants = {
  up: { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -60 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
};

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
  as = "div",
  amount = 0.15,
  once = true,
}: AnimatedSectionProps) {
  const Component = as === "section" ? motion.section : motion.div;
  const variants = directionVariants[direction];

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-60px", amount }}
      variants={{
        hidden: { ...variants.hidden },
        visible: {
          ...variants.visible,
          transition: {
            duration: 0.9,
            ease: [0.25, 0.1, 0.25, 1],
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
