import { HmiLogo } from "@/components/ui/HmiLogo";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#2a2925] bg-ink">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-[#b9b2a6] sm:px-6">
        <div className="flex items-center gap-3">
          <HmiLogo size="sm" />
          <span className="flex flex-col leading-snug">
            <span className="font-semibold text-paper">
              {site.organisasi} {site.komisariat}
            </span>
            <span>{site.cabang}</span>
          </span>
        </div>
        <span className="font-display text-base font-bold uppercase tracking-widest text-paper">Yakin Usaha Sampai</span>
      </div>
    </footer>
  );
}
