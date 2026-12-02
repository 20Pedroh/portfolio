
"use client";

import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
}

export default function ScrollReveal({
  children,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "start 40%"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [80, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [0.95, 1]
  );

  return (
    <motion.div
      ref={ref}
      style={{
        opacity,
        y,
        scale,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
