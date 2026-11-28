"use client";

import Link from "next/link";
import { ArrowRight, Gavel, House, RotateCcw } from "lucide-react";
import { chapters } from "@/data/materials";
import type { FlatSlide, SlideContent } from "@/types/presentation";
import { Icon } from "@/components/ui/Icon";
import { HmiLogo } from "@/components/ui/HmiLogo";
import { site } from "@/data/site";
import { usePresentation } from "@/components/presentation/PresentationContext";
import { Kicker, Rise, Shard, SlideFrame, SlideHeader, withHmI } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;

const levelStyle: Record<string, string> = {
  Dasar: "bg-line text-ink",
  Menengah: "bg-hmi text-paper",
  Lanjutan: "bg-ink text-accent",
};

export function OpeningSlide({ slide }: { slide: Of<"opening"> }) {
  const { goTo } = usePresentation();
  return (
    <div className="halftone relative flex min-h-full items-center overflow-hidden bg-hmi text-paper">
      <Shard side="left" className="absolute left-0 top-[18%] hidden h-[40%] w-[12%] md:block" />
      <Shard side="right" className="absolute right-0 top-[38%] hidden h-[36%] w-[12%] md:block" />
      <SlideFrame className="relative items-center justify-center text-center">
        <Rise i={0} className="flex flex-col items-center gap-2">
          <HmiLogo size="xl" />
          <span className="slide-label text-paper">
            <span className="normal-case">{site.organisasi}</span> {site.komisariat} · <span className="text-accent">{site.cabang}</span>
          </span>
        </Rise>
        {slide.kicker && (
          <Rise i={0}>
            <Kicker tilt>{slide.kicker}</Kicker>
          </Rise>
        )}
        <Rise i={1}>
          <h1 className="slide-title-xl">{withHmI(slide.title)}</h1>
        </Rise>
        <Rise i={2}>
          <p className="slide-lead font-display font-bold uppercase tracking-wide text-accent">{slide.subtitle}</p>
        </Rise>
        <Rise i={3}>
          <p className="slide-text text-hmi-soft">{slide.description}</p>
        </Rise>
        <Rise i={4}>
          <button
            type="button"
            onClick={() => goTo(1)}
            className="inline-flex min-h-12 items-center gap-2 bg-paper px-6 font-display text-[clamp(1rem,2.4vh,1.35rem)] font-extrabold uppercase tracking-wider text-ink transition hover:bg-accent"
          >
            Mulai materi <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </Rise>
      </SlideFrame>
    </div>
  );
}

export function AgendaSlide({ slide }: { slide: Of<"agenda"> }) {
  const { goToChapter } = usePresentation();
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead="Pilih BAB untuk langsung menuju materinya." />
      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:grid-rows-2">
        {chapters.map((chapter, i) => (
          <Rise key={chapter.id} i={i + 1} className="flex">
            <button
              type="button"
              onClick={() => goToChapter(chapter.id)}
              className="group flex w-full flex-col gap-2 border-2 border-ink bg-white p-[clamp(0.75rem,2vh,1.25rem)] text-left transition hover:-translate-y-0.5 hover:bg-hmi hover:text-paper"
            >
              <span className="flex items-start justify-between gap-2">
                <span className="font-display text-[clamp(2rem,6vh,3.5rem)] font-extrabold leading-none text-hmi group-hover:text-accent">
                  {chapter.number}
                </span>
                <span className={`px-2 py-0.5 font-display text-xs font-bold uppercase tracking-wider ${levelStyle[chapter.level]}`}>
                  {chapter.level}
                </span>
              </span>
              <span className="font-display text-[clamp(1.05rem,2.7vh,1.5rem)] font-extrabold uppercase leading-tight">
                {withHmI(chapter.title)}
              </span>
            </button>
          </Rise>
        ))}
      </div>
    </SlideFrame>
  );
}

export function ChapterCoverSlide({ slide, chapter }: { slide: Of<"chapterCover">; chapter: FlatSlide["chapter"] }) {
  return (
    <div className="flex min-h-full flex-col lg:h-full lg:flex-row">
      <SlideFrame className="flex-1 justify-center">
        <Rise i={0}>
          <Kicker tilt>
            BAB {chapter?.number} · {chapter?.level}
          </Kicker>
        </Rise>
        <Rise i={1}>
          <h1 className="slide-title-xl text-ink">{withHmI(slide.title)}</h1>
        </Rise>
        <Rise i={2}>
          <p className="slide-lead max-w-3xl text-ink-2">{slide.summary}</p>
        </Rise>
        <Rise i={3} className="flex flex-wrap gap-2">
          {slide.topics.map((topic) => (
            <span key={topic} className="slide-label border-2 border-ink px-3 py-1">
              {withHmI(topic)}
            </span>
          ))}
        </Rise>
      </SlideFrame>
      <div className="halftone relative flex min-h-56 items-center justify-center overflow-hidden bg-hmi lg:w-[36%]">
        <span
          className="anim-number absolute -bottom-[0.12em] right-4 font-display text-[clamp(12rem,48vh,24rem)] font-extrabold leading-none text-hmi-deep"
          aria-hidden="true"
        >
          {chapter?.number}
        </span>
        <span className="anim-pop relative flex h-[clamp(7rem,26vh,13rem)] w-[clamp(7rem,26vh,13rem)] items-center justify-center rounded-full bg-ink shadow-[0_0_0_6px_#006b3c,0_0_0_8px_#f3ede3]">
          <Gavel className="h-1/2 w-1/2 text-accent" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export function ConclusionSlide({ slide }: { slide: Of<"conclusion"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} />
      <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {slide.points.map((point, i) => (
          <Rise key={point.title} i={i + 1} className="flex">
            <div className="flex w-full gap-4 border-t-4 border-hmi bg-white p-[clamp(0.9rem,2.4vh,1.5rem)]">
              <span className="font-display text-[clamp(1.8rem,5vh,3rem)] font-extrabold leading-none text-hmi">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-1.5">
                <span className="slide-card-title flex items-center gap-2">
                  {point.icon && <Icon name={point.icon} className="h-[0.9em] w-[0.9em] shrink-0 text-hmi" />}
                  {point.title}
                </span>
                <span className="slide-text-sm text-ink-2">{point.text}</span>
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </SlideFrame>
  );
}

export function ClosingSlide({ slide }: { slide: Of<"closing"> }) {
  const { restart } = usePresentation();
  return (
    <div className="halftone relative flex min-h-full items-center overflow-hidden bg-hmi text-paper">
      <Shard side="left" className="absolute left-0 top-[20%] hidden h-[34%] w-[11%] md:block" />
      <Shard side="right" className="absolute right-0 top-[44%] hidden h-[32%] w-[11%] md:block" />
      <SlideFrame className="relative items-center justify-center text-center lg:px-[12vw]">
        <Rise i={0} className="flex items-center gap-3">
          <HmiLogo size="md" />
          <Kicker tilt>Penutup</Kicker>
        </Rise>
        <Rise i={1}>
          <h1 className="font-display text-[clamp(2.2rem,min(9vh,6vw),5rem)] font-extrabold uppercase leading-[0.95]">
            {slide.title}
          </h1>
        </Rise>
        <Rise i={2}>
          <blockquote className="slide-lead max-w-4xl bg-ink px-[clamp(1rem,3vw,2rem)] py-[clamp(0.8rem,2.4vh,1.4rem)] text-paper">
            “{slide.quote}”
          </blockquote>
        </Rise>
        <Rise i={3} className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 bg-paper px-6 font-display text-[clamp(1rem,2.4vh,1.3rem)] font-extrabold uppercase tracking-wider text-ink transition hover:bg-accent"
          >
            <House className="h-5 w-5" aria-hidden="true" /> Kembali ke Beranda
          </Link>
          <button
            type="button"
            onClick={restart}
            className="inline-flex min-h-12 items-center gap-2 border-2 border-paper px-6 font-display text-[clamp(1rem,2.4vh,1.3rem)] font-extrabold uppercase tracking-wider text-paper transition hover:bg-paper hover:text-ink"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" /> Ulangi Presentasi
          </button>
        </Rise>
      </SlideFrame>
    </div>
  );
}
