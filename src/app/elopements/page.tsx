import type { Metadata } from "next";
import Navbar from "@/sections/Navbar";
import ElopementHero from "@/sections/ElopementHero";
import FeaturedFilm from "@/sections/FeaturedFilm";
import FilmStrip, { ELOPEMENT_STILLS } from "@/sections/FilmStrip";
import PackagesFull from "@/sections/PackagesFull";
import Reviews from "@/sections/Reviews";
import FAQ, { FAQS } from "@/sections/FAQ";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import MobileCta from "@/sections/MobileCta";
import { PACKAGES } from "@/lib/packages";
import { SITE, OG_IMAGE } from "@/lib/site";

const URL = "https://echochambermedia.com/elopements";
// Absolute title: the 10 day delivery is the hook, so it takes the spot the brand name would.
const TITLE = "Las Vegas Wedding and Elopement Videographer | Films in 10 Days";
const DESCRIPTION =
  "Las Vegas wedding and elopement videographer. Cinematic films from $1,000, delivered within 10 days. Photos add on for $500. Check your date.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "Las Vegas elopement videographer, Las Vegas wedding videographer, Las Vegas elopement film, Las Vegas chapel wedding video, elopement videography packages",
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

// No aggregateRating and no review markup on purpose.
const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Las Vegas Wedding and Elopement Videography",
  serviceType: "Wedding videography",
  areaServed: { "@type": "City", name: "Las Vegas" },
  provider: {
    "@type": "ProfessionalService",
    name: "Echo Chamber Media",
    url: "https://echochambermedia.com",
    telephone: "+1-916-468-9419",
    email: SITE.email,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Photo and film packages",
    itemListElement: PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.summary,
      price: p.price,
      priceCurrency: "USD",
      url: `${URL}#packages`,
    })),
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

export default function ElopementsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-ivory font-sans text-ink">
        <ElopementHero />
        <FeaturedFilm />
        <FilmStrip stills={ELOPEMENT_STILLS} />
        <PackagesFull />
        <Reviews />
        <FAQ />
        <section aria-labelledby="guides-heading" className="bg-ivory px-4 pb-16 md:px-16 md:pb-[104px]">
          <div className="mx-auto max-w-[860px]">
            <h2 id="guides-heading" className="font-display text-3xl font-normal leading-none text-ink md:text-4xl">
              Planning <span className="text-gilt">guides.</span>
            </h2>
            <ul className="mt-6 flex flex-col gap-3 font-sans text-base leading-[1.5] md:text-[17px]">
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/las-vegas-elopement-video-packages-and-cost">
                  Las Vegas elopement video packages and what they cost
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/las-vegas-chapels-that-allow-outside-videographers">
                  Can you bring your own videographer to a Las Vegas chapel?
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/how-long-until-you-get-your-elopement-video">
                  How long until you get your Las Vegas elopement video?
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/las-vegas-elopement-video-vs-photos">
                  Do you need both a photographer and a videographer?
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/questions-to-ask-a-las-vegas-wedding-videographer">
                  Questions to ask a Las Vegas wedding videographer before you book
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/las-vegas-elopement-checklist-and-timeline">
                  Las Vegas elopement checklist and timeline
                </a>
              </li>
              <li>
                <a className="text-ink underline decoration-gilt/60 underline-offset-4 hover:text-gilt" href="/blog/how-to-elope-in-las-vegas-step-by-step">
                  How to elope in Las Vegas, step by step
                </a>
              </li>
            </ul>
          </div>
        </section>
        <Contact kind="elopement" />
      </main>
      <Footer />
      <MobileCta dateHref="#date" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
