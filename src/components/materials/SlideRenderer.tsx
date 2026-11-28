import type { FlatSlide } from "@/types/presentation";
import { AgendaSlide, ChapterCoverSlide, ClosingSlide, ConclusionSlide, OpeningSlide } from "./CoverSlides";
import {
  DocumentSlide,
  DoDontSlide,
  FlowSlide,
  PointsSlide,
  StatementSlide,
  StepsSlide,
  TableSlide,
  TwoColumnSlide,
} from "./ContentSlides";
import { StructureSlide, TimelineSlide, VotingSlide } from "./DiagramSlides";
import { DialogSlide, InterruptionOverviewSlide, InterruptionSlide, TermsSlide } from "./TermSlides";
import { VideoSlide } from "./VideoSlide";
import { GavelSlide, GavelTechniqueSlide } from "./GavelSlide";

/** Memilih tampilan slide sesuai jenis kontennya */
export function SlideRenderer({ slide }: { slide: FlatSlide }) {
  const c = slide.content;
  switch (c.type) {
    case "opening":
      return <OpeningSlide slide={c} />;
    case "agenda":
      return <AgendaSlide slide={c} />;
    case "chapterCover":
      return <ChapterCoverSlide slide={c} chapter={slide.chapter} />;
    case "statement":
      return <StatementSlide slide={c} />;
    case "points":
      return <PointsSlide slide={c} />;
    case "twoColumn":
      return <TwoColumnSlide slide={c} />;
    case "timeline":
      return <TimelineSlide slide={c} />;
    case "steps":
      return <StepsSlide slide={c} />;
    case "flow":
      return <FlowSlide slide={c} />;
    case "terms":
      return <TermsSlide slide={c} />;
    case "interruptionOverview":
      return <InterruptionOverviewSlide slide={c} />;
    case "interruption":
      return <InterruptionSlide slide={c} />;
    case "table":
      return <TableSlide slide={c} />;
    case "structure":
      return <StructureSlide slide={c} />;
    case "doDont":
      return <DoDontSlide slide={c} />;
    case "document":
      return <DocumentSlide slide={c} />;
    case "voting":
      return <VotingSlide slide={c} />;
    case "dialog":
      return <DialogSlide slide={c} />;
    case "gavel":
      return <GavelSlide slide={c} />;
    case "gavelTechnique":
      return <GavelTechniqueSlide slide={c} />;
    case "videos":
      return <VideoSlide slide={c} />;
    case "conclusion":
      return <ConclusionSlide slide={c} />;
    case "closing":
      return <ClosingSlide slide={c} />;
  }
}
