"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./pixelscroll.module.css";

const IMG = "/games/standin-couple.jpg";

// What the pitch says as the photo turns into game art. The stand-in picture is swapped for the real customer photo on each order.
const STEPS = [
  { upTo: 0.2, kicker: "STEP 1", line: "START WITH A PHOTO." },
  { upTo: 0.45, kicker: "STEP 2", line: "WE TURN IT INTO PIXEL ART." },
  { upTo: 0.65, kicker: "YOUR PEOPLE", line: "PARTNER. FRIENDS. FAMILY." },
  { upTo: 0.82, kicker: "YOUR PETS", line: "THE DOG GETS A STARRING ROLE." },
  { upTo: 1.01, kicker: "YOUR BUSINESS", line: "EVEN YOUR SHOP, ON SCREEN." },
];

const GENRES = ["GOLF", "BOXING", "ADVENTURE", "PUZZLE", "ANYTHING"];

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}

export default function PixelScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = IMG;
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    return () => {
      img.onload = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!section || !canvas || !img) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 640;
    const H = Math.round((W * img.height) / img.width);
    canvas.width = W;
    canvas.height = H;
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d");
    if (!sctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastKey = "";

    function draw(p: number) {
      // p 0..1 over the whole section. Pixelation runs over the first 60%.
      const t = clamp(p / 0.6, 0, 1);
      const eased = t * t * (3 - 2 * t);
      // block size from 1 (photo) up to 14 (chunky pixels)
      const block = Math.max(1, Math.round(1 + eased * 13));
      // colors per channel from 256 down to 5
      const levels = Math.max(5, Math.round(256 - eased * 251));
      const sw = Math.max(8, Math.floor(W / block));
      const sh = Math.max(8, Math.floor(H / block));
      const key = `${sw}x${sh}x${levels}`;
      if (key === lastKey) return;
      lastKey = key;
      small.width = sw;
      small.height = sh;
      sctx!.imageSmoothingEnabled = true;
      sctx!.drawImage(img!, 0, 0, sw, sh);
      if (levels < 256) {
        const data = sctx!.getImageData(0, 0, sw, sh);
        const d = data.data;
        const step = 255 / (levels - 1);
        for (let i = 0; i < d.length; i += 4) {
          d[i] = Math.round(d[i] / step) * step;
          d[i + 1] = Math.round(d[i + 1] / step) * step;
          d[i + 2] = Math.round(d[i + 2] / step) * step;
        }
        sctx!.putImageData(data, 0, 0);
      }
      ctx!.imageSmoothingEnabled = block === 1;
      ctx!.drawImage(small, 0, 0, sw, sh, 0, 0, W, H);
    }

    function progress() {
      const r = section!.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total <= 0 ? 1 : clamp(-r.top / total, 0, 1);
    }

    function frame() {
      raf = 0;
      const p = reduce ? 1 : progress();
      draw(p);
      const idx = STEPS.findIndex((s) => p < s.upTo);
      setStep(idx === -1 ? STEPS.length - 1 : idx);
    }
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ready]);

  const cur = STEPS[step];

  return (
    <section ref={sectionRef} className={styles.track} aria-label="How your photo becomes a game">
      <div className={styles.stick}>
        <div className={styles.inner}>
          <div className={styles.frame}>
            <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label="A couple and their dog turning from a photo into pixel art" />
            <div className={styles.scan} aria-hidden="true" />
          </div>
          <div className={styles.copy} aria-live="polite">
            <div className={styles.kicker}>{cur.kicker}</div>
            <div className={styles.line}>{cur.line}</div>
            <div className={styles.genres} aria-label="Game types we can build">
              {GENRES.map((g) => (
                <span key={g} className={styles.chip}>
                  {g}
                </span>
              ))}
            </div>
            <div className={styles.hint}>KEEP SCROLLING</div>
          </div>
        </div>
      </div>
    </section>
  );
}
