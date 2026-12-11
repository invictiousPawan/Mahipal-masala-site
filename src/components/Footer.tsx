import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { brand } from "@/data/brand";

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.5 3c.3 2.4 1.8 4 4 4.2v3.1c-1.5 0-2.9-.5-4-1.2v6.4a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.2a2.9 2.9 0 1 0 1.9 2.7V3h3.1z" />
    </svg>
  );
}

export default function Footer() {
  const social = [
    { label: "Instagram", href: brand.social.instagram, icon: <Instagram size={20} /> },
    { label: "Facebook", href: brand.social.facebook, icon: <Facebook size={20} /> },
    { label: "TikTok", href: brand.social.tiktok, icon: <TikTokIcon /> },
  ];
  const links = brand.nav.filter((n) => ["Home", "Our Story", "Masalas", "Product List", "Contact"].includes(n.label));

  return (
    <footer className="bg-ink px-5 py-16 text-cream md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Image src={brand.logo.src} alt={brand.name} width={brand.logo.width} height={brand.logo.height} className="h-14 w-auto" />
          <p className="mt-3 max-w-sm text-cream/65">{brand.description}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="space-y-3">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-cream/80 transition-colors hover:text-saffron">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-4 md:col-span-3 md:justify-end">
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 transition-colors hover:bg-saffron hover:text-ink">
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mx-auto mt-14 max-w-7xl border-t border-cream/10 pt-6 text-sm text-cream/50">
        © {new Date().getFullYear()} {brand.fullName}. Estd. {brand.established}. {brand.motto}
      </p>
    </footer>
  );
}
