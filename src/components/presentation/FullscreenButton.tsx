"use client";

import { useEffect, useState } from "react";
import { Maximize, Minimize } from "lucide-react";

export function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(Boolean(document.fullscreenEnabled));
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggle = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Browser menolak (misalnya tanpa interaksi pengguna); abaikan saja.
    }
  };

  const label = !supported
    ? "Layar penuh tidak didukung browser ini"
    : isFullscreen
      ? "Keluar dari layar penuh"
      : "Layar penuh";

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!supported}
      aria-label={label}
      title={`${label} (F)`}
      className="flex h-11 w-11 items-center justify-center text-paper transition hover:bg-paper/10 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {isFullscreen ? <Minimize className="h-5 w-5" aria-hidden="true" /> : <Maximize className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}

export function toggleFullscreen() {
  if (!document.fullscreenEnabled) return;
  if (document.fullscreenElement) {
    void document.exitFullscreen().catch(() => {});
  } else {
    void document.documentElement.requestFullscreen().catch(() => {});
  }
}
