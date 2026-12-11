import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import type { Category } from "@/data/categories";
import type { Product } from "@/data/products";

interface Props {
  category: Category;
  items: Product[];
  /** Running index offset so image sides keep alternating across categories */
  startIndex: number;
  tone: "cream" | "beige";
}

export default function CategorySection({ category, items, startIndex, tone }: Props) {
  return (
    <section
      id={`category-${category.id}`}
      aria-labelledby={`cat-${category.id}`}
      className={`${tone === "cream" ? "bg-cream" : "bg-beige"} relative overflow-hidden px-5 py-16 md:px-10 md:py-24`}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <h2 id={`cat-${category.id}`} className="font-display text-4xl font-bold text-maroon sm:text-5xl md:text-6xl">
            {category.name}
          </h2>
          <p className="mt-4 text-lg text-ink/70">{category.description}</p>
        </Reveal>
        <div className="mt-6 divide-y divide-ink/10">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} category={category} index={startIndex + i} />
          ))}
        </div>
      </div>
    </section>
  );
}
