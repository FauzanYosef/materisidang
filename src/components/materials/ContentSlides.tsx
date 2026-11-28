"use client";

import { ArrowRight, Check, CircleHelp, X } from "lucide-react";
import type { SlideContent } from "@/types/presentation";
import { Icon } from "@/components/ui/Icon";
import { useBuild, useRevealSet } from "@/components/presentation/useBuild";
import { BuildHint, RevealAllToggle } from "./BuildHint";
import { Rise, SlideFrame, SlideHeader } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;

export function StatementSlide({ slide }: { slide: Of<"statement"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,2rem)] lg:grid-cols-[1.4fr_1fr]">
        <Rise i={1} className="flex">
          <div className="halftone flex w-full flex-col justify-center gap-4 bg-hmi p-[clamp(1.25rem,4vh,2.75rem)] text-paper">
            {slide.icon && <Icon name={slide.icon} className="h-[clamp(2.5rem,7vh,4rem)] w-[clamp(2.5rem,7vh,4rem)] text-accent" strokeWidth={1.6} />}
            <p className="font-display text-[clamp(1.5rem,min(4.6vh,3.2vw),2.6rem)] font-bold leading-tight">{slide.statement}</p>
          </div>
        </Rise>
        <div className="flex flex-col gap-3">
          {slide.points?.map((point, i) => (
            <Rise key={point} i={i + 2}>
              <div className="flex items-center gap-3 border-b-2 border-ink py-[clamp(0.5rem,1.6vh,0.9rem)]">
                <span className="font-display text-[clamp(1.4rem,4vh,2.2rem)] font-extrabold leading-none text-hmi">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="slide-label">{point}</span>
              </div>
            </Rise>
          ))}
          {slide.note && (
            <Rise i={(slide.points?.length ?? 0) + 2} className="mt-auto">
              <p className="slide-text border-2 border-ink bg-accent px-4 py-3 font-semibold">{slide.note}</p>
            </Rise>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}

export function PointsSlide({ slide }: { slide: Of<"points"> }) {
  const cols = slide.columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className={`grid flex-1 auto-rows-fr grid-cols-1 gap-3 ${cols}`}>
        {slide.points.map((point, i) => (
          <Rise key={point.title} i={i + 1} className="flex">
            <div className="flex w-full flex-col gap-2 border-2 border-ink bg-white p-[clamp(0.9rem,2.4vh,1.5rem)]">
              <div className="flex items-center justify-between gap-3">
                <span className="slide-card-title text-hmi">{point.title}</span>
                {point.icon && (
                  <span className="flex h-[clamp(2.2rem,5.4vh,2.9rem)] w-[clamp(2.2rem,5.4vh,2.9rem)] shrink-0 items-center justify-center rounded-full bg-ink text-accent">
                    <Icon name={point.icon} className="h-1/2 w-1/2" />
                  </span>
                )}
              </div>
              <p className="slide-text text-ink-2">{point.text}</p>
            </div>
          </Rise>
        ))}
      </div>
    </SlideFrame>
  );
}

export function TwoColumnSlide({ slide }: { slide: Of<"twoColumn"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,1.75rem)] lg:grid-cols-2">
        <Rise i={1} className="flex flex-col">
          <span className="slide-label mb-2 text-hmi">{slide.theoryTitle}</span>
          <ul className="flex flex-1 flex-col border-y-2 border-ink">
            {slide.theory.map((item, i) => (
              <li key={item} className="slide-text flex flex-1 items-center gap-3 border-b border-line py-[clamp(0.45rem,1.4vh,0.8rem)] last:border-b-0">
                <span className="font-display text-[1.15em] font-extrabold text-hmi">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Rise>
        <Rise i={2} className="flex">
          <div className="halftone-green flex w-full flex-col gap-4 bg-ink p-[clamp(1.1rem,3.4vh,2rem)] text-paper">
            <span className="tape tape-tilt slide-kicker bg-accent! text-ink!">{slide.practiceTitle}</span>
            <div className="flex flex-1 flex-col justify-center gap-3">
              {slide.practice.map((line) => (
                <p key={line} className="slide-lead font-semibold">
                  {line}
                </p>
              ))}
            </div>
            {slide.practiceNote && <p className="slide-text-sm border-t border-[#3a3833] pt-3 text-[#c9c2b6]">{slide.practiceNote}</p>}
          </div>
        </Rise>
      </div>
    </SlideFrame>
  );
}

export function StepsSlide({ slide }: { slide: Of<"steps"> }) {
  const start = slide.startAt ?? 1;
  const cols = slide.steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const build = useBuild(slide.steps.length, 1);
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className={`grid flex-1 grid-cols-1 gap-3 md:grid-cols-2 ${cols}`}>
        {slide.steps.map((step, i) => (
          <Rise key={step.title} i={i + 1} className="flex">
            <div
              data-shown={build.isVisible(i)}
              className="build-item flex w-full flex-col gap-3 border-2 border-ink bg-white p-[clamp(0.9rem,2.6vh,1.5rem)]"
            >
              <span className="font-display text-[clamp(2.4rem,8vh,4.5rem)] font-extrabold leading-none text-hmi">
                {String(start + i).padStart(2, "0")}
              </span>
              <span className="slide-card-title">{step.title}</span>
              <p className="slide-text text-ink-2">{step.text}</p>
              {step.example && (
                <p className="slide-text-sm mt-auto border-l-4 border-hmi bg-hmi-soft px-3 py-2 font-medium">{step.example}</p>
              )}
            </div>
          </Rise>
        ))}
      </div>
      <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} />
    </SlideFrame>
  );
}

export function FlowSlide({ slide }: { slide: Of<"flow"> }) {
  const build = useBuild(slide.nodes.length + (slide.example ? 1 : 0), 1);
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        {slide.nodes.map((node, i) => (
          <div key={node.title} className="flex flex-1 flex-col items-stretch gap-2 lg:flex-row lg:items-center">
            <Rise i={i + 1} className="flex flex-1">
              <div
                data-shown={build.isVisible(i)}
                className={`build-item flex w-full flex-col gap-2 p-[clamp(0.9rem,2.8vh,1.6rem)] ${
                  i === slide.nodes.length - 1 ? "bg-hmi text-paper" : "border-2 border-ink bg-white"
                }`}
              >
                <span className={`font-display text-[clamp(1rem,2.4vh,1.25rem)] font-bold uppercase tracking-widest ${i === slide.nodes.length - 1 ? "text-accent" : "text-hmi"}`}>
                  {slide.nodeLabel ?? "Langkah"} {i + 1}
                </span>
                <span className="slide-card-title">{node.title}</span>
                <span className={`slide-text ${i === slide.nodes.length - 1 ? "text-hmi-soft" : "text-ink-2"}`}>{node.text}</span>
              </div>
            </Rise>
            {i < slide.nodes.length - 1 && (
              <ArrowRight
                data-shown={build.isVisible(i + 1)}
                className="build-item mx-auto h-8 w-8 shrink-0 rotate-90 text-ink lg:rotate-0"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
      {slide.example && (
        <Rise i={slide.nodes.length + 1}>
          <div
            data-shown={build.isVisible(slide.nodes.length)}
            className="build-item flex flex-col gap-1 border-2 border-ink bg-accent px-[clamp(1rem,2.5vw,1.5rem)] py-[clamp(0.7rem,2vh,1.1rem)] md:flex-row md:items-baseline md:gap-4"
          >
            <span className="slide-label shrink-0">{slide.exampleTitle ?? "Contoh"}</span>
            <span className="slide-text">{slide.example}</span>
          </div>
        </Rise>
      )}
      <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} />
    </SlideFrame>
  );
}

export function TableSlide({ slide }: { slide: Of<"table"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <Rise i={1} className="flex-1 overflow-x-auto">
        <table className="h-full w-full min-w-[640px] border-collapse border-2 border-ink bg-white text-left">
          <thead>
            <tr className="bg-ink text-paper">
              {slide.columns.map((col) => (
                <th key={col} scope="col" className="slide-label px-4 py-3">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slide.rows.map((row) => (
              <tr key={row[0]} className="border-t border-line even:bg-paper">
                {row.map((cell, ci) =>
                  ci === 0 ? (
                    <th key={cell} scope="row" className="slide-card-title px-4 py-2 text-hmi">
                      {cell}
                    </th>
                  ) : (
                    <td key={cell} className="slide-text px-4 py-2">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </Rise>
    </SlideFrame>
  );
}

export function DoDontSlide({ slide }: { slide: Of<"doDont"> }) {
  // Kolom "Lakukan" disembunyikan dulu: peserta diajak menjawab, lalu dibuka
  const reveal = useRevealSet(slide.rows.length);
  return (
    <SlideFrame>
      <SlideHeader
        kicker={slide.kicker}
        title={slide.title}
        lead={slide.lead}
        aside={<RevealAllToggle allOpen={reveal.allOpen} onOpenAll={reveal.openAll} onCloseAll={reveal.closeAll} />}
      />
      <div className="flex flex-1 flex-col">
        <Rise i={1} className="hidden grid-cols-2 gap-3 md:grid">
          <span className="slide-label flex items-center gap-2 bg-[#7a271a] px-4 py-2 text-paper">
            <X className="h-5 w-5" strokeWidth={3} aria-hidden="true" /> Hindari
          </span>
          <span className="slide-label flex items-center gap-2 bg-hmi px-4 py-2 text-paper">
            <Check className="h-5 w-5" strokeWidth={3} aria-hidden="true" /> Lakukan
          </span>
        </Rise>
        {slide.rows.map((row, i) => {
          const open = reveal.isOpen(i);
          return (
            <Rise key={row.do} i={i + 2} className="grid flex-1 grid-cols-1 gap-x-3 border-b-2 border-ink md:grid-cols-2">
              <p className="slide-text flex items-center gap-3 py-3 text-[#5c1d13] md:pr-4">
                <X className="h-5 w-5 shrink-0" strokeWidth={3} aria-label="Hindari" />
                <span className="line-through decoration-[#7a271a]/40">{row.dont}</span>
              </p>
              <button
                type="button"
                onClick={() => reveal.toggle(i)}
                aria-expanded={open}
                className={`slide-text my-1.5 flex items-center gap-3 px-3 py-1.5 text-left transition md:ml-4 ${
                  open ? "font-semibold text-ink hover:bg-hmi-soft" : "border-2 border-dashed border-hmi text-hmi hover:bg-hmi hover:text-paper"
                }`}
              >
                {open ? (
                  <>
                    <Check className="h-5 w-5 shrink-0 text-hmi" strokeWidth={3} aria-label="Lakukan" />
                    <span className="animate-fade">{row.do}</span>
                  </>
                ) : (
                  <>
                    <CircleHelp className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-display font-bold uppercase tracking-wide">Seharusnya bagaimana? Klik</span>
                  </>
                )}
              </button>
            </Rise>
          );
        })}
      </div>
    </SlideFrame>
  );
}

export function DocumentSlide({ slide }: { slide: Of<"document"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,1.75rem)] lg:grid-cols-[1.3fr_1fr]">
        <Rise i={1} className="flex">
          <div className="flex w-full -rotate-[0.6deg] flex-col gap-3 bg-white p-[clamp(1rem,3vh,1.75rem)] shadow-[0_16px_36px_rgb(10_10_8/0.16)]">
            <p className="slide-label border-b-2 border-ink pb-2 text-center">{slide.documentTitle}</p>
            {slide.sections.map((section) => (
              <div key={section.label} className="grid grid-cols-1 gap-1 sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-4">
                <span className="slide-label text-hmi">{section.label}</span>
                <div className="slide-text-sm flex flex-col">
                  {section.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Rise>
        <div className="flex flex-col justify-center gap-3">
          {slide.explanation.map((item, i) => (
            <Rise key={item} i={i + 2}>
              <p className="slide-text border-l-4 border-hmi pl-4">{item}</p>
            </Rise>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
