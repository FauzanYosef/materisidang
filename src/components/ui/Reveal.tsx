"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/** Hook: true saat elemen pertama kali masuk layar */
export function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/** Elemen yang muncul (naik + memudar) saat digulir ke layar */
export function Reveal({
  as: Tag = "div",
  i = 0,
  tilt = false,
  className = "",
  children,
}: {
  as?: ElementType;
  i?: number;
  tilt?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const { ref, visible } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      data-visible={visible}
      className={`reveal ${tilt ? "reveal-tilt" : ""} ${className}`}
      style={{ "--i": i } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Angka yang menghitung naik saat terlihat */
export function CountUp({ to, duration = 1200, className = "" }: { to: number; duration?: number; className?: string }) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.5);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * to));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setValue(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
