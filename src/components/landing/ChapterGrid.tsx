import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { chapters } from "@/data/materials";
import { Reveal } from "@/components/ui/Reveal";
import { withHmI } from "@/components/materials/SlideParts";

const levelStyle: Record<string, string> = {
  Dasar: "bg-line text-ink",
  Menengah: "bg-hmi text-paper",
  Lanjutan: "bg-ink text-accent",
};

export function ChapterGrid() {
  return (
    <section id="materi" className="scroll-mt-20 border-t-2 border-ink bg-paper-2">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-9 px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-4">
            <Reveal>
              <span className="tape text-base">Struktur Materi</span>
            </Reveal>
            <Reveal as="h2" i={1} className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold uppercase leading-[0.98]">
              10 BAB, dari dasar hingga simulasi
            </Reveal>
          </div>
          <Reveal as="p" i={2} className="max-w-sm text-[17px] leading-relaxed text-muted">
            Pilih BAB untuk langsung membuka slide pertamanya dalam mode presentasi.
          </Reveal>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-4">
          {chapters.map((chapter, index) => (
            <Reveal as="li" key={chapter.id} i={index % 4}>
              <Link
                href={`/presentasi?bab=${chapter.id}`}
                className="group flex h-full min-h-[200px] flex-col gap-3 border-2 border-ink bg-paper p-5 transition duration-300 hover:-translate-y-1 hover:-rotate-1 hover:shadow-[6px_6px_0_#0a0a08]"
              >
                <span className="flex items-start justify-between">
                  <span className="font-display text-6xl font-extrabold leading-[0.9] text-hmi transition group-hover:scale-110">
                    {chapter.number}
                  </span>
                  <span className={`px-2 py-1 font-display text-sm font-bold uppercase tracking-wider ${levelStyle[chapter.level]}`}>
                    {chapter.level}
                  </span>
                </span>
                <span className="font-display text-[25px] font-extrabold uppercase leading-[1.05]">{withHmI(chapter.title)}</span>
                <span className="text-[15px] leading-relaxed text-muted">{chapter.summary}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 font-display text-base font-bold uppercase tracking-wide text-hmi">
                  Buka slide
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
