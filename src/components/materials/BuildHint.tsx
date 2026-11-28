"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, Eye, EyeOff } from "lucide-react";
import { usePresentation } from "@/components/presentation/PresentationContext";

/** Petunjuk kecil saat isi slide masih tampil sebagian */
export function BuildHint({
  shown,
  total,
  onShowAll,
  label = "Tekan → untuk menampilkan berikutnya",
}: {
  shown: number;
  total: number;
  onShowAll: () => void;
  label?: string;
}) {
  const { next } = usePresentation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (shown >= total || !mounted) return null;
  // Mengambang di atas bar navigasi agar tidak mengambil ruang isi slide
  return createPortal(
    <div
      className="animate-fade fixed bottom-[5.25rem] right-3 z-30 flex items-center gap-1 border-2 border-ink bg-paper p-1 shadow-[4px_4px_0_#0a0a08] sm:right-6"
      role="status"
      title={label}
    >
      <span className="px-2 font-display text-sm font-extrabold tabular-nums text-muted">
        {shown}/{total}
      </span>
      <button
        type="button"
        onClick={onShowAll}
        aria-label="Tampilkan semua"
        title="Tampilkan semua"
        className="flex h-9 w-9 items-center justify-center transition hover:bg-ink hover:text-paper"
      >
        <Eye className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        className="inline-flex h-9 items-center gap-1 bg-hmi px-3 font-display text-sm font-bold uppercase tracking-wide text-paper transition hover:bg-hmi-deep"
      >
        Lanjut <ChevronRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>,
    document.body,
  );
}

/** Tombol buka/tutup semua untuk kartu tebak */
export function RevealAllToggle({ allOpen, onOpenAll, onCloseAll }: { allOpen: boolean; onOpenAll: () => void; onCloseAll: () => void }) {
  return (
    <button
      type="button"
      onClick={allOpen ? onCloseAll : onOpenAll}
      className="inline-flex h-10 items-center gap-1.5 border-2 border-ink px-3 font-display text-sm font-bold uppercase tracking-wide transition hover:bg-ink hover:text-paper"
    >
      {allOpen ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
      {allOpen ? "Tutup semua" : "Buka semua"}
    </button>
  );
}
