import { ForumIllustration } from "@/components/ui/ForumIllustration";
import { CountUp, Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: 10, label: "BAB materi utama" },
  { value: 8, label: "Jenis interupsi dengan contoh" },
  { value: 9, label: "Skenario simulasi sidang" },
];

export function AboutSection() {
  return (
    <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-4 py-20 sm:px-6 lg:gap-16 lg:py-24">
      <div className="flex min-w-0 flex-[1_1_420px] justify-center">
        <Reveal as="figure" tilt className="w-full max-w-[500px] bg-white p-3 shadow-[0_18px_40px_rgb(10_10_8/0.18)]">
          <div className="halftone bg-hmi-deep">
            <ForumIllustration className="block h-auto w-full" />
          </div>
          <figcaption className="px-1 pb-0.5 pt-3 font-display text-base font-bold uppercase tracking-wider text-muted">
            Ilustrasi · Suasana sidang pleno
          </figcaption>
        </Reveal>
      </div>
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <Reveal i={0}>
          <span className="tape bg-hmi! text-base">Tentang Pelatihan</span>
        </Reveal>
        <Reveal as="h2" i={1} className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold uppercase leading-[0.98]">
          Sidang bukan soal suara paling keras. Sidang soal aturan.
        </Reveal>
        <Reveal as="p" i={2} className="text-lg leading-relaxed text-ink-2">
          Forum adalah tempat kader belajar berdemokrasi. Materi ini disusun agar setiap peserta paham hak dan
          kewajibannya, tahu kapan dan bagaimana menyampaikan interupsi, serta mampu menjaga marwah forum hingga
          keputusan diambil secara sah.
        </Reveal>
        <Reveal as="dl" i={3} className="grid grid-cols-3 border-y-2 border-ink">
          {stats.map((stat, i) => (
            <div key={stat.label} className={`flex flex-col gap-1 py-4 ${i === 0 ? "pr-4" : "border-l border-line px-4"}`}>
              <dt className="order-2 text-[15px] text-muted">{stat.label}</dt>
              <dd className="order-1 font-display text-5xl font-extrabold leading-none text-hmi">
                <CountUp to={stat.value} />
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
