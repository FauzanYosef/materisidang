"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { chapters, chapterStartIndex, conclusionIndex, videoIndex } from "@/data/materials";
import { withHmI } from "@/components/materials/SlideParts";

export function TableOfContents({
  open,
  currentChapterId,
  currentIndex,
  onClose,
  onSelectChapter,
  onSelectIndex,
}: {
  open: boolean;
  currentChapterId?: string;
  currentIndex: number;
  onClose: () => void;
  onSelectChapter: (id: string) => void;
  onSelectIndex: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const chapterSlideCount = (id: string) => chapters.find((c) => c.id === id)?.slides.length ?? 0;
  const onClosingPart = currentIndex >= conclusionIndex;
  const firstChapter = chapterStartIndex["bab-01"];

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="toc-title">
      <button
        type="button"
        aria-label="Tutup daftar isi"
        tabIndex={-1}
        onClick={onClose}
        className="animate-fade absolute inset-0 bg-ink/60"
      />
      <aside className="animate-drawer absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l-[3px] border-ink bg-paper">
        <div className="flex items-center justify-between gap-4 bg-ink px-6 py-5">
          <div>
            <h2 id="toc-title" className="font-display text-3xl font-extrabold uppercase leading-none text-paper">
              Daftar Isi
            </h2>
            <p className="mt-1 text-sm text-[#b9b2a6]">Pilih BAB untuk langsung menuju slide</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar isi"
            className="flex h-11 w-11 items-center justify-center border-2 border-paper text-paper transition hover:bg-paper hover:text-ink"
          >
            <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto" aria-label="Daftar BAB">
          <ul>
            <li>
              <TocItem number="—" title="Pembukaan" meta={`${videoIndex} slide`} active={currentIndex < videoIndex} onClick={() => onSelectIndex(0)} />
            </li>
            <li>
              <TocItem
                number="▶"
                title="Contoh Nyata (Video)"
                meta={`${firstChapter - videoIndex} slide`}
                active={currentIndex >= videoIndex && currentIndex < firstChapter}
                onClick={() => onSelectIndex(videoIndex)}
              />
            </li>
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <TocItem
                  number={chapter.number}
                  title={withHmI(chapter.title)}
                  meta={chapter.id === currentChapterId ? "Sedang dibuka" : `${chapterSlideCount(chapter.id)} slide`}
                  active={chapter.id === currentChapterId}
                  onClick={() => onSelectChapter(chapter.id)}
                />
              </li>
            ))}
            <li>
              <TocItem number="—" title="Kesimpulan dan Penutup" meta="2 slide" active={onClosingPart} onClick={() => onSelectIndex(conclusionIndex)} />
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
}

function TocItem({
  number,
  title,
  meta,
  active,
  onClick,
}: {
  number: string;
  title: ReactNode;
  meta: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "true" : undefined}
      className={`flex min-h-[3.25rem] w-full items-center gap-4 border-b border-line px-6 text-left transition ${
        active ? "bg-hmi text-paper" : "text-ink hover:bg-paper-2"
      }`}
    >
      <span className={`w-9 font-display text-2xl font-extrabold ${active ? "text-accent" : "text-hmi"}`}>{number}</span>
      <span className="flex-1 font-display text-lg font-bold uppercase leading-tight">{title}</span>
      <span className={`text-xs font-semibold ${active ? "text-hmi-soft" : "text-muted"}`}>{meta}</span>
    </button>
  );
}
