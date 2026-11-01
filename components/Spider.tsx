"use client";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/** A spider lowers itself on a thread as you scroll down, and climbs back up as you scroll up. */
export function Spider() {
  const { scrollYProgress } = useScroll();
  const height = useSpring(useTransform(scrollYProgress, [0, 1], [70, 440]), { stiffness: 60, damping: 12 });
  return (
    <motion.div className="spider" aria-hidden="true" style={{ height }}>
      <i className="thread" />
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="#0d0518" strokeWidth="1.8" strokeLinecap="round">
        <path d="M14 21Q4 14 2 24M14 24Q3 24 5 34M15 27Q8 32 10 38M26 21Q36 14 38 24M26 24Q37 24 35 34M25 27Q32 32 30 38" />
        <ellipse cx="20" cy="26" rx="8" ry="9" fill="#0d0518" /><circle cx="20" cy="15" r="5.500" fill="#0d0518" />
        <circle cx="18" cy="14" r="1.200" fill="#ff3b3b" stroke="none" /><circle cx="22" cy="14" r="1.200" fill="#ff3b3b" stroke="none" />
      </svg>
    </motion.div>
  );
}
