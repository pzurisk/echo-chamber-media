import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import { SITE } from "@/lib/site";
import GamesForm from "./GamesForm";
import styles from "./games.module.css";

// Hidden page. Not linked from anywhere, not in sitemap.ts, and noindex below.
// Do not add it to the nav, footer, homepage or sitemap without Billy saying so.

// Self-hosted by next/font at build time, so no Google Fonts host is added to the CSP.
const pixel = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});
const term = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-term",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Custom Video Games Starring You",
  description:
    "A custom retro video game starring you and your person. $399. Golf first, delivered in 21 days.",
  alternates: { canonical: "https://echochambermedia.com/games" },
  robots: { index: false, follow: false },
  // The root layout's Open Graph is about elopements. Override it so a shared link does not say that.
  openGraph: {
    title: "Custom Video Games Starring You | Echo Chamber Media",
    description: "A custom retro video game starring you and your person. $399.",
    url: "https://echochambermedia.com/games",
    type: "website",
  },
};

// Demo clip for the golf game. Leave null until there is a real clip.
// To switch it on, use one of these and nothing else:
//   { kind: "mp4", src: "/games/golf-demo.mp4" }   (put the file in public/games/, keep it under about 15 MB)
//   { kind: "youtube", id: "VIDEO_ID" }            (unlisted YouTube video, youtube-nocookie.com is already in the CSP)
type DemoClip = { kind: "mp4"; src: string } | { kind: "youtube"; id: string } | null;
const GOLF_DEMO = { kind: "mp4", src: "/games/golf-demo.mp4" } as DemoClip;

// BILLY TO CONFIRM: this line is carried over from the design mockup. Remove or edit if it is not accurate.
const FOUNDER_STORY = "He made the first one for his wife, a golf game with their dogs in it.";

const PRICE = "$399";
const DELIVERY_DAYS = 21;

function Demo() {
  if (GOLF_DEMO && GOLF_DEMO.kind === "mp4") {
    return (
      <video
        className={styles.media}
        src={GOLF_DEMO.src}
        poster="/games/golf-demo-poster.png"
        controls
        playsInline
        preload="metadata"
        aria-label="Golf game demo"
      />
    );
  }
  if (GOLF_DEMO && GOLF_DEMO.kind === "youtube") {
    return (
      <iframe
        className={styles.media}
        src={`https://www.youtube-nocookie.com/embed/${GOLF_DEMO.id}`}
        title="Golf game demo"
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <div className={styles.tape} role="img" aria-label="Demo tape loading. The golf game demo is not ready yet.">
      <div className={`${styles.tapeTitle} ${styles.blink}`}>DEMO TAPE LOADING</div>
      <div className={styles.tapeBar} aria-hidden="true">
        <span className={styles.tapeFill} />
      </div>
      <div className={styles.tapeNote}>Golf demo coming soon</div>
    </div>
  );
}

export default function GamesPage() {
  const hasDemo = GOLF_DEMO !== null;
  return (
    <div className={`${pixel.variable} ${term.variable} ${styles.root}`}>
      {/* TOP BAR */}
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.brand}>ECHO CHAMBER GAMES</div>
          <a className={`${styles.coin} ${styles.blink}`} href="#order">
            INSERT COIN
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section>
          <div className={`${styles.wrap} ${styles.hero}`}>
            <div className={styles.heroText}>
              <div className={styles.mode}>
                <svg width="35" height="30" viewBox="0 0 7 6" shapeRendering="crispEdges" aria-hidden="true" style={{ flex: "none" }}>
                  <path fill="#ff4d6d" d="M1 0h2v1H1zM4 0h2v1H4zM0 1h7v2H0zM1 3h5v1H1zM2 4h3v1H2zM3 5h1v1H3z" />
                </svg>
                <span>2 PLAYER MODE</span>
              </div>
              <h1 className={styles.h1}>
                A VIDEO GAME STARRING <span className={styles.gold}>YOU</span> AND YOUR PERSON.
              </h1>
              <p className={styles.lead}>
                A custom retro game with you, your partner and your dogs in it. Pick 8-bit or 16-bit. It exists nowhere else.
              </p>
              <div className={styles.ctaRow}>
                <a className={styles.btn} href="#order">
                  PRESS START
                </a>
                <span className={styles.priceTag}>{PRICE}, one custom game</span>
              </div>
            </div>
            <div className={styles.screenWrap}>
              <div className={styles.screen}>
                <div className={`${styles.screenInner} ${hasDemo ? styles.screenFill : ""}`}>
                  <Demo />
                </div>
              </div>
              <div className={styles.caption}>The first game is golf.</div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className={styles.band}>
          <div className={`${styles.wrap} ${styles.stack}`}>
            <div className={styles.head}>
              <h2 className={styles.h2}>HOW IT WORKS</h2>
              <p className={styles.sub}>Three levels. No controller skills required.</p>
            </div>
            <div className={styles.grid3}>
              <div className={`${styles.card} ${styles.cardCyan}`}>
                <div className={`${styles.kicker} ${styles.kCyan}`}>LEVEL 1</div>
                <h3 className={styles.h3}>SEND US YOUR CREW</h3>
                <p className={styles.p}>
                  Photos of you and your person, plus your dogs or kids. A short voice clip from each of you. A short questionnaire about the inside jokes.
                </p>
              </div>
              <div className={`${styles.card} ${styles.cardPink}`}>
                <div className={`${styles.kicker} ${styles.kPink}`}>LEVEL 2</div>
                <h3 className={styles.h3}>WE BUILD IT</h3>
                <p className={styles.p}>
                  Billy builds your game start to finish, with your faces, your pets and your inside jokes baked in. It comes with original songs, or load your own music.
                </p>
              </div>
              <div className={`${styles.card} ${styles.cardGold}`}>
                <div className={`${styles.kicker} ${styles.kGold}`}>LEVEL 3</div>
                <h3 className={styles.h3}>PLAY IT TOGETHER</h3>
                <p className={styles.p}>
                  Delivered in {DELIVERY_DAYS} days. Hand your person the controller.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* STYLE AND GAMES */}
        <section>
          <div className={`${styles.wrap} ${styles.stack}`}>
            <h2 className={styles.h2}>PICK YOUR STYLE</h2>
            <div className={styles.grid3}>
              <div className={styles.tile}>
                <div className={`${styles.kicker} ${styles.kCyan}`}>THE LOOK</div>
                <h3 className={styles.h3}>8-BIT CLASSIC</h3>
                <p className={styles.p}>Chunky pixels, limited colors, big nostalgia. The games you grew up feeding quarters to.</p>
              </div>
              <div className={styles.tile}>
                <div className={`${styles.kicker} ${styles.kCyan}`}>THE LOOK</div>
                <h3 className={styles.h3}>16-BIT DELUXE</h3>
                <p className={styles.p}>More color, more detail, smoother animation. Same heart, more polish.</p>
              </div>
              <div className={styles.tile}>
                <div className={`${styles.kicker} ${styles.kPink}`}>THE GAME, AVAILABLE NOW</div>
                <h3 className={styles.h3}>GOLF</h3>
                <p className={styles.p}>Drive and putt through courses built around the two of you.</p>
              </div>
              <div className={`${styles.tile} ${styles.tileSoon}`}>
                <div className={`${styles.kicker} ${styles.kGold}`}>COMING SOON</div>
                <h3 className={styles.h3}>ADVENTURE</h3>
                <p className={styles.p}>A top-down quest with you and your person as the heroes. Pets welcome.</p>
              </div>
              <div className={`${styles.tile} ${styles.tileSoon}`}>
                <div className={`${styles.kicker} ${styles.kGold}`}>COMING SOON</div>
                <h3 className={styles.h3}>PUZZLE</h3>
                <p className={styles.p}>Solve it together. Tell us below if you want to hear when it is ready.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICE */}
        <section className={styles.band}>
          <div className={`${styles.wrap} ${styles.priceRow}`}>
            <div className={styles.priceCopy}>
              <h2 className={styles.h2}>YOUR GAME. ONE PRICE.</h2>
              <p className={styles.sub}>
                A fully personalized game, built for you. It is a gift that is not sitting on a shelf at the mall.
              </p>
              <p className={styles.p}>
                You pay a deposit up front and the balance later. Apple Pay, check or cash.
              </p>
            </div>
            <div className={styles.priceCard}>
              <div className={styles.bigPrice}>{PRICE}</div>
              <ul className={styles.list}>
                <li>You and your person as playable characters</li>
                <li>Your dogs, kids or other pets in the game</li>
                <li>Your voices, a short clip from each of you</li>
                <li>Original songs, or load your own music</li>
                <li>Golf first, your pick of 8-bit or 16-bit</li>
                <li>Delivered in {DELIVERY_DAYS} days</li>
              </ul>
              <a className={styles.btn} href="#order">
                REQUEST YOURS
              </a>
            </div>
          </div>
        </section>

        {/* ORDER FORM */}
        <section id="order">
          <div className={`${styles.wrapNarrow} ${styles.stack}`} style={{ gap: 32 }}>
            <div className={styles.head}>
              <h2 className={styles.h2}>PRESS START</h2>
              <p className={styles.sub}>Tell us about your crew. Billy reads every one and writes back personally.</p>
            </div>
            <GamesForm />
          </div>
        </section>

        {/* FAQ */}
        <section className={styles.band} style={{ borderBottom: 0 }}>
          <div className={`${styles.wrapNarrow} ${styles.stack}`} style={{ gap: 32 }}>
            <h2 className={styles.h2}>CHEAT CODES</h2>
            <div className={styles.faq}>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>DO WE NEED TO BE GOOD AT GAMES?</h3>
                <p className={styles.p}>No. It is built to be fun for two people, gamers or not.</p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>WHAT DO YOU NEED FROM US?</h3>
                <p className={styles.p}>
                  Photos of you both and anyone else who is in it, a short voice clip from each of you, and a short questionnaire. Send the form and Billy replies with how to send them.
                </p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>HOW LONG DOES IT TAKE?</h3>
                <p className={styles.p}>{DELIVERY_DAYS} days.</p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>WHAT ABOUT THE MUSIC?</h3>
                <p className={styles.p}>The game comes with original songs. You can also load your own.</p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>HOW DO WE PAY?</h3>
                <p className={styles.p}>A deposit up front, then the balance. Apple Pay, check or cash.</p>
              </div>
              <div className={styles.faqItem}>
                <h3 className={`${styles.h3} ${styles.h3Small}`}>WHO MAKES IT?</h3>
                <p className={styles.p}>Billy Zurisk, a Las Vegas filmmaker who also builds games. {FOUNDER_STORY}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div>Echo Chamber Media, Las Vegas, NV</div>
          <div className={styles.footerLinks}>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.phoneTel}>{SITE.phoneDisplay}</a>
            <a href="https://echochambermedia.com">echochambermedia.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
