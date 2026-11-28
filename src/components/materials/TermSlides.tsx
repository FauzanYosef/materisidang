"use client";

import { ArrowRight, Gavel, Hand, MousePointerClick } from "lucide-react";
import type { DialogRole, SlideContent } from "@/types/presentation";
import { slides } from "@/data/materials";
import { Icon } from "@/components/ui/Icon";
import { usePresentation } from "@/components/presentation/PresentationContext";
import { useBuild, useRevealSet } from "@/components/presentation/useBuild";
import { playGavel } from "@/components/presentation/GavelButton";
import { BuildHint, RevealAllToggle } from "./BuildHint";
import { Kicker, Rise, SlideFrame, SlideHeader, withHmI } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;

/** Kartu istilah: nama istilah tampil dulu, definisi dibuka dengan klik atau tombol → */
export function TermsSlide({ slide }: { slide: Of<"terms"> }) {
  const reveal = useRevealSet(slide.terms.length);
  return (
    <SlideFrame>
      <SlideHeader
        kicker={slide.counter ? `${slide.kicker} · ${slide.counter}` : slide.kicker}
        title={slide.title}
        aside={<RevealAllToggle allOpen={reveal.allOpen} onOpenAll={reveal.openAll} onCloseAll={reveal.closeAll} />}
      />
      <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {slide.terms.map((term, i) => {
          const open = reveal.isOpen(i);
          return (
            <Rise key={term.term} i={i + 1} className="flex">
              <button
                type="button"
                onClick={() => reveal.toggle(i)}
                aria-expanded={open}
                className={`flex w-full flex-col gap-2 border-2 border-ink p-[clamp(0.9rem,2.4vh,1.5rem)] text-left transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0a0a08] ${
                  open ? "bg-white" : "halftone bg-hmi text-paper"
                }`}
              >
                <span className="flex items-center justify-between gap-3">
                  <span
                    className={`font-display text-[clamp(1.6rem,min(5vh,3.2vw),2.6rem)] font-extrabold uppercase leading-none ${open ? "text-hmi" : "text-paper"}`}
                  >
                    {term.term}
                  </span>
                  <span className="flex h-[clamp(2.2rem,5.4vh,2.9rem)] w-[clamp(2.2rem,5.4vh,2.9rem)] shrink-0 items-center justify-center rounded-full bg-ink text-accent">
                    <Icon name={term.icon} className="h-1/2 w-1/2" />
                  </span>
                </span>
                {open ? (
                  <span key="def" className="slide-text animate-fade text-ink-2">
                    {term.definition}
                  </span>
                ) : (
                  <span className="slide-text-sm mt-auto inline-flex items-center gap-2 text-hmi-soft">
                    <MousePointerClick className="h-4 w-4" aria-hidden="true" /> Apa artinya? Klik untuk membuka.
                  </span>
                )}
              </button>
            </Rise>
          );
        })}
      </div>
    </SlideFrame>
  );
}

/** Ringkasan jenis interupsi; klik kartu untuk membuka slide jenis interupsi itu */
export function InterruptionOverviewSlide({ slide }: { slide: Of<"interruptionOverview"> }) {
  const { goTo } = usePresentation();
  const indexOf = (code: string) =>
    slides.findIndex((s) => s.content.type === "interruption" && s.content.code === code);
  // Banyak kartu (lebih dari 5): tampilan ringkas, kode di kiri
  const compact = slide.items.length > 5;

  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead="Klik salah satu kartu untuk membahasnya." />
      <div className={`grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 ${compact ? "lg:grid-cols-4 lg:grid-rows-2" : "lg:grid-cols-5"}`}>
        {slide.items.map((item, i) => {
          const target = indexOf(item.code);
          return (
            <Rise key={item.code} i={i + 1} className="flex">
              <button
                type="button"
                disabled={target < 0}
                onClick={() => goTo(target)}
                className={`group flex w-full border-2 border-ink bg-white text-left transition hover:-translate-y-1 hover:bg-hmi hover:text-paper hover:shadow-[6px_6px_0_#0a0a08] ${
                  compact ? "flex-col gap-1 p-[clamp(0.6rem,1.6vh,1rem)]" : "flex-col gap-2 p-[clamp(0.9rem,2.4vh,1.4rem)]"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-display font-extrabold leading-none text-hmi group-hover:text-accent ${
                      compact ? "text-[clamp(1.7rem,5vh,2.8rem)]" : "text-[clamp(2.4rem,8vh,4.5rem)]"
                    }`}
                  >
                    {item.code}
                  </span>
                  {compact && <ArrowRight className="h-4 w-4 shrink-0 text-hmi transition group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />}
                </span>
                <span className="slide-label">{item.name}</span>
                <span className="slide-text-sm leading-snug text-ink-2 group-hover:text-hmi-soft">{item.text}</span>
                {!compact && (
                  <span className="mt-auto inline-flex items-center gap-1 font-display text-sm font-bold uppercase tracking-wide text-hmi group-hover:text-accent">
                    Bahas <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                )}
              </button>
            </Rise>
          );
        })}
      </div>
      <Rise i={slide.items.length + 1}>
        <p className={`flex items-center gap-3 border-2 border-ink bg-accent px-4 font-semibold ${compact ? "slide-text-sm py-2" : "slide-text py-3"}`}>
          <Hand className="h-5 w-5 shrink-0" aria-hidden="true" />
          {slide.rule}
        </p>
      </Rise>
    </SlideFrame>
  );
}

/** Satu jenis interupsi: teori (kiri) dan contoh praktik (kanan) */
export function InterruptionSlide({ slide }: { slide: Of<"interruption"> }) {
  const rows = [
    { label: "Pengertian", text: slide.definition },
    { label: "Fungsi", text: slide.purpose },
    { label: "Kapan digunakan", text: slide.when },
  ];
  // Teori tampil bertahap, lalu contoh kalimat sebagai puncak
  const build = useBuild(rows.length + 1, 1);
  return (
    <SlideFrame>
      <SlideHeader
        kicker={slide.kicker}
        title={`${slide.name} (${slide.code})`}
        aside={
          <span className="hidden font-display text-[clamp(3rem,12vh,7rem)] font-extrabold leading-none text-hmi/15 lg:block" aria-hidden="true">
            {slide.code}
          </span>
        }
      />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,1.75rem)] lg:grid-cols-[1.25fr_1fr]">
        <Rise i={1} className="flex flex-col border-y-2 border-ink">
          {rows.map((row, i) => (
            <div
              key={row.label}
              data-shown={build.isVisible(i)}
              className="build-item grid flex-1 grid-cols-1 items-start gap-1 border-b border-line py-[clamp(0.6rem,2vh,1.1rem)] last:border-b-0 md:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] md:gap-4"
            >
              <span className="slide-label text-hmi">{row.label}</span>
              <span className="slide-text">{row.text}</span>
            </div>
          ))}
        </Rise>
        <Rise i={2} className="flex">
          <div
            data-shown={build.isVisible(rows.length)}
            className="build-item halftone-green flex w-full flex-col gap-4 bg-ink p-[clamp(1.1rem,3.4vh,2rem)] text-paper"
          >
            <span className="tape tape-tilt slide-kicker bg-accent! text-ink!">Contoh di forum</span>
            <p className="font-display text-[clamp(1.3rem,min(3.9vh,2.5vw),2.1rem)] font-bold leading-snug">“{slide.example}”</p>
            <p className="slide-text-sm mt-auto border-t border-[#3a3833] pt-3 text-[#c9c2b6]">{slide.tip}</p>
          </div>
        </Rise>
      </div>
      <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} />
    </SlideFrame>
  );
}

const roleStyle: Record<DialogRole, { label: string; bubble: string; align: string }> = {
  chair: { label: "text-hmi", bubble: "bg-hmi-soft border-l-4 border-hmi", align: "self-start" },
  secretary: { label: "text-muted", bubble: "bg-paper-2 border-l-4 border-[#8a8377]", align: "self-start" },
  participant: { label: "text-ink", bubble: "bg-white border-2 border-ink", align: "self-end items-end" },
  narrator: { label: "text-muted", bubble: "", align: "self-center items-center" },
};

/** Ambil jumlah ketukan dari teks seperti "Palu diketuk 3×" */
const gavelCount = (text: string) => Number(text.match(/(\d)\s*×/)?.[1] ?? 1);

/** Simulasi: konteks skenario (kiri) dan dialog yang muncul baris demi baris (kanan) */
export function DialogSlide({ slide }: { slide: Of<"dialog"> }) {
  const build = useBuild(slide.lines.length, 1);
  const hasNarrator = slide.lines.some((line) => line.role === "narrator");

  return (
    <SlideFrame>
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,1.75rem)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
        <div className="flex flex-col gap-[clamp(0.6rem,2vh,1rem)]">
          <Rise i={0} className="flex flex-col gap-[clamp(0.5rem,1.6vh,1rem)]">
            {slide.kicker && <Kicker>{slide.kicker}</Kicker>}
            <h2 className="slide-title">{withHmI(slide.title)}</h2>
            <p className="slide-text text-muted">{slide.scenario}</p>
          </Rise>
          <Rise i={1}>
            <dl className="border-y-2 border-ink">
              {slide.context.map((item) => (
                <div key={item.label} className="flex justify-between gap-3 border-b border-line py-2 last:border-b-0">
                  <dt className="slide-label text-muted">{item.label}</dt>
                  <dd className="slide-text-sm text-right font-semibold">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Rise>
          {slide.gavel && !hasNarrator && (
            <Rise i={2} className="mt-auto hidden lg:block">
              <button
                type="button"
                onClick={() => playGavel(gavelCount(slide.gavel ?? ""))}
                title="Bunyikan ketukan palu"
                className="slide-label inline-flex items-center gap-2 bg-ink px-4 py-2 text-paper transition hover:bg-hmi"
              >
                <Gavel className="h-5 w-5 text-accent" aria-hidden="true" /> {slide.gavel}
              </button>
            </Rise>
          )}
        </div>

        <div className="flex flex-col gap-[clamp(0.5rem,1.8vh,0.9rem)] border-2 border-ink bg-white p-[clamp(0.9rem,2.6vh,1.5rem)]">
          {slide.lines.map((line, i) => {
            const style = roleStyle[line.role];
            const shown = build.isVisible(i);
            if (line.role === "narrator") {
              return (
                <div key={i} data-shown={shown} className="build-item self-center">
                  <button
                    type="button"
                    onClick={() => playGavel(gavelCount(line.text))}
                    title="Bunyikan ketukan palu"
                    className="slide-label inline-flex items-center gap-2 bg-ink px-3 py-1 text-paper transition hover:bg-hmi"
                  >
                    <Gavel className="h-4 w-4 text-accent" aria-hidden="true" />
                    {line.text.replace(/[()]/g, "")}
                  </button>
                </div>
              );
            }
            return (
              <div key={i} data-shown={shown} className={`build-item flex max-w-[88%] flex-col gap-1 ${style.align}`}>
                <span className={`slide-label ${style.label}`}>{line.speaker}</span>
                <p className={`slide-text px-4 py-2.5 ${style.bubble}`}>
                  {line.highlight && <mark className="mr-1 bg-accent px-1 font-bold text-ink">{line.highlight}</mark>}
                  {line.text}
                </p>
              </div>
            );
          })}
          <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} label="Tekan → untuk dialog berikutnya" />
        </div>
      </div>
    </SlideFrame>
  );
}
