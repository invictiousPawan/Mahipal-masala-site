"use client";
import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SafeImage from "./SafeImage";
import SpiceParticles from "./SpiceParticles";
import { featuredProducts } from "@/lib/catalog";
import { brand } from "@/data/brand";
import { ease, lineReveal } from "@/lib/motion";

const headline = ["Bring the Taste", "of Tradition", "to Every Meal"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yB = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const yC = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const posters = featuredProducts();
  const ys = [yA, yB, yC];

  const layout = [
    "left-[0%] top-[24%] w-[38%] -rotate-[7deg] z-10",
    "left-[24%] top-[0%] w-[52%] rotate-[1deg] z-20",
    "right-[0%] top-[28%] w-[38%] rotate-[7deg] z-10",
  ];

  return (
    <section ref={ref} id="home" className="relative isolate min-h-[100dvh] overflow-hidden bg-ink text-cream">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,#7a1418_0%,#3a0b0d_45%,#1d0c08_80%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }} />
      <SpiceParticles />

      <div className="mx-auto grid min-h-[100dvh] max-w-7xl items-center gap-6 px-5 pb-20 pt-28 md:px-10 lg:grid-cols-12 lg:gap-4">
        <m.div style={{ y: yText }} className="lg:col-span-6">
          <m.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-saffron sm:text-sm"
          >
            Authentic Spices • Rich Flavour • Tradition
          </m.p>

          <h1 className="font-display text-[2.9rem] font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <m.span
                  className="block"
                  variants={lineReveal}
                  initial="hidden"
                  animate="show"
                  transition={{ delay: 0.12 + i * 0.08, duration: 0.7, ease }}
                >
                  {line}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-7 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            Carefully blended spices crafted to bring authentic aroma, colour and flavour to your kitchen.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <a href="#masalas" className="rounded-full bg-saffron px-8 py-3.5 font-medium text-ink transition-colors duration-300 hover:bg-turmeric">
              Explore Our Masalas
            </a>
            <a href="#story" className="text-cream/85 underline decoration-gold/60 underline-offset-8 transition-colors hover:text-saffron">
              Our Story
            </a>
          </m.div>
          <p className="mt-10 font-display text-lg italic text-gold">{brand.motto}</p>
        </m.div>

        <div className="relative mt-4 aspect-[5/6] w-full sm:aspect-[4/3] lg:col-span-6 lg:aspect-[5/6]">
          <div aria-hidden className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(240,163,10,0.28),transparent_65%)] blur-2xl" />
          {posters.map((p, i) => (
            <m.div
              key={p.id}
              style={{ y: ys[i] }}
              className={`absolute ${layout[i]}`}
            >
              <m.div
                initial={{ opacity: 0, y: 70, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease }}
                className="relative aspect-[3/4] drop-shadow-[0_30px_35px_rgba(0,0,0,0.55)]"
              >
                <SafeImage
                  src={p.image}
                  alt={`${brand.name} ${p.name} pack`}
                  fill
                  priority
                  sizes="(min-width:1024px) 25vw, 45vw"
                  className="object-contain"
                  fallbackColor={p.accent}
                  label={p.name}
                />
              </m.div>
            </m.div>
          ))}
        </div>
      </div>

      <a href="#brand" aria-label="Scroll to content" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-widest text-cream/60 sm:flex">
        SCROLL
        <m.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown size={18} />
        </m.span>
      </a>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-cream" />
    </section>
  );
}
