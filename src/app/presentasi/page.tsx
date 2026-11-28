import type { Metadata } from "next";
import { Suspense } from "react";
import { PresentationShell } from "@/components/presentation/PresentationShell";

export const metadata: Metadata = {
  title: "Presentasi · Materi Persidangan HmI",
};

export default function PresentasiPage() {
  return (
    <Suspense fallback={<div className="h-dvh bg-paper" />}>
      <PresentationShell />
    </Suspense>
  );
}
