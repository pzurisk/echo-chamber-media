import type { Metadata } from "next";
import Navbar from "@/sections/Navbar";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Button from "@/components/Button";
import { SITE, OG_IMAGE } from "@/lib/site";

const URL = "https://echochambermedia.com/corporate-video-production-las-vegas";
const TITLE = "Las Vegas Corporate Video Production | Interviews, Brand and Event Video";
const DESCRIPTION =
  "Corporate video production in Las Vegas. Interviews, brand and promo videos, training, and events, shot at your location. Tell me the job and get a quote.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "Las Vegas corporate video production, Las Vegas corporate videographer, Las Vegas video production company, corporate interview video Las Vegas, commercial video production Las Vegas",
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    locale: "en_US",
    images: [OG_IMAGE],
  },
};

const WHAT = [
  {
    h: "Interviews and testimonials",
    p: "Your founder, your team, or your customers, recorded with clean audio and a look that fits your brand.",
  },
  {
    h: "Brand and promo videos",
    p: "Who you are and what you do, in a video you can put on your site and your socials.",
  },
  {
    h: "Training and internal videos",
    p: "Onboarding, how-tos, and updates your team will actually watch.",
  },
  {
    h: "Event coverage",
    p: "Conferences, openings, and company events, cut into a recap you can share.",
  },
  {
    h: "Product and service videos",
    p: "Show what you sell and how it works.",
  },
  {
    h: "Short cuts for social",
    p: "Shorter versions pulled from the same shoot, so one day of filming gives you more than one video.",
  },
];

const STEPS = [
  "We talk. You tell me what the video is for and who will watch it.",
  "I plan it. Locations, people on camera, questions or shots, and the schedule.",
  "I shoot it. At your office, your venue, or somewhere on location in Las Vegas.",
  "I edit it. Color graded, with clean audio and licensed music where it fits.",
  "You review it. We agree the number of review rounds before the shoot, so there are no surprises.",
  "You get the finished video, in the formats you need.",
];

const BRIEF = [
  "What the video is for",
  "How many videos, and how long each should be",
  "Where it will be shot",
  "How many people will be on camera",
  "How many shoot days",
  "Your deadline",
];

const FAQS = [
  {
    q: "How much does corporate video cost?",
    a: "It depends on the job. The main things are the number of videos, how long they run, how many shoot days, where we film, and whether the job needs extra crew. I quote each job in writing after we talk, before any work starts.",
  },
  {
    q: "How long does a corporate video take?",
    a: "It depends on the length and the number of videos. I give you a delivery date in the quote, so you know it before you book.",
  },
  {
    q: "Can you shoot at our office?",
    a: "Yes. Most corporate jobs are shot at your office, your venue, or another location in Las Vegas.",
  },
  {
    q: "Do you handle music and licensing?",
    a: "Yes. I use licensed music where a video needs it.",
  },
  {
    q: "Can you make short versions for social media?",
    a: "Yes. We can plan short cuts from the same shoot, so one day of filming gives you more than one video.",
  },
  {
    q: "Do you bring a crew?",
    a: "When the job needs one. I shoot most jobs myself, and I add crew for bigger jobs. Extra crew adds cost, and I tell you before you commit.",
  },
];

// No aggregateRating, no offers, no price on purpose.
const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Las Vegas Corporate Video Production",
  serviceType: "Corporate video production",
  areaServed: { "@type": "City", name: "Las Vegas" },
  provider: {
    "@type": "ProfessionalService",
    name: "Echo Chamber Media",
    url: "https://echochambermedia.com",
    telephone: "+1-916-468-9419",
    email: SITE.email,
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const h2 = "font-display text-4xl font-normal leading-none tracking-[-0.01em] text-ink md:text-[56px]";
const body = "font-sans text-[17px] leading-[1.65] text-muted md:text-lg";

export default function CorporatePage() {
  return (
    <>
      <Navbar />
      <main className="bg-ivory font-sans text-ink">
        <section className="px-4 pb-12 pt-[104px] md:px-16 md:pb-[88px] md:pt-[148px]">
          <div className="mx-auto flex max-w-[860px] flex-col gap-6">
            <span className="font-script text-[40px] leading-[1.1] text-gilt md:text-[56px] md:leading-none">
              Las Vegas video production
            </span>
            <h1 className="font-display text-[54px] font-normal leading-[0.98] tracking-[-0.015em] text-ink sm:text-[72px] md:text-[88px]">
              Corporate video production in Las Vegas.
            </h1>
            <p className="max-w-[680px] font-sans text-[17px] leading-[1.6] text-muted md:text-xl">
              I make video for Las Vegas businesses. Interviews, brand and promo videos, training, events, and anything else your company needs on camera. I shoot at your office, venue, or location, then edit and deliver the finished video.
            </p>
            <div className="flex flex-col gap-4 md:flex-row">
              <Button variant="ink" href="#contact">Tell me about your video</Button>
            </div>
          </div>
        </section>

        <section aria-labelledby="what-heading" className="bg-champagne px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto max-w-[1100px]">
            <h2 id="what-heading" className={h2}>
              What I <span className="text-gilt">make.</span>
            </h2>
            <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {WHAT.map((w) => (
                <li key={w.h}>
                  <h3 className="font-sans text-lg font-semibold text-ink md:text-xl">{w.h}</h3>
                  <p className={`mt-2 ${body}`}>{w.p}</p>
                </li>
              ))}
            </ul>
            <p className={`mt-10 ${body}`}>
              If your company needs something that is not on this list, ask. Most corporate work is a mix of these. See also my{" "}
              <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/services/interviews-podcasts">
                interview and podcast video
              </a>{" "}
              work.
            </p>
          </div>
        </section>

        <section aria-labelledby="how-heading" className="px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto max-w-[860px]">
            <h2 id="how-heading" className={h2}>
              How a job <span className="text-gilt">works.</span>
            </h2>
            <ol className="mt-8 flex list-decimal flex-col gap-3 pl-6">
              {STEPS.map((s) => (
                <li key={s} className={body}>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="crew-heading" className="bg-champagne px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto max-w-[860px]">
            <h2 id="crew-heading" className={h2}>
              Who is <span className="text-gilt">on set.</span>
            </h2>
            <p className={`mt-6 ${body}`}>
              I shoot most jobs myself. One person, one plan, and you know who is behind the camera. If a job needs more, like multiple angles, lighting, or a larger event, I bring a crew.
            </p>
            <p className={`mt-4 ${body}`}>
              More crew means a higher cost, so I tell you before you commit. I would rather quote you for what the job needs than for a crew it does not.
            </p>
          </div>
        </section>

        <section aria-labelledby="pricing-heading" className="px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto max-w-[860px]">
            <h2 id="pricing-heading" className={h2}>
              Pricing, <span className="text-gilt">plainly.</span>
            </h2>
            <p className={`mt-6 ${body}`}>
              Every corporate job is different, so I do not publish a price list. A single price would not help you. I quote each job after we talk. To get an accurate quote, send me:
            </p>
            <ul className="mt-5 flex list-disc flex-col gap-2 pl-6">
              {BRIEF.map((b) => (
                <li key={b} className={body}>
                  {b}
                </li>
              ))}
            </ul>
            <p className={`mt-5 ${body}`}>I quote it in writing, and you see the price before any work starts.</p>
          </div>
        </section>

        <section aria-labelledby="local-heading" className="bg-champagne px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto max-w-[860px]">
            <h2 id="local-heading" className={h2}>
              Shot in <span className="text-gilt">Las Vegas.</span>
            </h2>
            <p className={`mt-6 ${body}`}>
              I work with Las Vegas businesses and shoot on location across the city. If your office or venue is here, I come to you.
            </p>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 px-4 py-16 md:px-16 md:py-[104px]">
          <div className="mx-auto flex max-w-[860px] flex-col gap-10">
            <h2 id="faq-heading" className={`${h2} text-center`}>
              Good <span className="text-gilt">questions.</span>
            </h2>
            <div className="flex flex-col border-t border-gilt/25">
              {FAQS.map((f) => (
                <details key={f.q} className="group border-b border-gilt/25 py-5 md:py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-lg font-semibold leading-[1.35] text-ink md:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="font-sans text-2xl leading-none text-gilt transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[680px] font-sans text-base leading-[1.65] text-muted md:text-[17px]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact kind="corporate" />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
