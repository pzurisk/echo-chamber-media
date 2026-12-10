"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./retrotv.module.css";

export type Slide = { src: string; alt: string };

type Props = {
  src: string | null;
  poster?: string;
  playUrl?: string;
  /** Screens that cycle on the glass for games with no video. */
  slides?: Slide[];
  /** Nothing in the console: show the attract screen. */
  idle?: boolean;
  /** Names the picture for screen readers. */
  title?: string;
  /** Key hint under the TV while the game runs. Defaults to the golf keys. */
  keys?: string;
  /** Game name for the iframe label. */
  gameName?: string;
};

// Real screens from a game that has no clip yet, cycling like a demo reel.
function Slides({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), 2800);
    return () => clearInterval(t);
  }, [slides]);
  return (
    <div className={styles.slides}>
      {slides.map((sl, k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={sl.src} className={`${styles.slide} ${k === i ? styles.slideOn : ""}`} src={sl.src} alt={k === i ? sl.alt : ""} />
      ))}
    </div>
  );
}

// A retro wood-panel TV. The ad plays on the screen once the TV scrolls into view.
export default function RetroTV({ src, poster, playUrl, slides, idle, title = "Game demo", keys = "ARROWS AIM · SPACE SWING · Q/E CLUB · Z/C STANCE · X BACK", gameName = "THE GOLF GAME" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playingRef = useRef(false);
  const [on, setOn] = useState(false);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [full, setFull] = useState(false);
  const [boot, setBoot] = useState(!idle);       // a short burst of static each time a cartridge goes in

  useEffect(() => {
    if (!boot) return;
    const t = setTimeout(() => setBoot(false), 850);
    return () => clearTimeout(t);
  }, [boot]);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  function startGame() {
    const v = videoRef.current;
    if (v) v.pause();
    // Phones and tablets: the game opens in its own tab. Inside this page an iPhone ran out of memory and stalled on loading.
    if (playUrl && typeof window !== "undefined" && window.matchMedia("(pointer: coarse), (max-width: 760px)").matches) {
      const tab = window.open(playUrl, "_blank");
      if (tab) tab.opener = null;
      else window.location.assign(playUrl);
      if (v) {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      return;
    }
    setPlaying(true);
  }

  function stopGame() {
    setPlaying(false);
    setFull(false);
    const v = videoRef.current;
    if (v) {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  useEffect(() => {
    if (!full) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [full]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = videoRef.current;
          if (e.isIntersecting) {
            setOn(true);
            if (playingRef.current) continue;
            if (v) {
              const p = v.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            }
          } else if (v) {
            v.pause();
          }
        }
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function toggleSound() {
    const v = videoRef.current;
    if (!v) return;
    const next = !sound;
    v.muted = !next;
    v.volume = 1;
    if (next) {
      v.currentTime = 0;
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    setSound(next);
  }

  return (
    <div className={styles.set} ref={wrapRef}>
      <div className={styles.stage}>
        <div className={`${styles.screen} ${on ? styles.powerOn : styles.powerOff} ${playing && !full ? styles.curved : ""}`}>
          {idle ? (
            <div className={styles.attract}>
              <span className={styles.attractText}>INSERT A CARTRIDGE</span>
              <span className={styles.attractSub}>TAP ONE BELOW</span>
            </div>
          ) : src ? (
            <video
              ref={videoRef}
              className={styles.video}
              src={src}
              poster={poster}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={title}
            />
          ) : slides && slides.length ? (
            <Slides slides={slides} />
          ) : (
            <div className={styles.tape} role="img" aria-label="Demo tape loading">
              <span className={styles.tapeTitle}>DEMO TAPE LOADING</span>
            </div>
          )}
          {boot ? <div className={styles.noise} aria-hidden="true" /> : null}
          {playUrl && !playing && (src || (slides && slides.length > 0)) && !idle ? (
            <button type="button" className={styles.start} onClick={startGame}>
              <span className={styles.startText}>PRESS START</span>
              <span className={styles.startSub}>TRY THE GAME</span>
            </button>
          ) : null}
          {playing && !full && playUrl ? (
            <iframe className={styles.game} src={`${playUrl}?tv=1`} title={`Play ${gameName}`} allow="autoplay; fullscreen" />
          ) : null}
          {!playing ? (
            <>
              <div className={styles.scan} aria-hidden="true" />
              <div className={styles.shine} aria-hidden="true" />
            </>
          ) : (
            <div className={styles.tube} aria-hidden="true" />
          )}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.frame} src="/games/tv-frame.png" alt="" aria-hidden="true" width={1000} height={813} />
      </div>
      {playing && !full ? (
        <p className={styles.keys}>{keys}</p>
      ) : null}
      {playing && !full ? (
        <button type="button" className={styles.sound} onClick={stopGame}>
          BACK TO THE AD
        </button>
      ) : null}
      {src && !playing && !idle ? (
        <button type="button" className={styles.sound} onClick={toggleSound} aria-pressed={sound}>
          {sound ? "SOUND OFF" : "SOUND ON"}
        </button>
      ) : null}
      {playing && full && playUrl ? (
        <div className={styles.overlay} role="dialog" aria-label={gameName}>
          <button type="button" className={styles.close} onClick={stopGame}>
            CLOSE
          </button>
          <iframe className={styles.overlayGame} src={playUrl} title={`Play ${gameName}`} allow="autoplay; fullscreen" />
        </div>
      ) : null}
    </div>
  );
}
