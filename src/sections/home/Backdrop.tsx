import { getImageProps } from "next/image";
import LoopVideo from "./LoopVideo";
import { TALL_QUERY } from "@/lib/films";

// Full-bleed still plus silent loop. Phones and upright tablets get a vertical cut (<slug>-tall) framed on the
// people, so they never download the wide version. Every slug needs both cuts in public/home.
export default function Backdrop({ slug, priority = false }: { slug: string; priority?: boolean }) {
  const common = { alt: "", fill: true, sizes: "100vw", quality: 70 } as const;
  const wide = getImageProps({ ...common, src: `/home/${slug}.jpg`, priority }).props;
  const tall = getImageProps({ ...common, src: `/home/${slug}-tall.jpg` }).props;
  const cover = "absolute inset-0 h-full w-full object-cover";
  return (
    <>
      <picture>
        <source media={TALL_QUERY} srcSet={tall.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element */}
        <img {...wide} className={cover} />
      </picture>
      <LoopVideo src={`/home/${slug}.mp4`} tallSrc={`/home/${slug}-tall.mp4`} className={cover} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-35% to-black/85" />
    </>
  );
}
