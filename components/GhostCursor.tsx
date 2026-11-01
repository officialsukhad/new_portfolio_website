"use client";
import { useEffect, useRef } from "react";
import { createSpring } from "../lib/spring";

const GLOW = 340; // half the size of the glow element

/**
 * A little ghost drifts after the pointer, and a warm candle glow follows it.
 * Both are moved with transforms only (no layout, no style recalculation), and nothing runs while the pointer is still.
 */
export function GhostCursor() {
  const ghost = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const g = ghost.current, l = glow.current;
    if (!g || !l) return;
    const place = (x: number, y: number) => { l.style.transform = `translate3d(${x - GLOW}px,${y - GLOW}px,0)`; };
    place(innerWidth / 2, innerHeight * 0.3); // resting position before the pointer moves

    if (matchMedia("(pointer: coarse)").matches) return; // touch: no cursor to follow
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const spring = createSpring(80, 14, [-120, -120], ([x, y], [vx]) => {
      const tilt = Math.max(-18, Math.min(18, (vx / 900) * 18));
      g.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`;
    });
    const move = (e: PointerEvent) => {
      place(e.clientX, e.clientY);
      reduce ? spring.jump([e.clientX + 20, e.clientY + 14]) : spring.to([e.clientX + 20, e.clientY + 14]);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); spring.stop(); };
  }, []);

  return (
    <>
      <div ref={glow} className="glow" aria-hidden="true" />
      <div ref={ghost} className="ghost" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="38" height="38">
          <path d="M6 36V17C6 7 12 2 20 2s14 5 14 15v19l-5-4-4.500 5L20 32l-4.500 5L11 32z" fill="#f4f1ff" />
          <ellipse cx="15" cy="17" rx="2.4" ry="3.2" fill="#1a0b2e" /><ellipse cx="25" cy="17" rx="2.4" ry="3.2" fill="#1a0b2e" />
          <ellipse cx="20" cy="25" rx="2.4" ry="3" fill="#1a0b2e" />
        </svg>
      </div>
    </>
  );
}
