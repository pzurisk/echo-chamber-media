"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./retrotv.module.css";

type Props = {
  src: string | null;
  poster?: string;
};

// A chunky retro TV. The ad plays on the screen once the TV scrolls into view.
export default function RetroTV({ src, poster }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [sound, setSound] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const v = videoRef.current;
          if (e.isIntersecting) {
            setOn(true);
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
    if (next) {
      v.currentTime = 0;
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
    setSound(next);
  }

  return (
    <div className={styles.set} ref={wrapRef}>
      <div className={styles.antenna} aria-hidden="true">
        <span className={styles.rabbitL} />
        <span className={styles.rabbitR} />
      </div>
      <div className={styles.cabinet}>
        <div className={styles.bezel}>
          <div className={`${styles.glass} ${on ? styles.powerOn : styles.powerOff}`}>
            {src ? (
              <video
                ref={videoRef}
                className={styles.video}
                src={src}
                poster={poster}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Golf game demo ad"
              />
            ) : (
              <div className={styles.tape} role="img" aria-label="Demo tape loading">
                <span className={styles.tapeTitle}>DEMO TAPE LOADING</span>
              </div>
            )}
            <div className={styles.scan} aria-hidden="true" />
            <div className={styles.shine} aria-hidden="true" />
          </div>
        </div>
        <div className={styles.side} aria-hidden="true">
          <div className={styles.dial}>
            <span className={styles.tick} />
          </div>
          <div className={`${styles.dial} ${styles.dialTwo}`}>
            <span className={styles.tick} />
          </div>
          <div className={styles.grille}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className={`${styles.led} ${on ? styles.ledOn : ""}`} />
        </div>
      </div>
      <div className={styles.feet} aria-hidden="true">
        <span />
        <span />
      </div>
      {src ? (
        <button type="button" className={styles.sound} onClick={toggleSound} aria-pressed={sound}>
          {sound ? "SOUND OFF" : "SOUND ON"}
        </button>
      ) : null}
    </div>
  );
}
