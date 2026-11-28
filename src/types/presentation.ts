import type { IconName } from "@/components/ui/Icon";

export type Level = "Dasar" | "Menengah" | "Lanjutan";

export interface PointItem {
  icon?: IconName;
  title: string;
  text: string;
}

export interface StepItem {
  title: string;
  text: string;
  example?: string;
}

export interface TimelineStep {
  title: string;
  text: string;
  /** indeks fase pada `phases` */
  phase: number;
}

export interface TermItem {
  term: string;
  icon: IconName;
  definition: string;
}

export type DialogRole = "chair" | "secretary" | "participant" | "narrator";

export interface DialogLine {
  speaker: string;
  role: DialogRole;
  /** bagian kalimat yang disorot, misalnya "Interupsi, Pimpinan!" */
  highlight?: string;
  text: string;
}

export interface VoteOption {
  label: string;
  votes: number;
  /** pilihan pemenang ditandai */
  winner?: boolean;
}

export interface VideoRef {
  /** ID video YouTube (bagian setelah watch?v=) */
  id: string;
  title: string;
  channel: string;
  /** Hal yang perlu diamati peserta saat menonton */
  watchFor: string;
}

interface BaseSlide {
  /** label kecil di atas judul (label selotip) */
  kicker?: string;
  title: string;
}

export type SlideContent =
  | (BaseSlide & { type: "opening"; subtitle: string; description: string })
  | (BaseSlide & { type: "agenda" })
  | (BaseSlide & { type: "chapterCover"; summary: string; topics: string[] })
  | (BaseSlide & {
      type: "statement";
      statement: string;
      points?: string[];
      note?: string;
      icon?: IconName;
    })
  | (BaseSlide & { type: "points"; lead?: string; columns?: 2 | 3; points: PointItem[] })
  | (BaseSlide & {
      type: "twoColumn";
      lead?: string;
      theoryTitle: string;
      theory: string[];
      practiceTitle: string;
      practice: string[];
      practiceNote?: string;
    })
  | (BaseSlide & {
      type: "timeline";
      phases: string[];
      steps: TimelineStep[];
      note?: string;
    })
  | (BaseSlide & { type: "steps"; lead?: string; steps: StepItem[]; startAt?: number })
  | (BaseSlide & {
      type: "flow";
      lead?: string;
      /** label di atas tiap kotak, default "Langkah" */
      nodeLabel?: string;
      nodes: StepItem[];
      example?: string;
      exampleTitle?: string;
    })
  | (BaseSlide & { type: "terms"; terms: TermItem[]; counter?: string })
  | (BaseSlide & {
      type: "interruptionOverview";
      items: { code: string; name: string; text: string }[];
      rule: string;
    })
  | (BaseSlide & {
      type: "interruption";
      code: string;
      name: string;
      definition: string;
      purpose: string;
      when: string;
      example: string;
      tip: string;
    })
  | (BaseSlide & { type: "table"; lead?: string; columns: string[]; rows: string[][] })
  | (BaseSlide & {
      type: "structure";
      lead?: string;
      head: { title: string; text: string };
      side: { title: string; text: string }[];
      base: { title: string; text: string; rights: string }[];
    })
  | (BaseSlide & {
      type: "doDont";
      lead?: string;
      rows: { dont: string; do: string }[];
    })
  | (BaseSlide & {
      type: "document";
      lead?: string;
      documentTitle: string;
      sections: { label: string; lines: string[] }[];
      explanation: string[];
    })
  | (BaseSlide & {
      type: "voting";
      lead?: string;
      totalVoters: number;
      options: VoteOption[];
      notes: string[];
    })
  | (BaseSlide & {
      type: "dialog";
      scenario: string;
      context: { label: string; value: string }[];
      lines: DialogLine[];
      gavel?: string;
    })
  | (BaseSlide & {
      type: "videos";
      /** good = contoh baik, bad = contoh tidak baik, case = studi kasus untuk didiskusikan */
      tone: "good" | "bad" | "case";
      lead?: string;
      videos: VideoRef[];
      pointsTitle: string;
      points: string[];
    })
  | (BaseSlide & {
      type: "gavel";
      lead?: string;
      knocks: {
        times: number;
        /** true = ketukan tidak beraturan (cepat & berulang), mis. untuk menertibkan forum */
        irregular?: boolean;
        title: string;
        uses: string[];
        example: string;
      }[];
      note?: string;
    })
  | (BaseSlide & {
      type: "gavelTechnique";
      lead?: string;
      height: string;
      angle: string;
      steps: string[];
    })
  | (BaseSlide & { type: "conclusion"; points: PointItem[] })
  | (BaseSlide & { type: "closing"; quote: string });

export type SlideType = SlideContent["type"];

export interface Chapter {
  id: string;
  number: string;
  title: string;
  level: Level;
  summary: string;
  slides: SlideContent[];
}

/** Slide yang sudah diratakan untuk presentasi */
export interface FlatSlide {
  index: number;
  chapter?: Pick<Chapter, "id" | "number" | "title" | "level">;
  content: SlideContent;
}
