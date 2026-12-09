"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./tapscene.module.css";
import arcade from "./arcade.module.css";

const W = 800;
const H = 602;
const PHOTO = "/games/standin-couple.jpg";
const PHOTO_CUT = "/games/tap-photo-cut.png";
const PIXEL_CUT = "/games/tap-pixel-cut.png";
const GOLF_BG = "/games/tap-golf-bg.png";
const CLIP = "/games/tap-teeoff.mp4";
const CLIP_POSTER = "/games/tap-teeoff-poster.png";

// Where the people sit inside the full photo (source is 1100 x 828).
const K = W / 1100;
const START = { x: 142 * K, y: 17 * K, w: (984 - 142) * K, h: (803 - 17) * K };
// Where they stand on the tee once they step out of the photo.
const END_H = H * 0.6;
const END_Y = H * 0.95 - END_H;

// Timeline in milliseconds after the tap.
const T_LIFT_A = 500;
const T_LIFT_B = 1800;
const T_PIX_B = 3400;
const T_SNAP_A = 3000;
const T_SNAP_B = 3600;
const T_READY = 3600;
const T_CLIP = 4600;

type Phase = "idle" | "running" | "clip" | "done";

function clamp(n: number, a: number, b: number) {
  return Math.min(b, Math.max(a, n));
}
function ease(t: number) {
  return t * t * (3 - 2 * t);
}

type Ctx = AudioContext;

// Small synth. Everything is made in code, so there are no sound files to load.
function makeSynth(ac: Ctx) {
  const master = ac.createGain();
  master.gain.value = 0.9;
  master.connect(ac.destination);
  const noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

  function tone(at: number, freq: number, dur: number, type: OscillatorType, gain: number, slideTo?: number) {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g);
    g.connect(master);
    o.start(at);
    o.stop(at + dur + 0.02);
  }
  function noise(at: number, dur: number, gain: number, f0: number, f1: number, q = 1, kind: BiquadFilterType = "bandpass") {
    const s = ac.createBufferSource();
    s.buffer = noiseBuf;
    const f = ac.createBiquadFilter();
    f.type = kind;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, at);
    f.frequency.exponentialRampToValueAtTime(f1, at + dur);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(gain, at + Math.min(0.05, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    s.connect(f);
    f.connect(g);
    g.connect(master);
    s.start(at);
    s.stop(at + dur + 0.05);
  }

  return {
    // Whole power-up and transition, scheduled from the tap.
    sequence(t0: number) {
      // CRT thump and click
      tone(t0, 60, 0.35, "sine", 0.5, 200);
      noise(t0, 0.08, 0.35, 3000, 800, 0.7);
      // boot arpeggio
      [262, 330, 392, 523].forEach((f, i) => tone(t0 + 0.22 + i * 0.09, f, 0.12, "square", 0.09));
      // people lift out of the photo
      noise(t0 + T_LIFT_A / 1000, 1.1, 0.16, 400, 2600, 1.5);
      tone(t0 + T_LIFT_A / 1000, 220, 1.0, "triangle", 0.1, 880);
      // pixelating ticks
      for (let k = 0; k < 13; k++) tone(t0 + T_LIFT_B / 1000 + k * 0.12, 220 + k * 45, 0.05, "triangle", 0.07);
      // snap into pixel art
      tone(t0 + T_SNAP_A / 1000, 300, 0.25, "square", 0.1, 1300);
      // ready jingle
      [392, 523, 659, 784].forEach((f, i) => tone(t0 + T_READY / 1000 + i * 0.11, f, 0.16, "square", 0.1));
    },
    // The real swing, the ball strike, then the crowd.
    teeOff(t0: number) {
      noise(t0 + 2.2, 0.35, 0.28, 500, 3200, 1.2);
      noise(t0 + 2.82, 0.1, 0.5, 2500, 500, 0.8);
      tone(t0 + 2.82, 190, 0.1, "triangle", 0.35, 90);
      // crowd roar and claps
      noise(t0 + 5.1, 1.8, 0.22, 900, 1600, 0.6);
      for (let i = 0; i < 26; i++) noise(t0 + 5.2 + Math.random() * 1.5, 0.04, 0.2, 2200, 1800, 0.5);
      [523, 659, 784, 1047].forEach((f, i) => tone(t0 + 5.1 + i * 0.1, f, 0.2, "square", 0.08));
    },
    close() {
      void ac.close().catch(() => {});
    },
  };
}

export default function TapScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgs = useRef<{ photo?: HTMLImageElement; pcut?: HTMLImageElement; xcut?: HTMLImageElement; bg?: HTMLImageElement }>({});
  const phaseRef = useRef<Phase>("idle");
  const rafRef = useRef(0);
  const startRef = useRef(0);
  const synthRef = useRef<ReturnType<typeof makeSynth> | null>(null);
  const timers = useRef<number[]>([]);
  const small = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [loaded, setLoaded] = useState(false);

  const setPh = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  }, []);

  // Load the pictures once.
  useEffect(() => {
    let alive = true;
    const srcs: [keyof typeof imgs.current, string][] = [
      ["photo", PHOTO],
      ["pcut", PHOTO_CUT],
      ["xcut", PIXEL_CUT],
      ["bg", GOLF_BG],
    ];
    let left = srcs.length;
    for (const [key, src] of srcs) {
      const im = new Image();
      im.onload = () => {
        imgs.current[key] = im;
        left -= 1;
        if (left === 0 && alive) {
          setLoaded(true);
        }
      };
      im.src = src;
    }
    return () => {
      alive = false;
    };
  }, []);

  const drawFrame = useCallback((ms: number) => {
    const canvas = canvasRef.current;
    const { photo, pcut, xcut, bg } = imgs.current;
    if (!canvas || !photo || !pcut || !xcut || !bg) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.imageSmoothingEnabled = true;
    ctx.clearRect(0, 0, W, H);

    // 1. the pixel golf course sits underneath
    ctx.drawImage(bg, 0, 0, W, H);
    // 2. the photo fades out over it
    const lift = ease(clamp((ms - T_LIFT_A) / (T_LIFT_B - T_LIFT_A), 0, 1));
    ctx.globalAlpha = 1 - lift;
    ctx.drawImage(photo, 0, 0, W, H);
    ctx.globalAlpha = 1;

    // 3. the people, lifted out of the photo
    const endW_photo = END_H * (640 / 597);
    const endW_pixel = END_H * (640 / 556);
    const endPhoto = { x: (W - endW_photo) / 2, y: END_Y, w: endW_photo, h: END_H };
    const endPixel = { x: (W - endW_pixel) / 2, y: END_Y, w: endW_pixel, h: END_H };
    const cur = {
      x: START.x + (endPhoto.x - START.x) * lift,
      y: START.y + (endPhoto.y - START.y) * lift,
      w: START.w + (endPhoto.w - START.w) * lift,
      h: START.h + (endPhoto.h - START.h) * lift,
    };

    const pixT = ease(clamp((ms - T_LIFT_B) / (T_PIX_B - T_LIFT_B), 0, 1));
    const block = Math.max(1, Math.round(1 + pixT * 15));
    const snap = ease(clamp((ms - T_SNAP_A) / (T_SNAP_B - T_SNAP_A), 0, 1));

    // glow while they lift
    const glow = ms > T_LIFT_A ? Math.max(0, 1 - Math.abs(lift - 0.5) * 2) : ms > 0 ? 0.0 : 0;
    ctx.shadowColor = "rgba(255,255,255,0.9)";
    ctx.shadowBlur = 26 * glow;

    // bounce when the pixel art lands
    const pop = ms > T_SNAP_B ? Math.sin(clamp((ms - T_SNAP_B) / 380, 0, 1) * Math.PI) * 0.06 : 0;

    if (snap < 1) {
      ctx.globalAlpha = 1 - snap;
      if (block === 1) {
        ctx.drawImage(pcut, cur.x, cur.y, cur.w, cur.h);
      } else {
        let sc = small.current;
        if (!sc) {
          sc = document.createElement("canvas");
          small.current = sc;
        }
        const sw = Math.max(6, Math.ceil(cur.w / block));
        const sh = Math.max(6, Math.ceil(cur.h / block));
        sc.width = sw;
        sc.height = sh;
        const sctx = sc.getContext("2d");
        if (sctx) {
          sctx.imageSmoothingEnabled = true;
          sctx.clearRect(0, 0, sw, sh);
          sctx.drawImage(pcut, 0, 0, sw, sh);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(sc, 0, 0, sw, sh, cur.x, cur.y, cur.w, cur.h);
          ctx.imageSmoothingEnabled = true;
        }
      }
      ctx.globalAlpha = 1;
    }
    ctx.shadowBlur = 0;
    if (snap > 0) {
      ctx.globalAlpha = snap;
      ctx.imageSmoothingEnabled = false;
      const s = 1 + pop;
      const w = endPixel.w * s;
      const h = endPixel.h * s;
      ctx.drawImage(xcut, endPixel.x - (w - endPixel.w) / 2, endPixel.y - (h - endPixel.h), w, h);
      ctx.imageSmoothingEnabled = true;
      ctx.globalAlpha = 1;
    }

    // flash and CRT power-on at the start
    if (ms >= 0 && ms < 420) {
      const f = 1 - ms / 420;
      ctx.fillStyle = `rgba(255,255,255,${0.85 * f * f})`;
      ctx.fillRect(0, 0, W, H);
      // squeeze open from a line, like a tube warming up
      const open = clamp(ms / 260, 0, 1);
      const bar = (1 - open) * (H / 2);
      ctx.fillStyle = "#02030a";
      ctx.fillRect(0, 0, W, bar);
      ctx.fillRect(0, H - bar, W, bar);
    }
  }, []);

  // Draw the still photo as soon as everything is loaded.
  useEffect(() => {
    if (loaded) drawFrame(-1);
  }, [loaded, drawFrame]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const stopAll = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    clearTimers();
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    if (synthRef.current) {
      synthRef.current.close();
      synthRef.current = null;
    }
  }, []);

  useEffect(() => () => stopAll(), [stopAll]);

  const startRun = useCallback(() => {
    if (!loaded) return;
    stopAll();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Audio must start inside the tap.
    let ac: AudioContext | null = null;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) ac = new AC();
    } catch {
      ac = null;
    }
    if (ac) {
      void ac.resume().catch(() => {});
      synthRef.current = makeSynth(ac);
    }
    const base = ac ? ac.currentTime + 0.05 : 0;

    const playClip = () => {
      setPh("clip");
      setLabel("");
      const v = videoRef.current;
      if (!v) return;
      v.currentTime = 0;
      const p = v.play();
      const at = ac ? ac.currentTime + 0.05 : 0;
      if (synthRef.current && ac) synthRef.current.teeOff(at);
      if (p && typeof p.catch === "function") p.catch(() => {});
      const endT = window.setTimeout(() => {
        setPh("done");
        setLabel("NICE SHOT!");
      }, 6600);
      timers.current.push(endT);
    };

    if (reduce) {
      drawFrame(T_CLIP);
      playClip();
      return;
    }

    setPh("running");
    setLabel("POWERING UP...");
    if (synthRef.current) synthRef.current.sequence(base);
    startRef.current = performance.now();
    const tick = () => {
      const ms = performance.now() - startRef.current;
      drawFrame(ms);
      if (ms > T_READY - 50) setLabel("READY!");
      if (ms >= T_CLIP) {
        playClip();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [loaded, drawFrame, setPh, stopAll]);

  const reset = useCallback(() => {
    stopAll();
    setPh("idle");
    setLabel("");
    drawFrame(-1);
  }, [drawFrame, setPh, stopAll]);

  function onTap() {
    if (phaseRef.current === "idle") startRun();
    else if (phaseRef.current === "done") reset();
  }

  const showVideo = phase === "clip" || phase === "done";

  return (
    <section className={styles.wrap} aria-label="Tap the photo to see it become a game">
      <div className={arcade.gHead}>
        <h2 className={arcade.gTitle}>TRY IT. TAP THE PHOTO.</h2>
        <p className={arcade.gSub}>Watch your people step out of the picture and into the game.</p>
      </div>
      <div
        className={`${styles.stage} ${phase === "idle" ? styles.ready : ""}`}
        role="button"
        tabIndex={0}
        aria-label={phase === "idle" ? "Tap to turn this photo into a game" : phase === "done" ? "Tap to replay" : "Playing"}
        onClick={onTap}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onTap();
          }
        }}
      >
        <canvas ref={canvasRef} width={W} height={H} className={styles.canvas} />
        <video
          ref={videoRef}
          className={`${styles.video} ${showVideo ? styles.videoOn : ""}`}
          src={CLIP}
          poster={CLIP_POSTER}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className={styles.scan} aria-hidden="true" />
        {phase === "idle" ? <div className={styles.badge}>TAP TO POWER UP</div> : null}
        {label ? <div className={`${styles.label} ${phase === "done" ? styles.labelDone : ""}`}>{label}</div> : null}
        {phase === "done" ? <div className={styles.replay}>TAP TO REPLAY</div> : null}
      </div>
    </section>
  );
}
