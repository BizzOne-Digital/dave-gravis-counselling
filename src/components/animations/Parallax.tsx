"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Gentle vertical parallax for hero imagery; disabled for reduced motion. */
export function Parallax({ children, className, amount = 60 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : amount]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="absolute inset-0 -top-[6%] h-[112%] will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
