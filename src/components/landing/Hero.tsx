"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { BookOpen, Play } from "lucide-react";
import { levels } from "@/data/materials";
import { Shard, TornEdge } from "@/components/materials/SlideParts";
import { site } from "@/data/site";
import { GavelArt, Spark } from "./GavelArt";

/**
 * Hero "lengket": saat halaman digulir, judul memiring dan mengecil,
 * lalu palu sidang naik dari bawah. Kemajuan gulir disimpan di variabel CSS --p (0 → 1).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const distance = el.offsetHeight - window.innerHeight;
      const p = distance > 0 ? Math.min(Math.max(-rect.top / distance, 0), 1) : 0;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const i = (n: number) => ({ ["--i" as string]: n });

  return (
    <section ref={ref} className="hero-scroll relative bg-hmi">
      <div className="hero-stage halftone overflow-hidden text-paper">
        <Shard side="left" className="hero-shard-left absolute left-0 top-[18%] hidden h-64 w-[13%] md:block" />
        <Shard side="right" className="hero-shard-right absolute right-0 top-[34%] hidden h-60 w-[13%] md:block" />

        <div className="relative mx-auto flex h-full max-w-[1040px] flex-col items-center justify-center gap-6 px-4 pb-24 pt-20 text-center sm:px-6">
          <div className="hero-fade flex flex-col items-center gap-4">
            <div className="anim-rise flex items-center text-center" style={i(0)}>
              <span className="flex flex-col font-display uppercase leading-tight">
                <span className="text-lg font-extrabold tracking-wide sm:text-xl">
                  <span className="normal-case">{site.organisasi}</span> {site.komisariat}
                </span>
                <span className="text-base font-bold tracking-widest text-accent">{site.cabang}</span>
              </span>
            </div>
            <span className="tape tape-tilt anim-rise text-base sm:text-[17px]" style={i(1)}>
              Belajar · Bersidang · Memimpin
            </span>
          </div>
          <h1 className="hero-title font-display text-[clamp(3.5rem,10vw,8.75rem)] font-extrabold uppercase leading-[0.92] tracking-tight">
            <span className="anim-rise block" style={i(1)}>
              Materi
            </span>
            <span className="anim-rise block" style={i(2)}>
              Persidangan <span className="normal-case">HmI</span>
            </span>
          </h1>
          <div className="hero-fade flex flex-col items-center gap-6">
            <p className="anim-rise font-display text-[clamp(1.3rem,2.6vw,1.9rem)] font-bold uppercase tracking-wide text-accent" style={i(3)}>
              Memahami Mekanisme, Teknik, dan Etika Persidangan Organisasi
            </p>
            <p className="anim-rise max-w-2xl text-lg leading-relaxed text-hmi-soft" style={i(4)}>
              Modul pelatihan untuk kader yang ingin mengikuti dan memimpin forum: perangkat dan tata tertib sidang,
              jenis interupsi, teknik argumentasi, hingga simulasi pemilihan ketua umum.
            </p>
            <div className="anim-rise flex flex-wrap justify-center gap-3" style={i(5)}>
              <a
                href="#materi"
                className="inline-flex min-h-14 items-center gap-2.5 border-2 border-paper px-6 font-display text-xl font-extrabold uppercase tracking-wider text-paper transition hover:bg-paper hover:text-ink"
              >
                <BookOpen className="h-5 w-5" aria-hidden="true" /> Mulai Pembelajaran
              </a>
              <Link
                href="/presentasi"
                className="inline-flex min-h-14 items-center gap-2.5 bg-paper px-6 font-display text-xl font-extrabold uppercase tracking-wider text-ink transition hover:bg-accent"
              >
                <Play className="h-5 w-5" aria-hidden="true" /> Mulai Presentasi
              </Link>
            </div>
            <ul className="anim-rise flex flex-wrap justify-center gap-2.5" style={i(6)} aria-label="Kategori materi">
              {levels.map((item) => (
                <li key={item.level} className="bg-hmi-deep px-3 py-1.5 font-display text-base font-bold uppercase tracking-wider">
                  {item.level} · {item.range}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Palu sidang yang naik saat digulir */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center" aria-hidden="true">
          <div className="hero-gavel relative w-[min(78vw,30rem)] origin-bottom">
            <GavelArt className="block h-auto w-full drop-shadow-[0_20px_30px_rgb(10_10_8/0.35)]" />
            <Spark className="hero-spark absolute -left-[12%] top-[8%] w-[22%]" />
            <Spark className="hero-spark absolute -right-[10%] top-[30%] w-[18%] [--r:160deg]" color="#c9f26b" />
          </div>
        </div>

        {/* Teks yang muncul belakangan */}
        <p className="hero-late pointer-events-none absolute bottom-[14%] right-[5%] hidden max-w-xs text-right font-display text-2xl font-extrabold uppercase leading-tight text-paper lg:block">
          <span className="text-accent">+</span> Pahami aturannya, kuasai forumnya, jaga marwahnya.
        </p>

        <TornEdge fill="#0a0a08" className="absolute -bottom-px left-0 block h-10 w-full" />
      </div>
    </section>
  );
}
