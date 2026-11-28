import Link from "next/link";
import { HmiLogo } from "@/components/ui/HmiLogo";
import { site } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <HmiLogo />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-extrabold uppercase tracking-wide text-paper">Materi Persidangan</span>
            <span className="text-[13px] text-[#b9b2a6]">
              {site.organisasi} {site.komisariat}
              <span className="hidden sm:inline"> · {site.cabang}</span>
            </span>
          </span>
        </Link>
        <nav aria-label="Navigasi utama" className="flex flex-wrap items-center gap-1 font-display text-base uppercase sm:text-[17px]">
          <a href="#materi" className="px-3 py-1.5 font-bold text-paper transition hover:bg-accent hover:text-ink">
            Materi
          </a>
          <a href="#presentasi" className="hidden px-3 py-1.5 font-bold text-paper transition hover:bg-accent hover:text-ink sm:inline">
            Mode Presentasi
          </a>
          <Link href="/presentasi" className="ml-1 bg-hmi px-4 py-2 font-extrabold text-paper transition hover:bg-accent hover:text-ink">
            Mulai Presentasi
          </Link>
        </nav>
      </div>
    </header>
  );
}
