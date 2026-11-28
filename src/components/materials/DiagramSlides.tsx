"use client";

import { useState } from "react";
import { Minus, Plus, RotateCcw, Users } from "lucide-react";
import type { SlideContent } from "@/types/presentation";
import { Rise, SlideFrame, SlideHeader } from "./SlideParts";

type Of<T extends SlideContent["type"]> = Extract<SlideContent, { type: T }>;

const phaseStyle = [
  { band: "border-2 border-ink text-ink", node: "bg-paper border-ink text-ink" },
  { band: "border-2 border-hmi text-hmi", node: "bg-paper border-hmi text-hmi" },
  { band: "border-2 border-hmi bg-hmi text-paper", node: "bg-hmi border-hmi text-paper" },
  { band: "border-2 border-ink bg-ink text-accent", node: "bg-ink border-ink text-accent" },
];

/** Diagram alur tahapan persidangan (timeline horizontal) */
export function TimelineSlide({ slide }: { slide: Of<"timeline"> }) {
  const n = slide.steps.length;
  const spans = slide.phases.map((_, p) => slide.steps.filter((s) => s.phase === p).length);
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} />

      {/* Desktop: horizontal */}
      <div className="hidden flex-1 flex-col justify-center gap-[clamp(1rem,3.5vh,2rem)] lg:flex">
        <Rise i={1} className="grid gap-3" >
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {slide.phases.map((phase, p) => (
              <span
                key={phase}
                className={`slide-label py-1.5 text-center ${phaseStyle[p % phaseStyle.length].band}`}
                style={{ gridColumn: `span ${spans[p]}` }}
              >
                {phase}
              </span>
            ))}
          </div>
        </Rise>
        <div className="relative">
          <div className="absolute left-[5%] right-[5%] top-[clamp(1.5rem,4.2vh,2rem)] h-[3px] bg-ink" aria-hidden="true" />
          <ol className="relative grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {slide.steps.map((step, i) => (
              <li key={step.title} className="flex">
                <Rise i={i + 2} className="flex w-full flex-col items-center gap-3 text-center">
                  <span
                    className={`flex h-[clamp(3rem,8.4vh,4rem)] w-[clamp(3rem,8.4vh,4rem)] items-center justify-center rounded-full border-[3px] font-display text-[clamp(1.3rem,3.6vh,1.9rem)] font-extrabold ${phaseStyle[step.phase % phaseStyle.length].node}`}
                  >
                    {i + 1}
                  </span>
                  <span className="slide-card-title max-w-full text-[clamp(0.95rem,min(2.7vh,1.4vw),1.45rem)] [overflow-wrap:anywhere]">{step.title}</span>
                  <span className="slide-text-sm text-ink-2">{step.text}</span>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Mobile & tablet: vertikal */}
      <ol className="flex flex-col border-l-[3px] border-ink lg:hidden">
        {slide.steps.map((step, i) => (
          <li key={step.title} className="relative py-2 pl-12">
            <span
              className={`absolute -left-[1.15rem] top-2 flex h-9 w-9 items-center justify-center rounded-full border-[3px] font-display text-lg font-extrabold ${phaseStyle[step.phase % phaseStyle.length].node}`}
            >
              {i + 1}
            </span>
            <span className="slide-card-title block">{step.title}</span>
            <span className="slide-text-sm text-ink-2">{step.text}</span>
          </li>
        ))}
      </ol>

      {slide.note && (
        <Rise i={n + 2}>
          <p className="slide-text flex flex-wrap items-baseline gap-x-3 border-2 border-ink bg-accent px-4 py-2.5">
            <span className="slide-label">Catatan</span>
            {slide.note}
          </p>
        </Rise>
      )}
    </SlideFrame>
  );
}

/** Diagram struktur perangkat sidang */
export function StructureSlide({ slide }: { slide: Of<"structure"> }) {
  return (
    <SlideFrame>
      <SlideHeader kicker={slide.kicker} title={slide.title} lead={slide.lead} />
      <div className="flex flex-1 flex-col items-center justify-center gap-0">
        <div className="grid w-full grid-cols-1 items-center gap-3 md:grid-cols-[1fr_minmax(0,1.3fr)_1fr]">
          <Rise i={1} className="order-2 md:order-1">
            <SideBox {...slide.side[0]} />
          </Rise>
          <Rise i={0} className="order-1 md:order-2">
            <div className="halftone flex flex-col items-center gap-1 bg-hmi px-6 py-[clamp(0.9rem,2.8vh,1.5rem)] text-center text-paper">
              <span className="font-display text-[clamp(1.6rem,4.8vh,2.6rem)] font-extrabold uppercase leading-none">{slide.head.title}</span>
              <span className="slide-text-sm text-hmi-soft">{slide.head.text}</span>
            </div>
          </Rise>
          <Rise i={2} className="order-3">
            {slide.side[1] && <SideBox {...slide.side[1]} />}
          </Rise>
        </div>
        <div className="hidden h-[clamp(1.25rem,4vh,2.25rem)] w-[3px] bg-ink md:block" aria-hidden="true" />
        <div className="hidden h-[3px] w-[68%] bg-ink md:block" aria-hidden="true" />
        <div className="mt-3 grid w-full grid-cols-1 gap-3 md:mt-0 md:grid-cols-3">
          {slide.base.map((item, i) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="hidden h-[clamp(1.25rem,4vh,2.25rem)] w-[3px] bg-ink md:block" aria-hidden="true" />
              <Rise i={i + 3} className="flex w-full">
                <div className="flex w-full flex-col gap-1.5 border-2 border-ink bg-white p-[clamp(0.8rem,2.4vh,1.3rem)] text-center">
                  <span className="slide-card-title">{item.title}</span>
                  <span className="slide-text-sm text-ink-2">{item.text}</span>
                  <span className="slide-label mt-1 self-center bg-ink px-3 py-1 text-accent">{item.rights}</span>
                </div>
              </Rise>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

function SideBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-1 border-2 border-dashed border-ink bg-paper-2 p-[clamp(0.7rem,2vh,1.1rem)] text-center">
      <span className="slide-label">{title}</span>
      <span className="slide-text-sm text-ink-2">{text}</span>
    </div>
  );
}

/** Ilustrasi hasil voting, dengan mode hitung langsung untuk simulasi di kelas */
export function VotingSlide({ slide }: { slide: Of<"voting"> }) {
  const sample = slide.options.map((o) => o.votes);
  const [live, setLive] = useState(false);
  const [votes, setVotes] = useState<number[]>(sample);

  const cast = votes.reduce((a, b) => a + b, 0);
  const top = Math.max(...votes, 0);
  // Pemenang hanya dari kandidat (bukan abstain / tidak sah) dan tidak seri
  const candidateIdx = slide.options.map((o, i) => (/^calon/i.test(o.label) ? i : -1)).filter((i) => i >= 0);
  const best = Math.max(...candidateIdx.map((i) => votes[i]), 0);
  const leaders = candidateIdx.filter((i) => votes[i] === best && best > 0);
  const winner = leaders.length === 1 ? leaders[0] : -1;
  const threshold = Math.floor(slide.totalVoters / 2) + 1;

  const change = (i: number, d: number) =>
    setVotes((prev) => {
      if (d > 0 && prev.reduce((a, b) => a + b, 0) >= slide.totalVoters) return prev;
      return prev.map((v, k) => (k === i ? Math.max(0, v + d) : v));
    });

  const toggleLive = () => {
    const nextLive = !live;
    setLive(nextLive);
    setVotes(nextLive ? slide.options.map(() => 0) : sample);
  };

  return (
    <SlideFrame>
      <SlideHeader
        kicker={slide.kicker}
        title={slide.title}
        lead={live ? "Mode hitung langsung: tambahkan suara peserta satu per satu." : slide.lead}
        aside={
          <button
            type="button"
            onClick={toggleLive}
            aria-pressed={live}
            className={`inline-flex h-10 items-center gap-2 px-3 font-display text-sm font-bold uppercase tracking-wide transition ${
              live ? "bg-hmi text-paper hover:bg-hmi-deep" : "border-2 border-ink hover:bg-ink hover:text-paper"
            }`}
          >
            <Users className="h-4 w-4" aria-hidden="true" /> {live ? "Kembali ke contoh" : "Hitung langsung"}
          </button>
        }
      />
      <div className="grid flex-1 grid-cols-1 gap-[clamp(1rem,3vh,2rem)] lg:grid-cols-[1.5fr_1fr]">
        <Rise i={1} className="flex">
          <figure className="flex w-full flex-col justify-center gap-[clamp(0.6rem,2vh,1.1rem)] border-2 border-ink bg-white p-[clamp(1rem,3vh,1.75rem)]">
            <figcaption className="slide-label flex items-center justify-between gap-3 text-muted">
              <span>{live ? "Penghitungan langsung" : "Hasil penghitungan"}</span>
              <span className="flex items-center gap-3">
                <span aria-live="polite">
                  {cast} dari {slide.totalVoters} suara
                </span>
                {live && (
                  <button
                    type="button"
                    onClick={() => setVotes(slide.options.map(() => 0))}
                    className="inline-flex items-center gap-1 border border-ink px-2 py-0.5 text-xs text-ink hover:bg-ink hover:text-paper"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" /> Nol
                  </button>
                )}
              </span>
            </figcaption>
            {slide.options.map((option, i) => {
              const isWinner = i === winner;
              return (
                <div key={option.label} className={`grid items-center gap-3 ${live ? "grid-cols-[minmax(0,7.5rem)_1fr_auto_auto]" : "grid-cols-[minmax(0,7.5rem)_1fr_auto]"}`}>
                  <span className="slide-label">{option.label}</span>
                  <div className="h-[clamp(1.6rem,4.6vh,2.6rem)] bg-paper-2">
                    <div
                      className={`h-full transition-[width] duration-300 ${isWinner ? "bg-hmi" : "bg-ink/70"}`}
                      style={{ width: `${top ? (votes[i] / top) * 100 : 0}%` }}
                    />
                  </div>
                  <span className={`min-w-[2ch] text-right font-display text-[clamp(1.5rem,4.4vh,2.4rem)] font-extrabold leading-none tabular-nums ${isWinner ? "text-hmi" : "text-ink"}`}>
                    {votes[i]}
                  </span>
                  {live && (
                    <span className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => change(i, -1)}
                        aria-label={`Kurangi suara ${option.label}`}
                        className="flex h-10 w-10 items-center justify-center border-2 border-ink hover:bg-ink hover:text-paper"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => change(i, 1)}
                        aria-label={`Tambah suara ${option.label}`}
                        className="flex h-10 w-10 items-center justify-center bg-hmi text-paper hover:bg-hmi-deep"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </span>
                  )}
                </div>
              );
            })}
            <div className="flex flex-wrap gap-1.5 pt-2" aria-hidden="true">
              {slide.options.flatMap((option, i) =>
                Array.from({ length: votes[i] }, (_, k) => (
                  <span
                    key={`${option.label}-${k}`}
                    className={`h-3 w-3 rounded-full ${i === winner ? "bg-hmi" : candidateIdx.includes(i) ? "bg-ink/70" : "bg-line"}`}
                  />
                )),
              )}
              {Array.from({ length: Math.max(slide.totalVoters - cast, 0) }, (_, k) => (
                <span key={`empty-${k}`} className="h-3 w-3 rounded-full border border-line" />
              ))}
            </div>
          </figure>
        </Rise>
        <div className="flex flex-col justify-center gap-3">
          {live ? (
            <>
              <p className="slide-text border-2 border-ink bg-accent px-4 py-3 font-semibold">
                {winner >= 0
                  ? `${slide.options[winner].label} unggul dengan ${votes[winner]} suara.`
                  : best > 0
                    ? "Suara terbanyak masih seri."
                    : "Belum ada suara masuk."}
              </p>
              <p className="slide-text border-l-4 border-hmi px-4 py-2">
                Syarat ½ + 1 dari {slide.totalVoters} peserta = <strong>{threshold} suara</strong>.{" "}
                {winner >= 0 && (votes[winner] >= threshold ? "Sudah terpenuhi." : `Kurang ${threshold - votes[winner]} suara.`)}
              </p>
              <p className="slide-text-sm border-l-4 border-line px-4 py-2 text-muted">
                Tips: minta peserta mengangkat tangan per calon, lalu tekan + sesuai jumlah tangan.
              </p>
            </>
          ) : (
            slide.notes.map((note, i) => (
              <Rise key={note} i={i + 2}>
                <p className={`slide-text px-4 py-3 ${i === 0 ? "border-2 border-ink bg-accent font-semibold" : "border-l-4 border-hmi"}`}>{note}</p>
              </Rise>
            ))
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
