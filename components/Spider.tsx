"use client";
import { useEffect, useRef } from "react";
import { createSpring } from "../lib/spring";

const MIN = 70, MAX = 440; // how far the thread reaches at the top / bottom of the page

/** A spider lowers itself on a thread as you scroll down, and climbs back up as you scroll up. Transform-only. */
export function Spider() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spring = createSpring(60, 12, [MIN], ([y]) => { el.style.transform = `translate3d(0,${y}px,0)`; });
    let max = 1;
    const update = () => {
      const p = Math.min(1, Math.max(0, scrollY / max));
      const y = MIN + (MAX - MIN) * p;
      reduce ? spring.jump([y]) : spring.to([y]);
    };
    const measure = () => { max = Math.max(1, document.documentElement.scrollHeight - innerHeight); update(); };
    measure();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", measure); ro.disconnect(); spring.stop(); };
  }, []);

  return (
    <div ref={box} className="spider" aria-hidden="true">
      <i className="thread" />
      <svg viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="#0d0518" strokeWidth="1.8" strokeLinecap="round">
        <path d="M14 21Q4 14 2 24M14 24Q3 24 5 34M15 27Q8 32 10 38M26 21Q36 14 38 24M26 24Q37 24 35 34M25 27Q32 32 30 38" />
        <ellipse cx="20" cy="26" rx="8" ry="9" fill="#0d0518" /><circle cx="20" cy="15" r="5.500" fill="#0d0518" />
        <circle cx="18" cy="14" r="1.200" fill="#ff3b3b" stroke="none" /><circle cx="22" cy="14" r="1.200" fill="#ff3b3b" stroke="none" />
      </svg>
    </div>
  );
}
