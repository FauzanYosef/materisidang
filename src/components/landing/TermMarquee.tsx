import { TornEdge } from "@/components/materials/SlideParts";

const terms = ["Quorum", "Interupsi", "Lobi", "Voting", "Aklamasi", "Musyawarah Mufakat", "Skorsing", "Tata Tertib"];
const slogans = ["Pahami Tata Tertib", "Hormati Pimpinan Sidang", "Berargumen dengan Data", "Hargai Perbedaan", "Jaga Marwah Forum"];

/** Pita teks yang bergerak terus (ala situs referensi) */
export function TermMarquee({ variant = "terms" }: { variant?: "terms" | "slogans" }) {
  const isSlogan = variant === "slogans";
  const words = isSlogan ? slogans : terms;

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center gap-6">
          <span>{word}</span>
          <span className={isSlogan ? "text-ink" : "text-accent"}>+</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`relative overflow-hidden ${isSlogan ? "bg-hmi pb-6 pt-12" : "bg-ink py-4"}`}>
      {isSlogan && <TornEdge fill="#0a0a08" flip className="absolute -top-px left-0 block h-8 w-full" />}
      <div
        className={`flex w-max font-display font-extrabold uppercase tracking-wide ${
          isSlogan
            ? "animate-marquee-reverse text-[clamp(1.8rem,3.4vw,2.6rem)] text-paper"
            : "animate-marquee text-[clamp(1.4rem,2.4vw,1.75rem)] text-paper"
        }`}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
