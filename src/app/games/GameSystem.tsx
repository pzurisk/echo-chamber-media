"use client";

import { useRef, useState } from "react";
import RetroTV, { type Slide } from "./RetroTV";
import styles from "./gamesystem.module.css";

type Game = {
  id: string;
  title: string;
  /** Short name on the cartridge. */
  cart: string;
  /** Sticker art on the cartridge, a real screen from the game. */
  art: string;
  /** Cartridge label stripe colour. */
  color: string;
  note: string;
  video?: { src: string; poster: string };
  playUrl?: string;
  /** Key hint shown under the TV while the game runs. */
  keys?: string;
  slides?: Slide[];
};

const GAMES: Game[] = [
  {
    id: "golf",
    title: "THE GOLF GAME",
    cart: "GOLF",
    art: "/games/shots/golf-tee.png",
    color: "#1fa24a",
    note: "Playable right here. Press start on the TV.",
    video: { src: "/games/golf-demo.mp4", poster: "/games/golf-demo-poster.png" },
    playUrl: "https://pzurisk.github.io/ecm-play/golf/",
  },
  {
    id: "loc",
    title: "LEGEND OF CHAD",
    cart: "LEGEND OF CHAD",
    art: "/games/shots/loc-pond.png",
    color: "#d8452f",
    note: "Playable right here. Press start on the TV. A short slice: the yard, Nancy's shop, and the Vet's clinic.",
    playUrl: "https://pzurisk.github.io/ecm-play/legendofchad/",
    keys: "ARROWS MOVE · Z SWING · X ITEM · ENTER START",
    slides: [
      { src: "/games/shots/loc-clinic.png", alt: "Legend of Chad overworld with the vet clinic dog house" },
      { src: "/games/shots/loc-pond.png", alt: "Legend of Chad Squirrel Pond screen with a kiddie pool" },
      { src: "/games/shots/loc-vet.png", alt: "Legend of Chad boss fight against the Vet" },
      { src: "/games/shots/loc-desert.png", alt: "Legend of Chad desert screen with moles and cacti" },
      { src: "/games/shots/loc-menu.png", alt: "Legend of Chad inventory screen" },
    ],
  },
  {
    id: "sbn",
    title: "SUPER BOX NASTI",
    cart: "SUPER BOX NASTI",
    art: "/games/shots/sbn-kitchen.png",
    color: "#f08a1c",
    note: "Playable right here. Press start on the TV. A short slice of Level 1-1.",
    playUrl: "https://pzurisk.github.io/ecm-play/superboxnasti/",
    keys: "ARROWS MOVE · Z JUMP · X RUN · ENTER START",
    slides: [
      { src: "/games/shots/sbn-kitchen.png", alt: "Super Box Nasti kitchen level" },
      { src: "/games/shots/sbn-pool.png", alt: "Super Box Nasti underwater pool level" },
    ],
  },
  {
    id: "oil",
    title: "OIL SPILL",
    cart: "OIL SPILL",
    art: "/games/shots/oil-play.png",
    color: "#2fa3c9",
    note: "A match puzzle, first made for iPhone. Real screens from the game.",
    slides: [
      { src: "/games/shots/oil-title.png", alt: "Oil Spill title screen" },
      { src: "/games/shots/oil-play.png", alt: "Oil Spill puzzle board" },
    ],
  },
];

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function Cart({ g, className = "" }: { g: Game; className?: string }) {
  return (
    <span className={`${styles.cart} ${className}`} style={{ ["--stripe" as string]: g.color }}>
      <span className={styles.cartNotch} aria-hidden="true" />
      <span className={styles.cartLabel}>
        <span className={styles.cartArt} style={{ backgroundImage: `url(${g.art})` }} aria-hidden="true" />
        <span className={styles.cartName}>{g.cart}</span>
      </span>
      <span className={styles.cartRidges} aria-hidden="true" />
    </span>
  );
}

// The TV, a small game system in front of it, and a shelf of cartridges. Tap one and it slides into the console.
export default function GameSystem() {
  const [sel, setSel] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pushed, setPushed] = useState(false);
  const slotRef = useRef<HTMLSpanElement>(null);
  const cartRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const game = GAMES.find((g) => g.id === sel) ?? null;

  function eject() {
    if (busy || !sel) return;
    setPushed(false);
    setSel(null);
  }

  function insert(id: string) {
    if (busy || sel === id) return;
    const btn = cartRefs.current[id];
    const slot = slotRef.current;
    if (!btn || !slot) return;
    setBusy(true);
    setPushed(false);
    const finish = () => {
      setSel(id);
      setBusy(false);
      requestAnimationFrame(() => setPushed(true));
    };
    // One cartridge at a time: the old one pops back to the shelf first.
    if (sel) setSel(null);
    if (reduced() || typeof btn.animate !== "function") {
      finish();
      return;
    }
    const b = btn.getBoundingClientRect();
    const t = slot.getBoundingClientRect();
    const s = t.width / b.width;
    const dx = t.left - b.left;
    const dy = t.top - b.top;
    const lift = Math.max(24, b.height * 0.5);
    const anim = btn.animate(
      [
        { transform: "translate(0,0) scale(1)", offset: 0 },
        { transform: `translate(0,${-lift}px) scale(1.05)`, offset: 0.25, easing: "ease-in-out" },
        { transform: `translate(${dx}px,${dy - lift * 0.6}px) scale(${s})`, offset: 0.75, easing: "ease-in" },
        { transform: `translate(${dx}px,${dy}px) scale(${s})`, offset: 1 },
      ],
      { duration: 700, fill: "forwards" }
    );
    const done = () => {
      finish();
      anim.cancel();
    };
    anim.onfinish = done;
    anim.oncancel = () => setBusy(false);
  }

  return (
    <div className={styles.system}>
      <RetroTV
        key={game ? game.id : "idle"}
        idle={!game}
        src={game?.video?.src ?? null}
        poster={game?.video?.poster}
        playUrl={game?.playUrl}
        keys={game?.keys}
        gameName={game?.title}
        slides={game?.slides}
        title={game ? `${game.title} demo` : "Game system waiting for a cartridge"}
      />

      <div className={styles.console}>
        <div className={styles.cartZone}>
          <span className={styles.slotGhost} ref={slotRef} aria-hidden="true" />
          {game ? (
            <button type="button" className={`${styles.inserted} ${pushed ? styles.pushed : ""}`} onClick={eject} aria-label={`Eject ${game.title} cartridge`}>
              <Cart g={game} />
            </button>
          ) : null}
        </div>
        <div className={styles.body}>
          <span className={styles.slotLip} aria-hidden="true" />
          <span className={styles.led} data-on={game ? "1" : "0"} aria-hidden="true" />
          <span className={styles.brandplate} aria-hidden="true">ECHO-BIT</span>
          <span className={styles.ports} aria-hidden="true">
            <i />
            <i />
          </span>
        </div>
      </div>

      <p className={styles.caption}>{game ? `NOW PLAYING: ${game.title}` : "TAP A CARTRIDGE TO PLAY"}</p>
      <p className={styles.note}>{game ? game.note : "Four games Billy has built. Yours could be any genre."}</p>

      <ul className={styles.shelf} aria-label="Game cartridges">
        {GAMES.map((g) => {
          const inside = sel === g.id;
          return (
            <li key={g.id} className={styles.slot}>
              <button
                type="button"
                ref={(el) => {
                  cartRefs.current[g.id] = el;
                }}
                className={`${styles.shelfBtn} ${inside ? styles.away : ""} ${!sel && !busy ? styles.bob : ""}`}
                onClick={() => insert(g.id)}
                aria-label={`Insert ${g.title} cartridge`}
                aria-pressed={inside}
                disabled={busy}
              >
                <Cart g={g} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
