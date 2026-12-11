import { categories, type Category } from "@/data/categories";
import { products, type Product } from "@/data/products";

export interface CategoryGroup {
  category: Category;
  items: Product[];
}

const norm = (s: string) => s.trim().toLowerCase();

/** Groups products by category (matches id OR name). Unknown categories land in "More Masalas". */
export function groupProducts(): CategoryGroup[] {
  const used = new Set<string>();
  const groups: CategoryGroup[] = categories
    .map((category) => {
      const items = products.filter(
        (p) => norm(p.category) === norm(category.id) || norm(p.category) === norm(category.name)
      );
      items.forEach((p) => used.add(p.id));
      return { category, items };
    })
    .filter((g) => g.items.length > 0);

  const rest = products.filter((p) => !used.has(p.id));
  if (rest.length) {
    groups.push({
      category: { id: "more", name: "More Masalas", description: "Further blends from our kitchen." },
      items: rest,
    });
  }
  return groups;
}

export const featuredProducts = () => {
  const f = products.filter((p) => p.featured);
  return (f.length ? f : products).slice(0, 3);
};
