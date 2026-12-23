"use client";

import { useEffect, useRef, useState } from "react";
import Backdrop from "./Backdrop";
import type { Film } from "@/lib/films";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

// One film per screen. "Watch it" plays the film in place. Without JavaScript it opens YouTube or the video file.
export default function FilmScreen({ film }: { film: Film }) {
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const watchRef = useRef<HTMLAnchorElement>(null);
  const wasPlaying = useRef(false);

  useEffect(() => {
    if (playing) {
      wasPlaying.current = true;
      sectionRef.current?.scrollIntoView({ block: "start" });
      closeRef.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasPlaying.current) watchRef.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <section ref={sectionRef} aria-label={film.title} className="relative flex min-h-screen items-end overflow-hidden bg-black pt-20 supports-[height:100svh]:min-h-[100svh]">
      {playing ? (
        <div className="absolute inset-0 flex flex-col bg-black pt-[72px]">
          {film.id ? (
            <iframe
              src={`https://www.youtube.com/embed/${film.id}?autoplay=1&rel=0`}
              title={film.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="min-h-0 w-full flex-1"
            />
          ) : (
            <video src={film.file} title={film.title} controls autoPlay playsInline className="min-h-0 w-full flex-1 bg-black object-contain" />
          )}
          <button ref={closeRef} type="button" onClick={() => setPlaying(false)} className="h-14 font-body text-base font-semibold text-[#F5F1EA] hover:text-brand-orange">
            Close film
          </button>
        </div>
      ) : (
        <>
          <Backdrop slug={film.slug} />
          <div className="relative w-full px-4 pb-10 md:px-[4vw] md:pb-[7vh] short:pb-5">
            <p className="font-body text-base font-semibold">{film.kind}</p>
            <h2 className="mt-2 text-balance font-heading text-[clamp(36px,min(8vw,15vh),124px)] leading-[1.02]">{film.title}</h2>
            <p className="mt-4 max-w-[52ch] short:mt-2 short:max-w-[80ch] short:text-base font-body text-[17px] leading-[1.6] md:text-xl">{film.text}</p>
            <p className="mt-2.5 font-body text-[17px] font-semibold text-brand-orange">{film.role}</p>
            <div className="mt-6 short:mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                ref={watchRef}
                href={film.id ? `https://youtu.be/${film.id}` : film.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${film.title}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey) return;
                  e.preventDefault();
                  (window as GtagWindow).gtag?.("event", "film_play", { event_category: "engagement", event_label: film.slug, value: 1 });
                  setPlaying(true);
                }}
                className="inline-flex h-12 items-center border-2 border-[#F5F1EA]/60 bg-black/40 px-6 font-body text-base font-semibold transition-colors hover:bg-[#F5F1EA] hover:text-[#14110C]"
              >
                Watch it
              </a>
              {film.instagram && (
                <a
                  href={film.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => (window as GtagWindow).gtag?.("event", "film_instagram", { event_category: "engagement", event_label: film.slug, value: 1 })}
                  className="inline-flex h-12 items-center font-body text-base font-semibold underline underline-offset-4 transition-colors hover:text-brand-orange"
                >
                  See it on Instagram
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
