import { useId } from "react";

/**
 * A glowing jack-o’-lantern. Pure SVG, so it works in server and client components.
 * Built as three stacked layers (body, glow, face) so the candle flicker is a cheap opacity
 * animation on the GPU instead of repainting a blurred SVG filter every frame.
 */
export function Pumpkin({ size = 120, className = "" }: { size?: number; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const face = (
    <>
      <path d="M36 54 L52 54 L44 38Z M68 54 L84 54 L76 38Z M55 64 L65 64 L60 73Z" />
      <path d="M32 78 L41 87 L50 80 L60 89 L70 80 L79 87 L88 78 L82 97 Q60 108 38 97Z" />
    </>
  );
  return (
    <span className={`pumpkin ${className}`} style={{ width: size, height: (size * 116) / 120 }} aria-hidden="true">
      <svg viewBox="0 0 120 116" className="pk-body">
        <defs>
          <radialGradient id={`b${uid}`} cx="50%" cy="38%"><stop offset="0" stopColor="#ff9a2e" /><stop offset="1" stopColor="#c2410c" /></radialGradient>
        </defs>
        <path d="M58 24c0-9 4-16 12-19" stroke="#4d7c0f" strokeWidth="7" strokeLinecap="round" fill="none" />
        <g fill={`url(#b${uid})`} stroke="#7c2d05" strokeWidth="1.5">
          <ellipse cx="30" cy="66" rx="24" ry="38" /><ellipse cx="90" cy="66" rx="24" ry="38" />
          <ellipse cx="45" cy="66" rx="26" ry="42" /><ellipse cx="75" cy="66" rx="26" ry="42" /><ellipse cx="60" cy="66" rx="22" ry="44" />
        </g>
      </svg>
      <svg viewBox="0 0 120 116" className="pk-face">
        <defs>
          <filter id={`g${uid}`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" /></filter>
        </defs>
        <g fill="#ffd45a" filter={`url(#g${uid})`} opacity=".9">{face}</g>
      </svg>
      <svg viewBox="0 0 120 116" className="pk-face"><g fill="#fff4b0">{face}</g></svg>
    </span>
  );
}
