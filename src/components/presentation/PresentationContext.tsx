"use client";

import { createContext, useContext } from "react";

/** API "tampil bertahap" yang didaftarkan slide aktif ke kerangka presentasi */
export interface BuildApi {
  canAdvance: () => boolean;
  advance: () => void;
  canRetreat: () => boolean;
  retreat: () => void;
}

export interface PresentationControls {
  goTo: (index: number) => void;
  goToChapter: (chapterId: string) => void;
  restart: () => void;
  /** Langkah berikutnya: tampilkan elemen berikutnya, atau pindah slide */
  next: () => void;
  /** true bila isi slide ditampilkan bertahap */
  buildMode: boolean;
  /** Arah perpindahan terakhir; slide yang dimasuki dari belakang langsung tampil penuh */
  direction: "next" | "prev";
  registerBuild: (api: BuildApi | null) => void;
}

export const PresentationContext = createContext<PresentationControls | null>(null);

export function usePresentation(): PresentationControls {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error("usePresentation harus dipakai di dalam PresentationContext");
  return ctx;
}
