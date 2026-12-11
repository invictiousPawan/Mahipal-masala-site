import { Flame, Leaf, Wind, UtensilsCrossed, ShieldCheck, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Flame, title: "Authentic Flavour", text: "Traditional spice profiles designed to deliver rich, familiar flavour." },
  { icon: Leaf, title: "Carefully Selected Ingredients", text: "Quality spices chosen for aroma, freshness and consistency." },
  { icon: Wind, title: "Rich Aroma", text: "Blended to release an irresistible fragrance while cooking." },
  { icon: ShieldCheck, title: "Hygienically Packed", text: "Packed with care so every pack reaches your kitchen fresh." },
  { icon: UtensilsCrossed, title: "Made for Every Kitchen", text: "Simple to use and perfect for everyday meals." },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-cream px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="max-w-3xl font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl">Why kitchens choose Mahipal</h2>
        </Reveal>
        <ul className="mt-16 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-x-8">
          {values.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={i % 2 === 1 ? "lg:mt-12" : ""}>
              <Reveal delay={i * 0.08}>
                <Icon aria-hidden className="text-chili" size={34} strokeWidth={1.4} />
                <h3 className="mt-5 font-display text-2xl font-bold text-maroon">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
