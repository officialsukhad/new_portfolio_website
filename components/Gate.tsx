"use client";
import { useEffect, useRef } from "react";
import { Pumpkin } from "./Pumpkin";

/** The front door: entering here is also the click that lets the browser play sound. */
export function Gate({ onEnter }: { onEnter: (sound: boolean) => void }) {
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus(), []);
  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <Pumpkin size={190} className="gate-pumpkin" />
      <h2 id="gate-title" className="gate-title">Knock, knock…</h2>
      <p className="gate-sub">Sukhad Sahay’s portfolio lives on the other side of this door.</p>
      <div className="gate-btns">
        <button ref={first} className="btn btn-fire" onClick={() => onEnter(true)}>Enter if you dare</button>
        <button className="btn btn-ghost" onClick={() => onEnter(false)}>Enter quietly</button>
      </div>
      <p className="gate-hint">Best with sound on. It’s only a little spooky.</p>
    </div>
  );
}
