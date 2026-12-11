import CategorySection from "./CategorySection";
import Reveal from "./Reveal";
import { groupProducts } from "@/lib/catalog";

/** Fully data-driven: edit products.ts / categories.ts and this updates itself. */
export default function ProductShowcase() {
  const groups = groupProducts();
  let counter = 0;

  return (
    <div id="masalas" className="scroll-mt-0">
      <div className="bg-cream px-5 pb-6 pt-24 md:px-10 md:pt-36">
        <Reveal className="mx-auto max-w-7xl">
          <h2 className="max-w-4xl font-display text-5xl font-bold leading-[1.02] text-ink sm:text-7xl md:text-8xl">
            The Masala Collection
          </h2>
          <nav aria-label="Masala categories" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-brown">
            {groups.map(({ category }) => (
              <a key={category.id} href={`#category-${category.id}`} className="underline decoration-gold/60 underline-offset-8 transition-colors hover:text-chili">
                {category.name}
              </a>
            ))}
          </nav>
        </Reveal>
      </div>
      {groups.map(({ category, items }, gi) => {
        const start = counter;
        counter += items.length;
        return <CategorySection key={category.id} category={category} items={items} startIndex={start} tone={gi % 2 === 0 ? "cream" : "beige"} />;
      })}
    </div>
  );
}
