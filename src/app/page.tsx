import { AboutSection } from "@/components/landing/AboutSection";
import { ChapterGrid } from "@/components/landing/ChapterGrid";
import { Hero } from "@/components/landing/Hero";
import { PresentationCta } from "@/components/landing/PresentationCta";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { TermMarquee } from "@/components/landing/TermMarquee";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TermMarquee />
        <AboutSection />
        <ChapterGrid />
        <PresentationCta />
        <TermMarquee variant="slogans" />
      </main>
      <SiteFooter />
    </>
  );
}
