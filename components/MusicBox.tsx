"use client";
import { Ghost, Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { TRACKS } from "../lib/spooky";
import type { MusicState } from "../lib/useSpooky";

export function MusicBox({ playing, track, toggle, skip }: MusicState) {
  return (
    <div className={`mbox${playing ? " pl" : ""}`} role="group" aria-label="Haunted music box">
      <div className="mbox-notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></div>
      <div className="mbox-head"><Ghost size={15} aria-hidden="true" /> music box</div>
      <div className="mbox-track">{TRACKS[track].name}</div>
      <div className="mbox-btns">
        <button onClick={() => skip(-1)} aria-label="Previous track"><SkipBack size={14} /></button>
        <button onClick={toggle} aria-label={playing ? "Pause the music" : "Play the music"}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>
        <button onClick={() => skip(1)} aria-label="Next track"><SkipForward size={14} /></button>
      </div>
    </div>
  );
}
