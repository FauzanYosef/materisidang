"use client";

import { useState } from "react";
import { Gavel, Volume2 } from "lucide-react";
import type { SlideContent } from "@/types/presentation";
import { IRREGULAR_PATTERN, playGavel, playIrregular } from "@/components/presentation/GavelButton";
import { useBuild } from "@/components/presentation/useBuild";
import { BuildHint } from "./BuildHint";
import { Rise, SlideFrame, SlideHeader } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;
type Knock = Of<"gavel">["knocks"][number];

const cardTone = [
  { box: "bg-white", big: "text-hmi", sub: "text-ink-2", bullet: "text-hmi", btn: "bg-ink text-paper hover:bg-hmi", ex: "border-hmi bg-hmi-soft", bar: "bg-ink" },
  { box: "halftone bg-hmi text-paper", big: "text-accent", sub: "text-paper/90", bullet: "text-accent", btn: "bg-paper text-ink hover:bg-accent", ex: "border-accent bg-paper/10", bar: "bg-paper/80" },
  { box: "halftone bg-ink text-paper", big: "text-accent", sub: "text-paper/90", bullet: "text-accent", btn: "bg-paper text-ink hover:bg-accent", ex: "border-accent bg-paper/10", bar: "bg-paper/80" },
];

/** Ketukan palu: kartu 1×/2×/3× + pita ketukan tidak beraturan, semuanya bisa dibunyikan */
export function GavelSlide({ slide }: { slide: Of<"gavel"> }) {
  const build = useBuild(slide.knocks.length, 1);
  const [striking, setStriking] = useState<string | null>(null);

  const keyOf = (k: Knock) => (k.irregular ? "irregular" : String(k.times));
  const strike = (k: Knock) => {
    if (k.irregular) playIrregular();
    else playGavel(k.times);
    setStriking(keyOf(k));
    window.setTimeout(() => setStriking(null), k.irregular ? 1100 : k.times * 420 + 100);
  };

  const regular = slide.knocks.map((k, i) => ({ k, i })).filter(({ k }) => !k.irregular);
  const irregular = slide.knocks.map((k, i) => ({ k, i })).filter(({ k }) => k.irregular);

  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-3">
        {regular.map(({ k, i }, n) => {
          const tone = cardTone[n % cardTone.length];
          const active = striking === keyOf(k);
          return (
            <Rise key={keyOf(k)} i={i + 1} className="flex">
              <article
                data-shown={build.isVisible(i)}
                className={`build-item flex w-full flex-col gap-2 border-2 border-ink p-[clamp(0.8rem,2.2vh,1.3rem)] ${tone.box}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={`font-display text-[clamp(2.6rem,8vh,4.5rem)] font-extrabold leading-[0.85] ${tone.big}`}>{k.times}×</span>
                  <button
                    type="button"
                    onClick={() => strike(k)}
                    aria-label={`Bunyikan ketukan palu ${k.times} kali`}
                    className={`inline-flex h-10 items-center gap-1.5 px-3 font-display text-sm font-bold uppercase tracking-wide transition ${tone.btn}`}
                  >
                    <Gavel className={`h-5 w-5 ${active ? "animate-[gavel-strike_0.42s_ease-in-out_infinite]" : ""}`} aria-hidden="true" />
                    <Volume2 className="h-4 w-4" aria-hidden="true" /> Dengar
                  </button>
                </div>
                <div className="flex gap-2" aria-hidden="true">
                  {Array.from({ length: k.times }, (_, j) => (
                    <span
                      key={j}
                      className={`h-2.5 w-7 ${tone.bar} ${active ? "animate-pulse" : ""}`}
                      style={active ? { animationDelay: `${j * 420}ms` } : undefined}
                    />
                  ))}
                </div>
                <span className="slide-card-title">{k.title}</span>
                <ul className="flex flex-col gap-1">
                  {k.uses.map((use) => (
                    <li key={use} className={`slide-text-sm flex gap-2 leading-snug ${tone.sub}`}>
                      <span aria-hidden="true" className={tone.bullet}>
                        ▸
                      </span>
                      {use}
                    </li>
                  ))}
                </ul>
                <p className={`slide-text-sm mt-auto border-l-4 px-3 py-1.5 font-medium leading-snug ${tone.ex}`}>{k.example}</p>
              </article>
            </Rise>
          );
        })}
      </div>

      {irregular.map(({ k, i }) => {
        const active = striking === keyOf(k);
        return (
          <Rise key="irregular" i={i + 1}>
            <article
              data-shown={build.isVisible(i)}
              className="build-item flex flex-wrap items-center gap-x-5 gap-y-2 border-2 border-ink bg-accent px-[clamp(0.9rem,2vw,1.3rem)] py-[clamp(0.5rem,1.4vh,0.8rem)]"
            >
              {/* Pola ketukan acak */}
              <div className="flex items-end gap-1" aria-hidden="true">
                {IRREGULAR_PATTERN.map((t, j) => (
                  <span
                    key={j}
                    className={`w-1.5 bg-ink ${active ? "animate-pulse" : ""}`}
                    style={{ height: `${10 + ((j * 7) % 4) * 5}px`, animationDelay: active ? `${t * 1000}ms` : undefined }}
                  />
                ))}
              </div>
              <span className="slide-card-title">{k.title}</span>
              <span className="slide-text-sm min-w-0 flex-1 font-semibold">
                {k.uses.join(" ")} <span className="font-normal text-ink-2">{k.example}</span>
              </span>
              <button
                type="button"
                onClick={() => strike(k)}
                aria-label="Bunyikan ketukan palu berkali-kali"
                className="inline-flex h-10 items-center gap-1.5 bg-ink px-3 font-display text-sm font-bold uppercase tracking-wide text-paper transition hover:bg-hmi"
              >
                <Gavel className={`h-5 w-5 ${active ? "animate-[gavel-strike_0.2s_ease-in-out_infinite]" : ""}`} aria-hidden="true" />
                <Volume2 className="h-4 w-4" aria-hidden="true" /> Dengar
              </button>
            </article>
          </Rise>
        );
      })}

      {slide.note && (
        <Rise i={slide.knocks.length + 1}>
          <p className="slide-text-sm border-l-4 border-ink px-3 py-1 font-semibold text-muted">{slide.note}</p>
        </Rise>
      )}
      <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} />
    </SlideFrame>
  );
}

/** Cara mengetuk palu: diagram tinggi angkat & sudut kemiringan + langkah-langkah */
export function GavelTechniqueSlide({ slide }: { slide: Of<"gavelTechnique"> }) {
  const build = useBuild(slide.steps.length, 1);
  // Geometri diagram: gagang dari titik A bersudut ±55° terhadap meja
  const ax = 150;
  const ay = 236;
  const len = 168;
  const rad = (55 * Math.PI) / 180;
  // Dibulatkan agar hasil server & browser identik (menghindari hydration mismatch)
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const hx = r2(ax + len * Math.cos(rad));
  const hy = r2(ay - len * Math.sin(rad));
  const arcX = r2(ax + 52 * Math.cos(rad));
  const arcY = r2(ay - 52 * Math.sin(rad));

  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,1.75rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Rise i={1} className="flex">
          <figure className="halftone flex w-full flex-col justify-center gap-2 border-2 border-ink bg-hmi-deep p-[clamp(0.8rem,2.4vh,1.4rem)] text-paper">
            <svg viewBox="0 0 400 270" className="mx-auto block h-auto w-full max-w-[30rem]" role="img" aria-label={`Diagram: palu diangkat ${slide.height} dengan sudut ${slide.angle}`}>
              {/* meja */}
              <rect x="10" y="248" width="380" height="14" fill="#0a0a08" />
              <line x1="10" y1="248" x2="390" y2="248" stroke="#f3ede3" strokeWidth="2" />
              {/* alas palu */}
              <rect x="226" y="230" width="100" height="18" rx="3" fill="#3a3833" stroke="#f3ede3" strokeWidth="2" />
              {/* garis bantu dasar sudut */}
              <line x1={ax} y1={ay} x2={ax + 95} y2={ay} stroke="#ffd84d" strokeWidth="2" strokeDasharray="6 5" />
              {/* busur sudut */}
              <path
                d={`M ${ax + 52} ${ay} A 52 52 0 0 0 ${arcX} ${arcY}`}
                fill="none"
                stroke="#ffd84d"
                strokeWidth="3"
              />
              <text x={ax + 58} y={ay - 22} fill="#ffd84d" fontSize="17" fontWeight="800" fontFamily="var(--font-display)">
                {slide.angle}
              </text>
              {/* gagang */}
              <line x1={ax} y1={ay} x2={hx} y2={hy} stroke="#f3ede3" strokeWidth="13" strokeLinecap="round" />
              <line x1={ax} y1={ay} x2={hx} y2={hy} stroke="#57544c" strokeWidth="7" strokeLinecap="round" />
              {/* kepala palu */}
              <g transform={`translate(${hx} ${hy}) rotate(-35)`}>
                <rect x="-48" y="-22" width="96" height="44" rx="8" fill="#2a2824" stroke="#f3ede3" strokeWidth="4" />
                <rect x="-48" y="-12" width="96" height="7" fill="#ffd84d" />
                <rect x="-48" y="6" width="96" height="7" fill="#ffd84d" />
              </g>
              {/* tinggi angkat */}
              <line x1="350" y1="228" x2="350" y2={hy + 30} stroke="#f3ede3" strokeWidth="2.5" markerStart="url(#arr)" markerEnd="url(#arr)" />
              <line x1="326" y1="230" x2="362" y2="230" stroke="#f3ede3" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1={hx + 40} y1={hy + 30} x2="362" y2={hy + 30} stroke="#f3ede3" strokeWidth="1.5" strokeDasharray="4 4" />
              <text x="358" y={(228 + hy + 30) / 2 + 6} fill="#f3ede3" fontSize="17" fontWeight="800" fontFamily="var(--font-display)" textAnchor="end" transform={`rotate(-90 358 ${(228 + hy + 30) / 2})`}>
                {slide.height}
              </text>
              <defs>
                <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M0 0 L10 5 L0 10 z" fill="#f3ede3" />
                </marker>
              </defs>
            </svg>
            <figcaption className="flex flex-wrap justify-center gap-2 font-display text-sm font-bold uppercase tracking-wider">
              <span className="bg-accent px-2 py-0.5 text-ink">Tinggi {slide.height}</span>
              <span className="bg-paper px-2 py-0.5 text-ink">Sudut {slide.angle}</span>
            </figcaption>
          </figure>
        </Rise>
        <ol className="flex flex-col justify-center gap-[clamp(0.4rem,1.4vh,0.8rem)]">
          {slide.steps.map((step, i) => (
            <li key={step} data-shown={build.isVisible(i)} className="build-item flex items-start gap-3 border-b-2 border-ink pb-[clamp(0.4rem,1.4vh,0.8rem)] last:border-b-0">
              <span className="font-display text-[clamp(1.6rem,4.6vh,2.6rem)] font-extrabold leading-none text-hmi">{String(i + 1).padStart(2, "0")}</span>
              <span className="slide-text">{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <BuildHint shown={build.shown} total={build.total} onShowAll={build.showAll} />
    </SlideFrame>
  );
}
