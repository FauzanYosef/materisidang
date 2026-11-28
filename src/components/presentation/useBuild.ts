"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePresentation, type BuildApi } from "./PresentationContext";

/**
 * Tampil bertahap berurutan (dialog, langkah, alur).
 * Tombol → / Berikutnya menampilkan elemen berikutnya dulu, baru pindah slide.
 */
export function useBuild(total: number, start = 1) {
  const { buildMode, direction, registerBuild } = usePresentation();
  const initial = buildMode && direction === "next" ? Math.min(start, total) : total;
  const [shown, setShown] = useState(initial);
  const shownRef = useRef(shown);
  shownRef.current = shown;

  // Mode bertahap dimatikan di tengah slide: tampilkan semua
  useEffect(() => {
    if (!buildMode) setShown(total);
  }, [buildMode, total]);

  useEffect(() => {
    const api: BuildApi = {
      canAdvance: () => shownRef.current < total,
      advance: () => setShown((s) => Math.min(s + 1, total)),
      canRetreat: () => shownRef.current > start,
      retreat: () => setShown((s) => Math.max(s - 1, start)),
    };
    registerBuild(api);
    return () => registerBuild(null);
  }, [registerBuild, total, start]);

  const showAll = useCallback(() => setShown(total), [total]);
  return { shown, total, isVisible: (i: number) => i < shown, done: shown >= total, showAll };
}

/**
 * Kartu tebak: setiap elemen bisa dibuka dengan klik, atau berurutan dengan tombol →.
 */
export function useRevealSet(total: number) {
  const { buildMode, direction, registerBuild } = usePresentation();
  const startOpen = !buildMode || direction === "prev";
  const [open, setOpen] = useState<boolean[]>(() => Array(total).fill(startOpen));
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    if (!buildMode) setOpen(Array(total).fill(true));
  }, [buildMode, total]);

  useEffect(() => {
    const api: BuildApi = {
      canAdvance: () => openRef.current.some((o) => !o),
      advance: () =>
        setOpen((prev) => {
          const i = prev.findIndex((o) => !o);
          return prev.map((o, k) => (k === i ? true : o));
        }),
      canRetreat: () => openRef.current.some((o) => o) && openRef.current.some((o) => !o),
      retreat: () =>
        setOpen((prev) => {
          const i = prev.lastIndexOf(true);
          return prev.map((o, k) => (k === i ? false : o));
        }),
    };
    registerBuild(api);
    return () => registerBuild(null);
  }, [registerBuild]);

  const toggle = useCallback((i: number) => setOpen((prev) => prev.map((o, k) => (k === i ? !o : o))), []);
  const openAll = useCallback(() => setOpen(Array(total).fill(true)), [total]);
  const closeAll = useCallback(() => setOpen(Array(total).fill(false)), [total]);
  const openCount = open.filter(Boolean).length;
  return { isOpen: (i: number) => open[i], toggle, openAll, closeAll, openCount, total, allOpen: openCount === total };
}
