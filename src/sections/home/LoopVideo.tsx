"use client";

import { useEffect, useRef } from "react";
import { TALL_QUERY } from "@/lib/films";

// Silent background loop. Loads and plays only while on screen, and stays a still
// picture for visitors who prefer reduced motion or are saving data.
export default function LoopVideo({ src, tallSrc, className = "" }: { src: string; tallSrc?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (tallSrc && window.matchMedia(TALL_QUERY).matches) v.src = tallSrc;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [tallSrc]);

  return (
    <video ref={ref} src={src} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" className={className} />
  );
}
