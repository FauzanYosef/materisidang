"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Timer, X } from "lucide-react";

const presets = [
  { seconds: 60, label: "1 menit", note: "Interupsi / tanggapan" },
  { seconds: 120, label: "2 menit", note: "Termin bicara" },
  { seconds: 180, label: "3 menit", note: "Pandangan umum" },
  { seconds: 300, label: "5 menit", note: "Diskusi kelompok" },
  { seconds: 900, label: "15 menit", note: "Skorsing / lobi" },
];

function beep() {
  try {
    const ctx = new AudioContext();
    [0, 0.35, 0.7].forEach((t) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, ctx.currentTime + t);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.25);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + t);
      osc.stop(ctx.currentTime + t + 0.3);
    });
  } catch {
    // Audio tidak tersedia; abaikan
  }
}

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Timer bicara untuk simulasi termin, interupsi, atau skorsing */
export function SpeakingTimer() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [duration, setDuration] = useState<number | null>(null);
  const [left, setLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          beep();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  const start = (seconds: number) => {
    setDuration(seconds);
    setLeft(seconds);
    setRunning(true);
    setMenuOpen(false);
  };

  const active = duration !== null;
  const ratio = active && duration ? left / duration : 1;
  const tone = left === 0 && active ? "bg-[#b42318] text-paper animate-pulse" : ratio <= 0.25 ? "bg-accent text-ink" : "bg-hmi text-paper";

  return (
    <div ref={wrapRef} className="relative flex items-center">
      {active ? (
        <div className={`flex h-11 items-center gap-1 pl-3 pr-1 ${tone}`} role="timer" aria-live="off">
          <span className="min-w-[3.2rem] font-display text-xl font-extrabold tabular-nums">{left === 0 ? "Habis" : fmt(left)}</span>
          {left > 0 && (
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? "Jeda timer" : "Lanjutkan timer"}
              className="flex h-9 w-9 items-center justify-center hover:bg-ink/15"
            >
              {running ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => duration && start(duration)}
            aria-label="Ulangi timer"
            className="flex h-9 w-9 items-center justify-center hover:bg-ink/15"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setDuration(null);
              setRunning(false);
            }}
            aria-label="Tutup timer"
            className="flex h-9 w-9 items-center justify-center hover:bg-ink/15"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label="Timer bicara"
          title="Timer bicara"
          className="flex h-11 w-11 items-center justify-center text-paper transition hover:bg-paper/10"
        >
          <Timer className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      {menuOpen && (
        <div role="menu" className="animate-fade absolute right-0 top-12 z-50 w-60 border-2 border-ink bg-paper p-1 shadow-[6px_6px_0_#0a0a08]">
          <p className="px-3 pb-1 pt-2 font-display text-xs font-bold uppercase tracking-widest text-muted">Timer bicara</p>
          {presets.map((p) => (
            <button
              key={p.seconds}
              type="button"
              role="menuitem"
              onClick={() => start(p.seconds)}
              className="flex w-full items-baseline justify-between gap-3 px-3 py-2 text-left transition hover:bg-hmi hover:text-paper"
            >
              <span className="font-display text-lg font-extrabold">{p.label}</span>
              <span className="text-xs font-semibold opacity-80">{p.note}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
