"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Spooky, TRACKS } from "./spooky";

export type MusicState = ReturnType<typeof useSpooky>;

export function useSpooky() {
  const engine = useRef<Spooky | null>(null);
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const get = () => (engine.current ??= new Spooky());
  useEffect(() => () => engine.current?.dispose(), []);

  /** Must be called from a click so the browser allows sound. */
  const start = useCallback(() => { get().start(); setPlaying(true); }, []);
  const pause = useCallback(() => { engine.current?.stop(); setPlaying(false); }, []);
  const toggle = useCallback(() => (playing ? pause() : start()), [playing, pause, start]);
  const skip = useCallback((n: number) => {
    const next = (track + n + TRACKS.length) % TRACKS.length;
    setTrack(next);
    get().setTrack(next, playing);
  }, [track, playing]);
  const thunder = useCallback(() => engine.current?.thunder(), []);

  return { playing, track, start, pause, toggle, skip, thunder };
}
