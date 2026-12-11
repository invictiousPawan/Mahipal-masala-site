"use client";
import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { brand } from "@/data/brand";

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.1]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["8%", "-18%"]);

  return (
    <section ref={ref} id="story" className="relative overflow-hidden bg-ink px-5 py-24 text-cream md:px-10 md:py-40">
      <m.span
        aria-hidden
        style={{ x: bigX }}
        className="pointer-events-none absolute left-0 top-10 select-none whitespace-nowrap font-display text-[12rem] font-bold leading-none text-cream/[0.04] md:text-[22rem]"
      >
        Since {brand.established} · Since {brand.established}
      </m.span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:col-start-1">
          <Reveal>
            <h2 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl xl:text-7xl">Rooted in Tradition. Made for Today.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-lg space-y-5 text-lg leading-relaxed text-cream/75">
              <p>
                Our story began long before {brand.established}. Our father was making and selling spices on a small scale even before we
                were born, supplying a few local counters in our city.
              </p>
              <p>
                We grew up watching the effort, patience and dedication behind it. In {brand.established} we officially established{" "}
                {brand.fullName}, giving the business a name and a stronger identity.
              </p>
              <p>
                Step by step we have invested in machinery and improved our production and product quality, while keeping the values it
                was built on. Alongside spices, we now make pickles, with the same care in every jar.
              </p>
            </div>
            <p className="mt-8 font-display text-2xl italic text-saffron">Family dedication. Gradual growth. A constant effort to improve.</p>
          </Reveal>
        </div>
        <div className="relative lg:col-span-5 lg:col-start-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] ring-1 ring-gold/40">
            <m.div style={{ scale: imgScale }} className="absolute inset-0">
              <SafeImage src={brand.images.story} alt="A copper bowl of biryani, made with Mahipal masala" fill sizes="(min-width:1024px) 40vw, 90vw" className="absolute inset-0 object-cover" />
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
