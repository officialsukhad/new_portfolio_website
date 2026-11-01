import type { ReactNode } from "react";

export function Section({ id, title, icon, children }: { id?: string; title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mt-20 scroll-mt-20">
      <h2 className="sec">{icon}{title}</h2>
      <div className="drip" aria-hidden="true" />
      {children}
    </section>
  );
}

export function Card({ title, tag, icon, children }: { title: string; tag?: string; icon?: ReactNode; children?: ReactNode }) {
  return (
    <article className="card">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h3 className="flex items-center gap-2.5 font-gothic text-[26px] leading-tight text-accent">{icon}{title}</h3>
        {tag && <span className="font-type text-xs uppercase tracking-widest text-muted">{tag}</span>}
      </div>
      {children}
    </article>
  );
}

export const Blurb = ({ children }: { children: ReactNode }) => <p className="mt-2 text-[18px] leading-snug text-ink/90">{children}</p>;

export const Points = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-1.5 text-[17px] leading-snug text-ink/85">
    {items.map((t) => <li key={t} className="flex gap-2.5"><span className="mt-[3px] text-accent" aria-hidden="true">✦</span><span>{t}</span></li>)}
  </ul>
);

export const Stack = ({ children }: { children: ReactNode }) => <p className="mt-3 font-type text-[13px] leading-relaxed text-green">{children}</p>;

/** A small potion bottle with a bubbling liquid, used for skill groups. */
export function Potion({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 52" width="34" height="44" aria-hidden="true" className="potion" style={{ color }}>
      <path d="M15 2h10v4h-2v10l11 24c2 5-1 10-7 10H13c-6 0-9-5-7-10L17 16V6h-2z" fill="rgba(255,255,255,.07)" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 37Q20 31 31 37l3 5c1 4-2 8-6 8H12c-4 0-7-4-6-8z" fill="currentColor" opacity=".85" />
      <circle className="bub b1" cx="16" cy="40" r="2" fill="#fff" opacity=".7" /><circle className="bub b2" cx="24" cy="42" r="1.5" fill="#fff" opacity=".7" />
    </svg>
  );
}
