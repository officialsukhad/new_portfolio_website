"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";

/** A little ghost drifts after the pointer, and a warm candle glow follows it (--mx / --my drive the CSS). */
export function GhostCursor() {
  const px = useMotionValue(-120), py = useMotionValue(-120);
  const x = useSpring(px, { stiffness: 80, damping: 14 }), y = useSpring(py, { stiffness: 80, damping: 14 });
  const tilt = useTransform(useVelocity(x), [-900, 900], [-18, 18]);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      px.set(e.clientX + 20); py.set(e.clientY + 14);
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [px, py]);
  return (
    <motion.div className="ghost" aria-hidden="true" style={{ x, y, rotate: tilt }}>
      <svg viewBox="0 0 40 40" width="38" height="38">
        <path d="M6 36V17C6 7 12 2 20 2s14 5 14 15v19l-5-4-4.500 5L20 32l-4.500 5L11 32z" fill="#f4f1ff" />
        <ellipse cx="15" cy="17" rx="2.4" ry="3.2" fill="#1a0b2e" /><ellipse cx="25" cy="17" rx="2.4" ry="3.2" fill="#1a0b2e" />
        <ellipse cx="20" cy="25" rx="2.4" ry="3" fill="#1a0b2e" />
      </svg>
    </motion.div>
  );
}
