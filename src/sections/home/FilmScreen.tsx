"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LoopVideo from "./LoopVideo";
import type { Film } from "@/lib/films";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

// One film per screen. "Watch it" plays the film in place. Without JavaScript it opens YouTube or the video file.
export default function FilmScreen({ film }: { film: Film }) {
  const [playing, setPlaying] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const watchRef = useRef<HTMLAnchorElement>(null);
  const wasPlaying = useRef(false);

  useEffect(() => {
    if (playing) {
      wasPlaying.current = true;
      closeRef.current?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    if (wasPlaying.current) watchRef.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <section aria-label={film.title} className="relative flex h-screen min-h-[560px] items-end overflow-hidden bg-black supports-[height:100svh]:h-[100svh]">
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
          <Image src={`/home/${film.slug}.jpg`} alt="" fill sizes="100vw" className={`object-cover ${film.tall ? "max-md:hidden" : ""}`} />
          {film.tall && <Image src={`/home/${film.slug}-tall.jpg`} alt="" fill sizes="100vw" className="object-cover md:hidden" />}
          <LoopVideo src={`/home/${film.slug}.mp4`} tallSrc={film.tall ? `/home/${film.slug}-tall.mp4` : undefined} className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-black/85" />
          <div className="relative w-full px-4 pb-10 md:px-[4vw] md:pb-[7vh]">
            <p className="font-body text-base font-semibold">{film.kind}</p>
            <h2 className="mt-2 text-balance font-heading text-[clamp(40px,8vw,124px)] leading-[1.02]">{film.title}</h2>
            <p className="mt-4 max-w-[52ch] font-body text-[17px] leading-[1.6] md:text-xl">{film.text}</p>
            <p className="mt-2.5 font-body text-[17px] font-semibold text-brand-orange">{film.role}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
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
