"use client";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { brand } from "@/data/brand";
import { ease } from "@/lib/motion";

/** Brand introduction: asymmetric editorial layout */
export default function BrandStory() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 70]);

  return (
    <section ref={ref} id="brand" className="relative overflow-hidden bg-cream px-5 pb-20 pt-10 md:px-10 md:pb-32">
      <span aria-hidden className="pointer-events-none absolute -right-6 top-6 select-none font-display text-[16rem] font-bold leading-none text-chili/[0.05] md:text-[26rem]">
        {String(brand.established).slice(2)}
      </span>
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl xl:text-7xl">
              More Than a Masala. <span className="block text-chili">It&apos;s the Taste of Home.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/75">
              A family business since before {brand.established}, {brand.name} makes spices and pickles in Nepal with care: carefully selected ingredients, honest flavour and the same quality in every pack.
            </p>
          </Reveal>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/15 pt-8">
            {brand.highlights.map((h, i) => (
              <Reveal key={h.label} delay={i * 0.08}>
                <dt className="font-display text-3xl font-bold text-maroon sm:text-4xl">{h.value}</dt>
                <dd className="mt-1 text-sm text-ink/70">{h.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto h-[34rem] w-full max-w-md sm:h-[38rem] lg:col-span-6 lg:max-w-none">
          <m.div style={{ y: y1 }} className="absolute left-[6%] top-0 w-[62%]">
            <m.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 1.2, ease }}
              className="relative aspect-[3/4] drop-shadow-[0_30px_30px_rgba(58,11,13,0.4)]"
            >
              <SafeImage src={brand.images.intro} alt={`${brand.name} Garam Masala pack`} fill sizes="(min-width:1024px) 30vw, 60vw" className="object-contain" />
            </m.div>
          </m.div>
          <m.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[44%]">
            <m.div
              initial={{ clipPath: "inset(0 0 0 100%)" }} whileInView={{ clipPath: "inset(0 0 0 0%)" }}
              viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.3, ease }}
              className="relative aspect-[3/4] overflow-hidden rounded-[6px] ring-4 ring-cream"
            >
              <SafeImage src={brand.images.introDetail} alt="Whole cinnamon sticks and spices" fill sizes="25vw" className="object-cover" fallbackColor="#9a5a2a" />
            </m.div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
