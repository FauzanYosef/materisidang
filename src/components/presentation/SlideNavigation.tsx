"use client";

import { forwardRef, useEffect, useRef, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, CornerDownLeft } from "lucide-react";

interface Props {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  /** Loncat ke slide (indeks mulai dari 0) */
  onJump: (index: number) => void;
}

export const SlideNavigation = forwardRef<HTMLInputElement, Props>(function SlideNavigation(
  { current, total, onPrev, onNext, onJump },
  inputRef,
) {
  const atStart = current === 0;
  const atEnd = current === total - 1;
  const [draft, setDraft] = useState(String(current + 1));
  const [invalid, setInvalid] = useState(false);
  const currentRef = useRef(current);
  currentRef.current = current;

  // Sinkronkan isi kolom ketika slide berubah lewat tombol/keyboard
  useEffect(() => {
    setDraft(String(current + 1));
    setInvalid(false);
  }, [current]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = Number(draft);
    if (!Number.isInteger(n) || n < 1 || n > total) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onJump(n - 1);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  return (
    <nav
      aria-label="Navigasi slide"
      className="flex h-16 shrink-0 items-center justify-between gap-3 border-t-2 border-ink bg-paper-2 px-3 sm:px-6"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={atStart}
        className="inline-flex h-11 items-center gap-1.5 border-2 border-ink px-3 font-display text-base font-extrabold uppercase tracking-wide text-ink transition hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink sm:px-4"
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
        <span className="hidden sm:inline">Sebelumnya</span>
        <span className="sr-only sm:hidden">Slide sebelumnya</span>
      </button>

      <div className="flex items-center gap-4">
        <form onSubmit={submit} noValidate className="flex items-center gap-2" aria-label="Loncat ke slide">
          <label htmlFor="slide-jump" className="hidden font-display text-sm font-bold uppercase tracking-wide text-muted lg:inline">
            Slide
          </label>
          <input
            ref={inputRef}
            id="slide-jump"
            type="number"
            inputMode="numeric"
            min={1}
            max={total}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setInvalid(false);
            }}
            onFocus={(e) => e.target.select()}
            onBlur={() => {
              // Jeda agar klik tombol "Loncat" diproses sebelum isi kolom dikembalikan
              window.setTimeout(() => {
                setDraft(String(currentRef.current + 1));
                setInvalid(false);
              }, 150);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") (e.target as HTMLInputElement).blur();
            }}
            aria-invalid={invalid}
            aria-describedby="slide-jump-hint"
            title="Ketik nomor slide lalu tekan Enter (pintasan: G)"
            className={`h-10 w-16 border-2 bg-white text-center font-display text-xl font-extrabold tabular-nums text-ink outline-none transition [appearance:textfield] focus:border-hmi focus:ring-2 focus:ring-hmi/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
              invalid ? "border-[#b42318]" : "border-ink"
            }`}
          />
          <span className="font-display text-xl font-extrabold tabular-nums" aria-live="polite">
            / {total}
          </span>
          <button
            type="submit"
            className="hidden h-10 items-center gap-1 bg-ink px-2.5 font-display text-sm font-bold uppercase tracking-wide text-paper transition hover:bg-hmi sm:inline-flex"
          >
            Loncat <CornerDownLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
        <span id="slide-jump-hint" className={`hidden text-sm md:inline ${invalid ? "font-semibold text-[#b42318]" : "text-muted"}`}>
          {invalid ? `Masukkan angka 1–${total}` : "← → berpindah · G loncat"}
        </span>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={atEnd}
        className="inline-flex h-11 items-center gap-1.5 bg-hmi px-3 font-display text-base font-extrabold uppercase tracking-wide text-paper transition hover:bg-hmi-deep disabled:cursor-not-allowed disabled:opacity-35 sm:px-5"
      >
        <span className="hidden sm:inline">Berikutnya</span>
        <span className="sr-only sm:hidden">Slide berikutnya</span>
        <ChevronRight className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </nav>
  );
});
