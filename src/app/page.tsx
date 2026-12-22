import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/sections/Contact";
import FilmScreen from "@/sections/home/FilmScreen";
import LoopVideo from "@/sections/home/LoopVideo";
import { HOME_FILMS } from "@/lib/films";
import { SITE, ytThumb } from "@/lib/site";

// The front door: Billy as a filmmaker, aimed at brands and businesses (2026-12-22).
// Weddings live on /elopements and are linked from the footer only.
const TITLE = "Las Vegas Video Production and Filmmaker | Echo Chamber Media";
const DESCRIPTION =
  "Billy Zurisk directs, shoots and edits ads, brand films, interviews and music videos in Las Vegas. Watch the work, then tell me about your project.";
const SHARE = {
  url: "/images/og/home.jpg",
  width: 1200,
  height: 630,
  alt: "A man runs down a suburban street as a house explodes behind him, from The Classified Mind",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "Las Vegas video production",
    "Las Vegas filmmaker",
    "Las Vegas commercial director",
    "brand film Las Vegas",
    "Las Vegas music video director",
    "Billy Zurisk",
    "Echo Chamber Media",
  ],
  alternates: { canonical: "https://echochambermedia.com" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://echochambermedia.com",
    siteName: "Echo Chamber Media",
    type: "website",
    locale: "en_US",
    images: [SHARE],
  },
};

const SERVICES = [
  { h: "Ads and promos", p: "What you sell and why people should want it." },
  { h: "Brand films", p: "Who you are, told by the people who work there." },
  { h: "Interviews and testimonials", p: "Founders, teams and customers, with clean sound and real lighting." },
  { h: "Events", p: "Openings, conferences and launches, cut into a recap you can share." },
  { h: "Social cuts", p: "Short versions from the same shoot, so one day gives you more than one video." },
  { h: "Music videos", p: "Concept, locations, lighting, performance, edit and color." },
];

const filmsLd = {
  "@context": "https://schema.org",
  "@graph": HOME_FILMS.map((f) => ({
    "@type": "VideoObject",
    name: f.title,
    description: f.text,
    thumbnailUrl: f.id ? ytThumb(f.id) : `https://echochambermedia.com/home/${f.slug}.jpg`,
    uploadDate: f.uploaded,
    duration: f.duration,
    ...(f.id
      ? { embedUrl: `https://www.youtube.com/embed/${f.id}`, contentUrl: `https://youtu.be/${f.id}` }
      : { contentUrl: `https://echochambermedia.com${f.file}` }),
  })),
};

const h2 = "text-balance font-heading text-[clamp(34px,5vw,68px)] leading-[1.02]";
const soft = "font-body text-[17px] leading-[1.6] text-[#B9B2A7]";
const foot = "py-1.5 underline-offset-4 hover:text-brand-orange hover:underline";

export default function Home() {
  return (
    <div className="overflow-x-clip bg-[#121110] font-body text-[#F5F1EA]">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center gap-3 bg-gradient-to-b from-black/75 to-transparent px-4 py-3 md:gap-7 md:px-[4vw]">
        <Link href="/" className="mr-auto whitespace-nowrap font-heading text-[15px] md:text-[17px]">
          Echo Chamber Media
        </Link>
        <nav aria-label="Main" className="hidden gap-7 text-[15px] font-semibold md:flex">
          <a href="#work" className="py-2.5 hover:text-brand-orange">Work</a>
          <a href="#hire" className="py-2.5 hover:text-brand-orange">What I make</a>
          <a href="#about" className="py-2.5 hover:text-brand-orange">About</a>
        </nav>
        <a href="#contact" className="inline-flex h-11 items-center whitespace-nowrap bg-brand-orange px-4 text-[15px] font-semibold text-[#14110C] transition-colors hover:bg-brand-orange-hover md:h-12 md:px-6 md:text-base">
          Start a project
        </a>
      </header>

      <main>
        <section className="relative flex h-screen min-h-[560px] items-end overflow-hidden bg-black supports-[height:100svh]:h-[100svh]">
          <Image src="/home/reel.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
          <LoopVideo src="/home/reel.mp4" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-black/85" />
          <div className="relative w-full px-4 pb-10 md:px-[4vw] md:pb-[7vh]">
            <h1 className="max-w-[12ch] text-balance font-heading text-[clamp(42px,7.4vw,112px)] leading-[1.02]">
              I make ads, films and music videos.
            </h1>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.6] md:text-xl">
              I&apos;m Billy Zurisk. I direct, shoot and edit in Las Vegas. Scroll down and watch some.
            </p>
          </div>
        </section>

        <div id="work">
          {HOME_FILMS.map((f) => (
            <FilmScreen key={f.slug} film={f} />
          ))}
        </div>

        <section id="hire" className="px-4 py-20 md:px-[4vw] md:py-[128px]">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid items-center gap-7 md:grid-cols-2 md:gap-[5vw]">
              <div className="relative aspect-video overflow-hidden">
                <Image src="/home/interviews.jpg" alt="An interview filmed in an office with window light across the wall" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <LoopVideo src="/home/interviews.mp4" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div>
                <h2 className={h2}>Your business, shot like a film.</h2>
                <p className={`mt-5 max-w-[56ch] ${soft}`}>
                  I shoot most jobs myself, so the person you talk to is the person behind the camera. When a job needs a crew, I bring one and tell you the cost first.
                </p>
                <Link href="/corporate-video-production-las-vegas" className="mt-5 inline-block py-1.5 font-semibold text-brand-orange underline underline-offset-4 hover:text-brand-orange-hover">
                  How a business job works
                </Link>
              </div>
            </div>
            <ul className="mt-12 grid gap-6 md:mt-[72px] md:grid-cols-3 md:gap-x-12 md:gap-y-9">
              {SERVICES.map((s) => (
                <li key={s.h}>
                  <h3 className="font-heading text-[21px] leading-[1.2]">{s.h}</h3>
                  <p className={`mt-2 ${soft}`}>{s.p}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="bg-[#005A78] md:px-[4vw]">
          <div className="mx-auto grid max-w-[1240px] items-center md:grid-cols-[5fr_7fr] md:gap-[5vw]">
            <Image src="/home/billy.jpg" alt="Billy Zurisk in a black cap and a teal floral shirt" width={600} height={750} sizes="(min-width: 768px) 40vw, 100vw" className="h-auto w-full" />
            <div className="px-4 pb-16 pt-9 text-[17px] leading-[1.6] text-[#E3F1F5] md:px-0 md:py-14">
              <h2 className={`${h2} text-[#F5F1EA]`}>Hi, I&apos;m Billy.</h2>
              <p className="mt-5 max-w-[56ch]">I run Echo Chamber Media. I work on your project from the first call to the final color.</p>
              <p className="mt-5 max-w-[56ch]">
                I build sets, I light them, I shoot on cinema cameras, and I cut it all myself. I also play guitar, drums and keys, and I write music, so your video can have a score nobody else has.
              </p>
              <p className="mt-5 max-w-[56ch]">
                The Classified Mind, a short I made with Pete Miceli, won Best Horror at the Las Vegas Indie Film Festival and Best Short at the Golden Nugget International Film Festival.
              </p>
            </div>
          </div>
        </section>

        <Contact kind="project" />
      </main>

      <footer className="flex flex-wrap items-center gap-x-7 gap-y-1.5 border-t border-[#38342F] px-4 pb-10 pt-8 text-[15px] text-[#B9B2A7] md:px-[4vw]">
        <span className="w-full md:mr-auto md:w-auto">&copy; 2026 Echo Chamber Media, Las Vegas</span>
        <Link href="/elopements" className={foot}>Weddings and elopements</Link>
        <Link href="/music-videos" className={foot}>Music videos</Link>
        <Link href="/corporate-video-production-las-vegas" className={foot}>Corporate video</Link>
        <Link href="/photos" className={foot}>Photography</Link>
        <Link href="/blog" className={foot}>Journal</Link>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={foot}>Instagram</a>
        <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className={foot}>TikTok</a>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(filmsLd) }} />
    </div>
  );
}
