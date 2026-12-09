"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./pixelscroll.module.css";

const IMG = "/games/standin-couple.jpg";
const ART = "/games/couple-pixel.png";

// What the pitch says as the photo turns into game art. The stand-in picture is swapped for the real customer photo on each order.
const STEPS = [
  { upTo: 0.14, kicker: "STEP 1", line: "START WITH A PHOTO." },
  { upTo: 0.5, kicker: "STEP 2", line: "WE TURN IT INTO PIXEL ART." },
  { upTo: 0.68, kicker: "YOUR PEOPLE", line: "PARTNER. FRIENDS. FAMILY." },
  { upTo: 0.84, kicker: "YOUR PETS", line: "THE DOG GETS A STARRING ROLE." },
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
  const artRef = useRef<HTMLImageElement | null>(null);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    const art = new Image();
    let left = 2;
    const done = () => {
      left -= 1;
      if (left === 0 && alive) {
        imgRef.current = img;
        artRef.current = art;
        setReady(true);
      }
    };
    img.onload = done;
    art.onload = done;
    img.src = IMG;
    art.src = ART;
    return () => {
      alive = false;
      img.onload = null;
      art.onload = null;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const art = artRef.current;
    if (!section || !canvas || !img || !art) return;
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

    // The real pixel art, shrunk to chunky game resolution, then drawn back up with hard edges.
    const artSmall = document.createElement("canvas");
    const AW = 192;
    const AH = Math.round((AW * art.height) / art.width);
    artSmall.width = AW;
    artSmall.height = AH;
    const actx = artSmall.getContext("2d");
    if (!actx) return;
    actx.imageSmoothingEnabled = true;
    actx.drawImage(art, 0, 0, AW, AH);

    function draw(p: number) {
      // 0 to 0.12 photo. 0.12 to 0.42 the photo breaks into blocks. 0.38 to 0.55 it snaps to the finished pixel art.
      const t = clamp((p - 0.12) / 0.3, 0, 1);
      const eased = t * t * (3 - 2 * t);
      const block = Math.max(1, Math.round(1 + eased * 17));
      const fade = clamp((p - 0.38) / 0.17, 0, 1);
      const sw = Math.max(8, Math.floor(W / block));
      const sh = Math.max(8, Math.floor(H / block));
      const key = `${sw}x${sh}x${Math.round(fade * 40)}`;
      if (key === lastKey) return;
      lastKey = key;
      small.width = sw;
      small.height = sh;
      sctx!.imageSmoothingEnabled = true;
      sctx!.drawImage(img!, 0, 0, sw, sh);
      ctx!.globalAlpha = 1;
      ctx!.imageSmoothingEnabled = block === 1;
      ctx!.drawImage(small, 0, 0, sw, sh, 0, 0, W, H);
      if (fade > 0) {
        ctx!.globalAlpha = fade;
        ctx!.imageSmoothingEnabled = false;
        ctx!.drawImage(artSmall, 0, 0, AW, AH, 0, 0, W, H);
        ctx!.globalAlpha = 1;
      }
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
