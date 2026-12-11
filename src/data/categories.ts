export interface Category {
  id: string;
  name: string;
  description: string;
}

/** Order here = order on the page. Categories with no products are skipped automatically. */
export const categories: Category[] = [
  { id: "signature", name: "Signature Masalas", description: "Our most loved spice blends, crafted the traditional way. From the warmth of Garam Masala to the festive aroma of Biryani, these are the masalas that make a meal feel like home." },
  { id: "curry", name: "Curry & Gravy Masalas", description: "Built for meat, fish and vegetable curries." },
  { id: "street", name: "Chaat & Street Food", description: "Tangy, bright and made for sharing." },
  { id: "pure", name: "Pure Spices", description: "Single-origin powders for everyday cooking." },
  { id: "pickles", name: "Pickles", description: "Traditional family recipes, packed in oil." },
];
