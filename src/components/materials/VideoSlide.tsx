"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, CircleX, ExternalLink, MessagesSquare, Play, X } from "lucide-react";
import type { SlideContent, VideoRef } from "@/types/presentation";
import { Rise, SlideFrame, SlideHeader } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;

const toneStyle = {
  good: { label: "Contoh baik", Icon: CircleCheck, badge: "bg-hmi text-paper", panel: "bg-hmi text-paper", accent: "text-accent" },
  bad: { label: "Contoh tidak baik", Icon: CircleX, badge: "bg-[#7a271a] text-paper", panel: "bg-[#5c1d13] text-paper", accent: "text-accent" },
  case: { label: "Studi kasus", Icon: MessagesSquare, badge: "bg-ink text-accent", panel: "bg-ink text-paper", accent: "text-accent" },
} as const;

const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** Slide berisi kartu video YouTube + catatan pengamatan */
export function VideoSlide({ slide }: { slide: Of<"videos"> }) {
  const [playing, setPlaying] = useState<VideoRef | null>(null);
  const tone = toneStyle[slide.tone];
  // Dua video: satu kolom (kartu lebih besar). Tiga atau lebih: dua kolom.
  const cols = slide.videos.length <= 2 ? "" : "md:grid-cols-2";

  return (
    <SlideFrame>
      <SlideHeader
        kicker={slide.kicker}
        title={slide.title}
        lead={slide.lead}
        aside={
          <span className={`slide-label inline-flex items-center gap-2 px-3 py-1.5 ${tone.badge}`}>
            <tone.Icon className="h-5 w-5" aria-hidden="true" /> {tone.label}
          </span>
        }
      />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(0.9rem,2.6vh,1.5rem)] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className={`grid grid-cols-1 content-start gap-3 ${cols}`}>
          {slide.videos.map((video, i) => (
            <Rise key={video.id} i={i + 1} className="flex">
              <article className="flex w-full flex-col border-2 border-ink bg-white sm:flex-row">
                <button
                  type="button"
                  onClick={() => setPlaying(video)}
                  className="group relative block aspect-video w-full shrink-0 self-start overflow-hidden bg-ink sm:w-[44%]"
                  aria-label={`Putar video: ${video.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- thumbnail YouTube eksternal */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${slide.tone === "bad" ? "grayscale" : ""}`}
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/25 transition group-hover:bg-ink/10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink shadow-[0_0_0_4px_#0a0a08]">
                      <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <div className="flex min-w-0 flex-1 flex-col gap-1 p-[clamp(0.5rem,1.4vh,0.8rem)]">
                  <span className="slide-text-sm line-clamp-2 font-semibold leading-snug">{video.title}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">{video.channel}</span>
                  <span className="slide-text-sm mt-auto line-clamp-3 border-l-4 border-hmi pl-2 text-ink-2">
                    <span className="font-semibold">Amati: </span>
                    {video.watchFor}
                  </span>
                </div>
              </article>
            </Rise>
          ))}
        </div>

        <Rise i={slide.videos.length + 1} className="flex">
          <div className={`halftone flex w-full flex-col gap-3 p-[clamp(1rem,3vh,1.75rem)] ${tone.panel}`}>
            <span className={`slide-label ${tone.accent}`}>{slide.pointsTitle}</span>
            <ol className="flex flex-1 flex-col justify-center gap-[clamp(0.5rem,1.6vh,0.9rem)]">
              {slide.points.map((point, i) => (
                <li key={point} className="slide-text flex gap-3">
                  <span className="font-display text-[1.2em] font-extrabold leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs opacity-80">Video milik kanal masing-masing, diputar langsung dari YouTube (butuh internet).</p>
          </div>
        </Rise>
      </div>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </SlideFrame>
  );
}

function VideoModal({ video, onClose }: { video: VideoRef; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Tandai agar navigasi slide (panah) tidak aktif selama video diputar
    document.body.dataset.modal = "open";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.body.dataset.modal;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={video.title}>
      <button type="button" tabIndex={-1} aria-label="Tutup video" onClick={onClose} className="animate-fade absolute inset-0 bg-ink/85" />
      <div className="animate-fade relative flex w-full max-w-5xl flex-col gap-3">
        <div className="flex items-start justify-between gap-4 text-paper">
          <div className="min-w-0">
            <p className="truncate font-display text-xl font-extrabold uppercase">{video.title}</p>
            <p className="text-sm text-[#b9b2a6]">{video.channel}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <a
              href={watchUrl(video.id)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 border-2 border-paper px-3 font-display text-sm font-bold uppercase tracking-wide transition hover:bg-paper hover:text-ink"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Buka di YouTube
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup video (Esc)"
              className="flex h-11 w-11 items-center justify-center bg-paper text-ink transition hover:bg-accent"
            >
              <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="aspect-video w-full border-2 border-paper bg-ink">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
