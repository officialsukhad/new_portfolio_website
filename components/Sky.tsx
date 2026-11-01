import type { CSSProperties } from "react";
import { Pumpkin } from "./Pumpkin";

// 70 stars, painted as 6 layers of gradient dots (one layer per twinkle phase) instead of 70 separate animated elements.
const PHASES = 6;
const STAR_LAYERS = Array.from({ length: PHASES }, (_, p) =>
  Array.from({ length: 70 }, (_, i) => ({ x: (i * 97) % 100, y: (i * 53) % 62, s: 1 + (i % 3), d: ((i * 7) % 50) / 10 }))
    .filter((s) => Math.min(PHASES - 1, Math.floor((s.d / 5) * PHASES)) === p)
    .map((s) => `radial-gradient(circle at ${s.x}% ${s.y}%, #fff ${Math.max(0, s.s / 2 - 0.4)}px, transparent ${s.s / 2 + 0.5}px)`)
    .join(","),
);
const BATS = [
  { t: "9vh", d: "26s", w: "-4s", s: 46 }, { t: "22vh", d: "34s", w: "-19s", s: 34 },
  { t: "14vh", d: "41s", w: "-30s", s: 54 }, { t: "34vh", d: "30s", w: "-11s", s: 28 },
];
// [x, top, width, height]
const STONES = [[30, 0, 46, 70], [112, 0, 40, 52], [212, 0, 44, 66], [334, 0, 36, 48], [470, 0, 42, 60], [622, 0, 38, 50], [764, 0, 46, 72], [884, 0, 40, 54], [1004, 0, 44, 64], [1104, 0, 36, 48]];
const stone = ([x, , w, h]: number[]) => `M${x} 220V${220 - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${220 - h + w / 2}V220Z`;

/** The night scene behind everything: stars, moon, fog, bats, cobweb and a graveyard. Pure CSS animation. */
export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      {STAR_LAYERS.map((bg, i) => (
        <i key={i} className="stars" style={{ backgroundImage: bg, animationDelay: `${-(i * 4) / PHASES}s` }} />
      ))}
      <div className="moon" />
      <div className="fog f1" /><div className="fog f2" />
      {BATS.map((b, i) => (
        <div key={i} className="bat" style={{ "--t": b.t, "--d": b.d, "--w": b.w, width: b.s } as CSSProperties}>
          <svg viewBox="0 0 32 16"><path d="M14 6l1-3 1 3 1-3 1 3C22 4 28 4 30 8c-3 0-4 2-5 4-1-2-3-2-4 0-1-1-3-1-5 0-1-2-3-2-4 0-1-2-2-4-5-4C4 4 10 4 14 6z" /></svg>
        </div>
      ))}
      <svg className="web" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 0H200M0 0L190 60M0 0L160 120M0 0L110 170M0 0L60 195M0 0V200" />
        <path d="M60 0Q54 52 0 60M110 0Q92 92 0 110M170 0Q130 130 0 170" />
      </svg>
      <svg className="yard" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" fill="#04010a">
        <path d="M0 220V196Q150 176 300 196T600 190T900 198T1200 186V220Z" />
        {STONES.map((s, i) => <path key={i} d={stone(s)} />)}
        <path d="M300 220v-44h6v44zM292 188h22v6h-22zM690 220v-52h6v52zM680 182h26v6h-26z" />
        <path d="M1056 205C1052 150 1070 120 1056 70M1058 130C1090 112 1108 104 1130 72M1058 150C1030 128 1010 124 990 96M1062 100C1050 84 1040 80 1030 60" stroke="#04010a" strokeWidth="9" strokeLinecap="round" fill="none" />
      </svg>
      <Pumpkin className="yard-pk a" size={64} /><Pumpkin className="yard-pk b" size={42} />
    </div>
  );
}
