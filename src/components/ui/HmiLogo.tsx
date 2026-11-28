"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

/** Tinggi logo (logo HmI berbentuk tegak, lebar mengikuti) */
const heights = {
  sm: "h-10",
  md: "h-14",
  lg: "h-24",
  xl: "h-[clamp(6rem,19vh,11rem)]",
} as const;

/** Ukuran lencana cadangan bila file logo tidak ada */
const fallbackSizes = {
  sm: "h-9 w-9 text-[11px]",
  md: "h-12 w-12 text-[14px]",
  lg: "h-20 w-20 text-xl",
  xl: "h-[clamp(4.5rem,13vh,7.5rem)] w-[clamp(4.5rem,13vh,7.5rem)] text-2xl",
} as const;

type Size = keyof typeof heights;

/**
 * Logo HmI dari public/logo-hmi.png.
 * Jika file belum ada, tampil lencana teks "HmI" sebagai cadangan.
 */
export function HmiLogo({ size = "md", className = "" }: { size?: Size; className?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  // Gambar bisa gagal dimuat sebelum React aktif; periksa ulang setelah mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-paper bg-hmi font-display font-extrabold text-paper ${fallbackSizes[size]} ${className}`}
        role="img"
        aria-label="Logo HmI"
      >
        HmI
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- logo statis kecil, tidak perlu optimasi next/image
    <img
      ref={imgRef}
      src={site.logo}
      alt="Logo HmI"
      onError={() => setFailed(true)}
      width={458}
      height={1246}
      className={`w-auto shrink-0 object-contain drop-shadow-[0_2px_6px_rgb(10_10_8/0.35)] ${heights[size]} ${className}`}
    />
  );
}
