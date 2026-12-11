"use client";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * LazyMotion + domAnimation ships a lighter animation engine than the full `motion` build.
 * Use `m.div` (not `motion.div`) everywhere; `strict` throws if `motion.*` slips back in.
 * reducedMotion="user" respects prefers-reduced-motion.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
