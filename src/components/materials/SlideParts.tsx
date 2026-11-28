import type { CSSProperties, ReactNode } from "react";

/** Elemen yang muncul berurutan saat slide tampil */
export function Rise({
  i = 0,
  className = "",
  children,
}: {
  i?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`anim-rise ${className}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </div>
  );
}

/** Menjaga penulisan "HmI" (huruf m kecil) meski judul memakai huruf kapital semua */
export function withHmI(text: string): ReactNode {
  if (!text.includes("HmI")) return text;
  return text.split("HmI").flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span key={i} className="normal-case">
            HmI
          </span>,
          part,
        ],
  );
}

/** Bingkai isi slide: lebar maksimum, padding, dan jarak vertikal standar */
export function SlideFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`mx-auto flex w-full max-w-[1440px] flex-col gap-[clamp(0.9rem,3.2vh,2rem)] px-[clamp(1.25rem,4.5vw,4rem)] py-[clamp(1.25rem,4.5vh,3rem)] lg:h-full ${className}`}
    >
      {children}
    </div>
  );
}

export function Kicker({ children, tilt = false }: { children: ReactNode; tilt?: boolean }) {
  return <span className={`tape slide-kicker ${tilt ? "tape-tilt" : ""}`}>{children}</span>;
}

export function SlideHeader({
  kicker,
  title,
  lead,
  aside,
}: {
  kicker?: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
}) {
  return (
    <Rise i={0} className="flex flex-wrap items-end justify-between gap-4 lg:flex-nowrap [&>*:last-child:not(:first-child)]:shrink-0">
      <div className="flex min-w-0 max-w-5xl flex-col gap-[clamp(0.5rem,1.6vh,1rem)]">
        {kicker && <Kicker>{withHmI(kicker)}</Kicker>}
        <h2 className="slide-title text-ink">{withHmI(title)}</h2>
        {lead && <p className="slide-text max-w-4xl text-muted">{lead}</p>}
      </div>
      {aside}
    </Rise>
  );
}

/** Garis bergerigi untuk efek kertas sobek */
export function TornEdge({
  className = "",
  fill = "currentColor",
  flip = false,
}: {
  className?: string;
  fill?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      <path
        d="M0 40 L0 18 L40 24 L80 12 L130 22 L170 8 L220 20 L260 14 L310 26 L360 10 L410 22 L450 16 L500 28 L550 12 L600 20 L640 6 L690 22 L740 14 L790 24 L840 10 L890 20 L930 14 L980 26 L1030 12 L1080 22 L1120 8 L1170 20 L1220 14 L1270 24 L1320 10 L1370 20 L1440 14 L1440 40 Z"
        fill={fill}
      />
    </svg>
  );
}

/** Potongan runcing hitam di sisi kiri/kanan (aksen ala poster) */
export function Shard({ side, className = "" }: { side: "left" | "right"; className?: string }) {
  const points =
    side === "left"
      ? "0,0 200,70 60,110 180,160 40,190 150,250 0,300"
      : "200,0 0,60 140,100 20,150 160,190 50,240 200,300";
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <polygon points={points} fill="#0a0a08" />
    </svg>
  );
}
