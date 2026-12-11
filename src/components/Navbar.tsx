"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { brand } from "@/data/brand";

export default function Navbar({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const bar = "block h-[2px] w-6 bg-current origin-center";

  return (
    <m.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open || solid ? "bg-ink/90 py-3 shadow-[0_1px_0_rgba(201,162,74,0.25)] backdrop-blur-md" : "bg-transparent py-6"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-5 text-cream md:px-10">
        <Link href="/" className="relative z-10 flex items-center gap-3" aria-label={`${brand.name} home`}>
          <Image src={brand.logo.src} alt={brand.name} width={brand.logo.width} height={brand.logo.height} priority className={`w-auto transition-all duration-500 ${scrolled ? "h-9" : "h-11 md:h-12"}`} />
          <span className="hidden font-display text-sm italic text-gold md:inline">{brand.tagline}</span>
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {brand.nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="group relative text-sm tracking-wide text-cream/85 transition-colors hover:text-cream">
                {n.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-saffron transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/#masalas"
          className="hidden rounded-full border border-gold/70 px-6 py-2.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-saffron hover:text-ink lg:inline-block"
        >
          Explore Masalas
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex h-11 w-11 flex-col items-center justify-center gap-[6px] text-cream lg:hidden"
        >
          <m.span className={bar} animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} />
          <m.span className={bar} animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} />
          <m.span className={bar} animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 -z-0 flex h-[100dvh] flex-col justify-center bg-maroon px-8 lg:hidden"
          >
            <ul className="space-y-4">
              {brand.nav.map((n, i) => (
                <m.li key={n.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07 }}>
                  <Link onClick={() => setOpen(false)} href={n.href} className="font-display text-4xl text-cream">
                    {n.label}
                  </Link>
                </m.li>
              ))}
            </ul>
            <Link onClick={() => setOpen(false)} href="/#masalas" className="mt-10 inline-block w-fit rounded-full bg-saffron px-7 py-3 font-medium text-ink">
              Explore Masalas
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
