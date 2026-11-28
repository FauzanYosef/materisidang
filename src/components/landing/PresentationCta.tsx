import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Spark } from "./GavelArt";

const features = [
  { title: "Tombol ← →", text: "Pindah slide dari keyboard atau clicker presentasi" },
  { title: "Layar penuh", text: "Satu klik (atau tombol F) untuk mode proyektor" },
  { title: "Daftar isi", text: "Lompat langsung ke BAB mana pun" },
  { title: "Simulasi dialog", text: "Contoh percakapan pimpinan sidang dan peserta" },
];

export function PresentationCta() {
  return (
    <section id="presentasi" className="halftone-green scroll-mt-20 bg-ink">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-4 py-20 sm:px-6">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <Reveal>
            <span className="tape bg-hmi! text-base">Mode Presentasi</span>
          </Reveal>
          <Reveal as="h2" i={1} className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold uppercase leading-[0.98] text-paper">
            Dirancang untuk layar proyektor
          </Reveal>
          <Reveal as="p" i={2} className="max-w-xl text-lg leading-relaxed text-[#c9c2b6]">
            Satu slide, satu topik. Huruf besar, kontras tinggi, dan navigasi yang tidak menutupi isi materi.
          </Reveal>
          <ul className="grid grid-cols-1 border-t border-[#3a3833] sm:grid-cols-2">
            {features.map((feature, i) => (
              <Reveal
                as="li"
                key={feature.title}
                i={i + 3}
                className={`flex flex-col gap-1 border-b border-[#3a3833] py-4 ${i % 2 === 1 ? "sm:border-l sm:pl-4" : "sm:pr-4"}`}
              >
                <span className="font-display text-xl font-extrabold uppercase text-accent">{feature.title}</span>
                <span className="text-[15px] text-[#c9c2b6]">{feature.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="relative flex flex-[0_1_300px] justify-center">
          <Spark className="absolute -top-6 left-2 w-16" />
          <Spark className="absolute -bottom-4 right-4 w-12 rotate-180" color="#c9f26b" />
          <Reveal>
            <Link
              href="/presentasi"
              className="flex h-60 w-60 flex-col items-center justify-center gap-1.5 rounded-full bg-accent text-center font-display text-3xl font-extrabold uppercase leading-none text-ink shadow-[0_0_0_6px_#0a0a08,0_0_0_8px_#ffd84d] transition duration-300 hover:rotate-[-8deg] hover:scale-105"
            >
              Mulai
              <br />
              Presentasi
              <ArrowRight className="mt-1 h-7 w-7" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
