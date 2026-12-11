"use client";
import { useRef } from "react";
import Link from "next/link";
import { m, useScroll, useTransform } from "framer-motion";
import SafeImage from "./SafeImage";
import { ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { formatPrice, sortedPrices, type Product } from "@/data/products";
import type { Category } from "@/data/categories";
import { brand } from "@/data/brand";

interface Props {
  product: Product;
  category: Category;
  /** Position in the whole showcase; even = image left, odd = image right */
  index: number;
}

export default function ProductCard({ product, category, index }: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const textY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const flip = index % 2 === 1;
  const accent = product.accent ?? "#c4161c";
  const poster = product.imageStyle === "poster";
  const priced = sortedPrices(product);

  return (
    <article ref={ref} className="relative grid items-center gap-8 py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
      <span
        aria-hidden
        className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 select-none whitespace-nowrap font-display text-[9rem] font-bold leading-none text-ink/[0.04] xl:block ${
          flip ? "left-0" : "right-0"
        }`}
      >
        {product.name.split(" ")[0]}
      </span>

      {/* Image */}
      <m.div
        style={{ y: imgY }}
        className={`relative mx-auto w-full lg:col-span-5 lg:max-w-none ${poster ? "max-w-[22rem]" : "max-w-[20rem] sm:max-w-sm"} ${flip ? "lg:order-2 lg:col-start-8" : "lg:col-start-1"}`}
      >
        <div aria-hidden className="absolute -inset-10 rounded-full opacity-45 blur-3xl" style={{ background: `radial-gradient(circle, ${accent}, transparent 70%)` }} />
        <m.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease }}
        >
          <m.div
            whileHover={{ scale: 1.04, rotate: flip ? 1 : -1 }}
            transition={{ duration: 0.6, ease }}
            className={
              poster
                ? "relative aspect-[2/3] overflow-hidden rounded-[6px] shadow-[0_40px_80px_-30px_rgba(58,11,13,0.55)] ring-1 ring-ink/10"
                : "relative aspect-[3/4] drop-shadow-[0_28px_28px_rgba(58,11,13,0.35)]"
            }
          >
            <SafeImage
              src={product.image}
              alt={`${brand.name} ${product.name} pack`}
              fill
              sizes="(min-width:1024px) 40vw, 90vw"
              className="object-contain"
              fallbackColor={accent}
              label={product.name}
            />
          </m.div>
        </m.div>
      </m.div>

      {/* Copy */}
      <m.div
        style={{ y: textY }}
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className={`relative lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1 lg:pr-10" : "lg:col-start-7 lg:pl-8"}`}
      >
        <m.div variants={fadeUp} className="mb-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium text-brown">{category.name}</span>
          {product.badge && (
            <span className="rounded-full px-3 py-1 text-xs font-medium text-cream" style={{ background: accent }}>
              {product.badge}
            </span>
          )}
        </m.div>
        <m.h3 variants={fadeUp} className="font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl xl:text-7xl">
          {product.name}
        </m.h3>
        <m.div variants={fadeUp} className="my-6 h-[3px] w-20" style={{ background: accent }} />
        <m.p variants={fadeUp} className="max-w-md text-lg leading-relaxed text-ink/75">
          {product.description}
        </m.p>

        <m.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {priced.length > 0 ? (
            <ul className="flex flex-wrap gap-2" aria-label={`${product.name} pack sizes and prices`}>
              {priced.map(([size, amount]) => (
                <li key={size} className="rounded-full border border-ink/15 bg-cream px-4 py-1.5 text-sm text-ink">
                  <span className="text-brown">{size}</span> &nbsp;<span className="font-medium">{formatPrice(amount, brand.currency)}</span>
                </li>
              ))}
            </ul>
          ) : (
            product.weight && <p className="font-display text-lg italic text-brown">{product.weight}</p>
          )}
          <Link href={`/products#${product.id}`} className="text-sm font-medium text-chili underline decoration-chili/40 underline-offset-8 transition-colors hover:decoration-chili">
            Details in product list
          </Link>
        </m.div>
      </m.div>
    </article>
  );
}
