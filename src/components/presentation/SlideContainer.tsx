"use client";

import { useEffect, useRef } from "react";
import type { FlatSlide } from "@/types/presentation";
import { SlideRenderer } from "@/components/materials/SlideRenderer";

/** Area isi slide beserta transisi masuk antar-slide */
export function SlideContainer({ slide, direction }: { slide: FlatSlide; direction: "next" | "prev" }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [slide.index]);

  return (
    <main ref={scrollRef} className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-paper">
      <section
        key={slide.index}
        aria-roledescription="slide"
        aria-label={`Slide ${slide.index + 1}: ${slide.content.title}`}
        className={`min-h-full lg:h-full ${direction === "next" ? "slide-enter-next" : "slide-enter-prev"}`}
      >
        <SlideRenderer slide={slide} />
      </section>
    </main>
  );
}
