"use client";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useSpooky } from "../lib/useSpooky";
import { Gate } from "./Gate";
import { GhostCursor } from "./GhostCursor";
import { MusicBox } from "./MusicBox";
import { Spider } from "./Spider";

/**
 * Orchestrates the interactive layer: the door, music, lightning and the “banish the spooks” switch.
 * State is mirrored to <html data-gate / data-mode> so the CSS can react.
 */
export function Haunt() {
  const [open, setOpen] = useState(false);
  const [calm, setCalm] = useState(false);
  const [doorGone, setDoorGone] = useState(false);
  const music = useSpooky();
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => void (document.documentElement.dataset.gate = open ? "open" : "closed"), [open]);
  useEffect(() => void (document.documentElement.dataset.mode = calm ? "calm" : "haunted"), [calm]);

  // Once the door has faded out, remove it (and its animations) from the page entirely.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setDoorGone(true), 1300);
    return () => clearTimeout(t);
  }, [open]);

  // Lightning every so often, with thunder rolling in a moment later.
  const { thunder } = music;
  useEffect(() => {
    if (!open || calm || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const strike = () => {
      const el = flash.current;
      if (el) { el.classList.remove("go"); void el.offsetWidth; el.classList.add("go"); }
      setTimeout(thunder, 450 + Math.random() * 500);
      t = setTimeout(strike, 14000 + Math.random() * 16000);
    };
    t = setTimeout(strike, 7000);
    return () => clearTimeout(t);
  }, [open, calm, thunder]);

  const enter = (sound: boolean) => { setOpen(true); if (sound) music.start(); };
  const setMode = (c: boolean) => { setCalm(c); if (c) music.pause(); };

  return (
    <>
      {!doorGone && <Gate onEnter={enter} />}
      <GhostCursor />
      <Spider />
      <div ref={flash} className="flash" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <MusicBox {...music} />
      <button className="banish" onClick={() => setMode(!calm)}>
        {calm ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
        <span>{calm ? "Summon the spooks" : "Banish the spooks"}</span>
      </button>
    </>
  );
}
