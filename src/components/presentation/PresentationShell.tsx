"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { House, Layers, List } from "lucide-react";
import { chapterStartIndex, slides, totalSlides } from "@/data/materials";
import { site } from "@/data/site";
import { HmiLogo } from "@/components/ui/HmiLogo";
import { withHmI } from "@/components/materials/SlideParts";
import { FullscreenButton, toggleFullscreen } from "./FullscreenButton";
import { PresentationContext, type BuildApi, type PresentationControls } from "./PresentationContext";
import { GavelButton } from "./GavelButton";
import { SpeakingTimer } from "./SpeakingTimer";
import { SlideContainer } from "./SlideContainer";
import { SlideNavigation } from "./SlideNavigation";
import { SlideProgress } from "./SlideProgress";
import { TableOfContents } from "./TableOfContents";

const clamp = (n: number) => Math.min(Math.max(n, 0), totalSlides - 1);

function initialIndex(params: URLSearchParams | null): number {
  if (!params) return 0;
  const bab = params.get("bab");
  if (bab && bab in chapterStartIndex) return chapterStartIndex[bab];
  const slide = Number(params.get("slide"));
  if (Number.isInteger(slide) && slide >= 1) return clamp(slide - 1);
  return 0;
}

export function PresentationShell() {
  const params = useSearchParams();
  const [index, setIndex] = useState(() => initialIndex(params));
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [tocOpen, setTocOpen] = useState(false);
  const [buildMode, setBuildMode] = useState(true);
  const jumpInputRef = useRef<HTMLInputElement>(null);
  const buildRef = useRef<BuildApi | null>(null);

  const current = slides[index];

  // Ingat pilihan mode bertahap di browser ini
  useEffect(() => {
    try {
      if (localStorage.getItem("buildMode") === "off") setBuildMode(false);
    } catch {
      // penyimpanan tidak tersedia
    }
  }, []);
  const toggleBuildMode = useCallback(
    () =>
      setBuildMode((on) => {
        try {
          localStorage.setItem("buildMode", on ? "off" : "on");
        } catch {
          // abaikan
        }
        return !on;
      }),
    [],
  );

  const goTo = useCallback(
    (target: number) => {
      const next = clamp(target);
      setDirection(next >= index ? "next" : "prev");
      setIndex(next);
      setTocOpen(false);
    },
    [index],
  );

  /** → : tampilkan elemen berikutnya di slide ini dulu, baru pindah slide */
  const next = useCallback(() => {
    const build = buildRef.current;
    if (build?.canAdvance()) build.advance();
    else goTo(index + 1);
  }, [goTo, index]);

  /** ← : sembunyikan elemen terakhir dulu, baru pindah ke slide sebelumnya */
  const prev = useCallback(() => {
    const build = buildRef.current;
    if (build?.canRetreat()) build.retreat();
    else goTo(index - 1);
  }, [goTo, index]);

  const registerBuild = useCallback((api: BuildApi | null) => {
    buildRef.current = api;
  }, []);

  const controls: PresentationControls = useMemo(
    () => ({
      goTo,
      goToChapter: (id: string) => goTo(chapterStartIndex[id] ?? 0),
      restart: () => goTo(0),
      next,
      buildMode,
      direction,
      registerBuild,
    }),
    [goTo, next, buildMode, direction, registerBuild],
  );

  // Simpan posisi slide di URL agar bisa dibagikan / dimuat ulang
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("bab");
    url.searchParams.set("slide", String(index + 1));
    window.history.replaceState(null, "", url);
  }, [index]);

  // Navigasi keyboard: panah, PageUp/PageDown (clicker presentasi), Home/End, F, Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      // Video sedang diputar: biarkan modal video yang menangani tombol
      if (document.body.dataset.modal === "open") return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      // Spasi pada tombol/tautan yang sedang fokus tetap menekan tombol itu
      if (e.key === " " && target?.closest("button, a")) return;

      if (e.key === "Escape" && tocOpen) {
        setTocOpen(false);
        return;
      }
      if (tocOpen) return;

      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case "b":
        case "B":
          toggleBuildMode();
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(totalSlides - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "g":
        case "G":
          // Fokus ke kolom nomor slide untuk loncat halaman
          e.preventDefault();
          jumpInputRef.current?.focus();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, next, prev, tocOpen, toggleBuildMode]);

  const chapter = current.chapter;

  return (
    <PresentationContext.Provider value={controls}>
      <div className="flex h-dvh flex-col overflow-hidden bg-paper">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 bg-ink px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <HmiLogo size="sm" />
            {chapter ? (
              <>
                <span className="shrink-0 bg-accent px-2 py-0.5 font-display text-sm font-extrabold tracking-wider text-ink">
                  BAB {chapter.number}
                </span>
                <span className="truncate font-display text-lg font-bold uppercase tracking-wide text-paper">{withHmI(chapter.title)}</span>
              </>
            ) : (
              <span className="truncate font-display text-lg font-bold uppercase tracking-wide text-paper">
                Materi Persidangan <span className="normal-case">HmI</span> <span className="hidden text-[#b9b2a6] md:inline">· {site.komisariat}</span>
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <SpeakingTimer />
            <GavelButton />
            <button
              type="button"
              onClick={toggleBuildMode}
              aria-pressed={buildMode}
              title={`Tampil bertahap: ${buildMode ? "aktif" : "mati"} (B)`}
              className={`hidden h-11 items-center gap-2 px-3 font-display text-sm font-bold uppercase tracking-wide transition md:inline-flex ${
                buildMode ? "bg-paper/15 text-accent" : "text-paper/70 hover:bg-paper/10"
              }`}
            >
              <Layers className="h-5 w-5" aria-hidden="true" />
              <span className="hidden lg:inline">Bertahap</span>
            </button>
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              className="inline-flex h-11 items-center gap-2 px-3 font-display text-base font-bold uppercase tracking-wide text-paper transition hover:bg-paper/10"
              aria-haspopup="dialog"
            >
              <List className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Daftar Isi</span>
              <span className="sr-only sm:hidden">Daftar isi</span>
            </button>
            <FullscreenButton />
            <Link
              href="/"
              aria-label="Kembali ke beranda"
              title="Kembali ke beranda"
              className="flex h-11 w-11 items-center justify-center text-paper transition hover:bg-paper/10"
            >
              <House className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </header>

        <SlideProgress current={index} total={totalSlides} />
        <SlideContainer slide={current} direction={direction} />
        <SlideNavigation
          ref={jumpInputRef}
          current={index}
          total={totalSlides}
          onPrev={prev}
          onNext={next}
          onJump={goTo}
        />

        <TableOfContents
          open={tocOpen}
          currentChapterId={chapter?.id}
          currentIndex={index}
          onClose={() => setTocOpen(false)}
          onSelectChapter={controls.goToChapter}
          onSelectIndex={goTo}
        />
      </div>
    </PresentationContext.Provider>
  );
}
