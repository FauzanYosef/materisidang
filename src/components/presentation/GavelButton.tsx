"use client";

import { useEffect, useRef, useState } from "react";
import { Gavel } from "lucide-react";

let audioCtx: AudioContext | null = null;

/** Bunyi ketukan palu kayu, disintesis dengan Web Audio (tanpa file suara) */
function knock(ctx: AudioContext, at: number) {
  // Dentum rendah
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(190, at);
  osc.frequency.exponentialRampToValueAtTime(70, at + 0.12);
  gain.gain.setValueAtTime(0.9, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.18);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + 0.2);

  // Klik kayu (derau singkat)
  const length = Math.floor(ctx.sampleRate * 0.04);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3);
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1800;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.7;
  noise.connect(filter).connect(noiseGain).connect(ctx.destination);
  noise.start(at);
}

export function playGavel(times: number) {
  if (typeof window === "undefined") return;
  audioCtx ??= new AudioContext();
  void audioCtx.resume();
  const now = audioCtx.currentTime + 0.02;
  for (let i = 0; i < times; i++) knock(audioCtx, now + i * 0.42);
}

/** Ketukan berkali-kali (lebih dari 3, dengan gagang palu): meminta perhatian / peringatan keras */
export const IRREGULAR_PATTERN = [0, 0.16, 0.28, 0.5, 0.62, 0.86, 0.95];
export function playIrregular() {
  if (typeof window === "undefined") return;
  audioCtx ??= new AudioContext();
  void audioCtx.resume();
  const now = audioCtx.currentTime + 0.02;
  IRREGULAR_PATTERN.forEach((t) => knock(audioCtx!, now + t));
}

const options = [
  { times: 1, label: "Serah terima, pengesahan, skorsing & cabut skorsing" },
  { times: 2, label: "Buka/tutup sidang lanjutan, pending & cabut pending" },
  { times: 3, label: "Buka sidang pertama, keputusan final" },
  { times: 0, label: "Berkali-kali (gagang): minta perhatian" },
];

/** Tombol ketuk palu dengan pilihan 1×, 2×, 3× */
export function GavelButton() {
  const [open, setOpen] = useState(false);
  const [striking, setStriking] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const strike = (times: number) => {
    // times 0 = ketukan tidak beraturan
    if (times === 0) playIrregular();
    else playGavel(times);
    setStriking(true);
    window.setTimeout(() => setStriking(false), times === 0 ? 1100 : times * 420);
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Ketuk palu"
        title="Ketuk palu"
        className="flex h-11 w-11 items-center justify-center text-paper transition hover:bg-paper/10"
      >
        <Gavel className={`h-5 w-5 ${striking ? "animate-[gavel-strike_0.42s_ease-in-out_infinite] text-accent" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div role="menu" className="animate-fade absolute right-0 top-12 z-50 w-72 border-2 border-ink bg-paper p-1 shadow-[6px_6px_0_#0a0a08]">
          <p className="px-3 pb-1 pt-2 font-display text-xs font-bold uppercase tracking-widest text-muted">Ketuk palu</p>
          {options.map((o) => (
            <button
              key={o.times}
              type="button"
              role="menuitem"
              onClick={() => strike(o.times)}
              className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-hmi hover:text-paper"
            >
              <span className="w-10 shrink-0 font-display text-2xl font-extrabold">{o.times === 0 ? "~" : `${o.times}×`}</span>
              <span className="text-sm font-semibold">{o.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
