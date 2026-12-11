/** Pack sizes are free text such as "50g" or "5kg". Any size you use in `prices` becomes a column automatically. */
export type PackSize = string;

/** "400g" -> 400, "1kg" -> 1000, "4.5kg" -> 4500 (used only for sorting). */
export const toGrams = (size: string) => {
  const n = parseFloat(size);
  return /kg/i.test(size) ? n * 1000 : n;
};

export interface Product {
  id: string;
  name: string;
  /** Category id (e.g. "signature") or the category's display name. */
  category: string;
  description: string;
  /** Path under /public. Missing files fall back gracefully. */
  image: string;
  featured?: boolean;
  badge?: string;
  /** Prices per pack size. Leave out a size that is not sold; leave out `prices` for "price on request". */
  prices?: Record<PackSize, number>;
  /** Shown on the product list page (from the ingredient register). */
  ingredients?: string;
  /** "pack" = transparent pack shot (default). "poster" = full campaign poster. */
  imageStyle?: "pack" | "poster";
  /** Shown only when there are no prices (e.g. pickle jar size). */
  weight?: string;
  /** Glow colour behind the pack, taken from the packaging. */
  accent?: string;
}

/**
 * ADD / EDIT / REMOVE products here. No UI changes needed.
 * Layout alternates automatically; categories come from categories.ts.
 * Prices are from the Mahipal A3 price list.
 */
export const products: Product[] = [
  {
    id: "garam-masala",
    name: "Garam Masala",
    category: "signature",
    description: "A warming blend of cinnamon, cardamom, clove and peppercorn for deep, rounded flavour.",
    image: "/images/products/garam-masala.webp",
    featured: true,
    badge: "Signature",
    prices: { "25g": 45, "50g": 90, "100g": 160 },
    ingredients: "Black Pepper, Cloves, Cinnamon or Cassia Bark, Mace, Black and Green Cardamom Pods, Cassia Leaf, Cumin, Coriander, Dry Ginger and Anistar.",
    accent: "#d4502a",
  },
  {
    id: "kitchen-king-masala",
    name: "Kitchen King Masala",
    category: "signature",
    description: "One rich, balanced blend for paneer, vegetables and everything in between.",
    image: "/images/products/kitchen-king-masala.webp",
    featured: true,
    badge: "Bestseller",
    prices: { "50g": 75, "100g": 125 },
    ingredients: "Coriander, Cumin, Turmeric, Black Pepper, Garlic, Dry Ginger, Mace, Cardamom, Cardamom Seed, Bengal Gram, Nutmeg, Fenugreek, Poppy Seed, Chilli, Cassia, Clove, Caraway, Anistar, Dry Fenugreek Leaf, Common Salt, Asafoetida, Mustard and Black Cardamom.",
    accent: "#2a3a9a",
  },
  {
    id: "biryani-masala",
    name: "Biryani Masala",
    category: "signature",
    description: "Fragrant, layered spices that turn rice and meat into a celebration dish.",
    image: "/images/products/biryani-masala.webp",
    badge: "Festive",
    prices: { "25g": 35, "50g": 70, "100g": 120 },
    ingredients: "Cumin, Cassia, Caraway, Black Pepper, Cardamom, Nutmeg, Mace, Chilli, Cassia Leaf, Dry Fenugreek Leaf, Turmeric, Clove, Coriander and Black Cardamom.",
    accent: "#e0a300",
  },
  {
    id: "meat-masala",
    name: "Meat Masala",
    category: "curry",
    description: "A bold, balanced blend of spices for slow-cooked, deeply savoury meat curries.",
    image: "/images/products/meat-masala.webp",
    featured: true,
    prices: { "25g": 40, "50g": 70, "100g": 120 },
    ingredients: "Chilli, Cumin, Black Pepper, Coriander, Cassia, Clove, Cassia Leaf, Garlic, Cardamom, Anistar, Fennel Seed, Dry Fenugreek Leaf, Mint Leaf, Mustard, Dry Ginger, Turmeric, Bengal Gram and Common Salt.",
    accent: "#5b2a86",
  },
  {
    id: "chicken-masala",
    name: "Chicken Masala",
    category: "curry",
    description: "A rich, aromatic blend made to bring out the best in chicken curries.",
    image: "/images/products/chicken-masala.webp", // TODO: add pack photo
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Coriander, Chilli, Cumin, Black Pepper, Garlic, Dry Ginger, Cassia, Mace, Nutmeg, Clove, Black Cardamom, Poppy Seeds, Cardamom Seeds, Fenugreek Leaf, Black Gram, Bengal Gram, Asafoetida, Common Salt and Turmeric.",
    accent: "#c4501a",
  },
  {
    id: "fish-curry-masala",
    name: "Fish Curry Masala",
    category: "curry",
    description: "Rich, bold flavour made for fish dishes, with a tangy tamarind note.",
    image: "/images/products/fish-curry-masala.webp",
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Chilli, Coriander, Tamarind, Dry Ginger, Turmeric, Garlic, Cumin and Curry Leaves.",
    accent: "#d12a24",
  },
  {
    id: "sabji-masala",
    name: "Sabji Masala",
    category: "curry",
    description: "A simple, full-flavoured blend for everyday vegetables.",
    image: "/images/products/sabji-masala.webp",
    badge: "Everyday",
    prices: { "25g": 35, "50g": 65, "100g": 120 },
    ingredients: "Coriander, Chilli, Dry Mango, Turmeric, Cumin, Cassia Leaf, Black Pepper, Clove, Nutmeg, Common Salt, Dry Ginger and Black Cardamom.",
    accent: "#6fa81f",
  },
  {
    id: "chat-masala",
    name: "Chat Masala",
    category: "street",
    description: "Black salt, dry mango and cumin: the tang that wakes up fruit, chaat and snacks.",
    image: "/images/products/chat-masala.webp",
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Rock Salt, Black Salt, Mint Leaf, Cumin, Dry Mango, Pomegranate Seed, Black Pepper, Dry Ginger, Chilli, Nutmeg, Asafoetida, Bishop's Weed and Malic Acid.",
    accent: "#1f6b3a",
  },
  {
    id: "pani-puri-masala",
    name: "Pani Puri Masala",
    category: "street",
    description: "Mint, cumin and black salt, ready to make tangy pani at home.",
    image: "/images/products/pani-puri-masala.webp",
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Rock Salt, Dry Mango, Cumin, Chilli, Black Salt, Mint Leaf, Black Pepper, Dry Ginger, Tamarind, Asafoetida, Bishop's Weed and Malic Acid.",
    accent: "#1c78d6",
  },
  {
    id: "jaljeera-masala",
    name: "Jaljeera Masala",
    category: "street",
    description: "The traditional taste of refreshment: cumin, mint and lemon in a glass.",
    image: "/images/products/jaljeera-masala.webp",
    badge: "Refreshing",
    prices: { "50g": 70, "100g": 160 },
    accent: "#7aa92a",
  },
  {
    id: "momo-masala",
    name: "Momo Masala",
    category: "street",
    description: "Spice up your momo: aromatic, tangy and made for achar and fillings alike.",
    image: "/images/products/momo-masala.webp",
    badge: "Local Favourite",
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Coriander, Cumin, Chilli, Dry Ginger, Black Pepper, Fenugreek, Garlic, Turmeric, Cloves, Cassia Leaves, Black Cardamom, Cassia, Fennel, Common Salt and Malic Acid.",
    accent: "#cc2a5a",
  },
  {
    id: "noodles-masala",
    name: "Noodles Masala",
    category: "street",
    description: "A peppery, aromatic seasoning for chowmein and stir-fried noodles.",
    image: "/images/products/noodles-masala.webp",
    prices: { "50g": 70, "100g": 120 },
    ingredients: "Black Pepper, Turmeric, Coriander, Fenugreek, Cardamom, Dry Ginger, Cinnamon, Nutmeg, Mace and other spices.",
    accent: "#2a8fd0",
  },
  {
    id: "kashmiri-mirch",
    name: "Kashmiri Mirch",
    category: "pure",
    description: "Deep red colour and gentle heat, for curries that look as good as they taste.",
    image: "/images/products/kashmiri-mirch.webp",
    prices: { "50g": 90, "100g": 165 },
    ingredients: "Chilli. Chilli powder in this package contains an admixture of not more than 2% Rice Bran Edible Oil.",
    accent: "#b3121b",
  },
  {
    id: "cumin-powder",
    name: "Cumin Powder",
    category: "pure",
    description: "Carefully selected cumin seeds, ground for rich aroma in every spoon.",
    image: "/images/products/cumin-powder.webp",
    prices: { "50g": 70, "100g": 120 },
    accent: "#c9a21c",
  },
  {
    id: "black-pepper-powder",
    name: "Black Pepper Powder",
    category: "pure",
    description: "Pure ground black pepper: sharp, bright and full of aroma.",
    image: "/images/products/black-pepper-powder.webp",
    prices: { "50g": 130, "100g": 240 },
    ingredients: "Black Pepper Seeds.",
    accent: "#4a4a40",
  },
  {
    id: "kasuri-methi",
    name: "Kasuri Methi",
    category: "pure",
    description: "Dried fenugreek leaf that adds a savoury, slightly bitter fragrance to gravies and breads.",
    image: "/images/products/kasuri-methi.webp",
    ingredients: "Dry Fenugreek Leaf.",
    accent: "#1f7a3a",
  },
  {
    id: "mixed-pickle",
    name: "Mixed Pickle",
    category: "pickles",
    description: "A traditional mix of vegetables and spices, preserved in oil.",
    image: "/images/products/mixed-pickle.webp",
    prices: { "400g": 175, "1kg": 300, "5kg": 1275 },
    accent: "#d4780f",
  },
  {
    id: "extra-hot-mixed-pickle",
    name: "Extra Hot Mixed Pickle",
    category: "pickles",
    description: "Mango, bottle gourd, carrot, green chilli, lemon and cauliflower in mustard oil. Big heat, family-size jar.",
    image: "/images/products/mixed-pickle-4-5kg.webp",
    imageStyle: "poster",
    badge: "Extra Hot",
    prices: { "4.5kg": 750 },
    ingredients: "Mixed Vegetable Pieces 65% (Mango Pieces 17%, Bottle Gourd Pieces 17%, Carrot Pieces 14%, Green Chilli Pieces 6%, Lemon Pieces 6%, Cauliflower Pieces 5%), Edible Common Salt, Water, Spices and Condiments 6.5% (Chilli Powder, Fenugreek Whole, Fenugreek Powder, Fennel Whole, Fennel Powder, Mustard Powder, Kalonji, Paprika Oleoresin, Turmeric Powder), Mustard Oil, Acidity Regulator (INS 260) and Preservative (INS 211). Contains permitted Class-II preservatives (INS-211).",
    accent: "#9c1414",
  },
  {
    id: "mango-pickle",
    name: "Mango Pickle",
    category: "pickles",
    description: "Tangy mango pieces in oil with fenugreek, fennel, mustard and chilli.",
    image: "/images/products/mango-pickle.webp",
    badge: "Extra Hot",
    prices: { "400g": 240, "1kg": 360, "5kg": 1650 },
    ingredients: "Mango Pieces 65%, Edible Common Salt, Water, Spices and Condiments 6.5% (Chilli Powder, Fenugreek Whole, Fenugreek Powder, Fennel Whole, Fennel Powder, Mustard Powder, Kalonji, Paprika Oleoresin, Turmeric Powder), Mustard Oil, Acidity Regulator (INS 260) and Preservative (INS 211). Contains permitted Class-II preservatives (INS-211).",
    accent: "#4f8a2a",
  },
  {
    id: "lemon-pickle",
    name: "Lemon Pickle",
    category: "pickles",
    description: "Lemon pickle in groundnut oil with garlic, fenugreek, mustard and curry leaves.",
    image: "/images/products/lemon-pickle.webp",
    prices: { "400g": 175, "1kg": 300, "5kg": 1350 },
    ingredients: "Lemon, Salt, Groundnut Oil, Chilli Powder, Garlic, Fenugreek, Mustard, Cumin, Turmeric, Curry Leaves. Contains permitted Class-II preservatives (INS-211).",
    accent: "#c9b81f",
  },
  {
    id: "amala-pickle",
    name: "Amala Pickle",
    category: "pickles",
    description: "Amla and jaggery with lemon and warming spices, in oil.",
    image: "/images/products/amala-pickle.webp",
    prices: { "400g": 175, "1kg": 300, "5kg": 1400 },
    ingredients: "Amla (40%), Jaggery, Lemon (7%), Sunflower Oil, Spices and Condiments (Mustard, Fenugreek, Chilli, Turmeric, Cumin, Clove, Coriander, Ajwain, Nutmeg, Cardamom, Kalonji, Cinnamon, Black Pepper, Ginger, Asafoetida), Iodised Salt, Sesame Seeds, Watermelon Seeds, Flaxseeds, Preservative (INS 211). Contains permitted Class-II preservatives (INS-211).",
    accent: "#c4501a",
  },
  {
    id: "karela-pickle",
    name: "Karela Pickle",
    category: "pickles",
    description: "Bitter gourd pieces with tamarind, mustard and cumin, in oil.",
    image: "/images/products/karela-pickle.webp",
    prices: { "400g": 160, "1kg": 275, "5kg": 1200 },
    ingredients: "Bitter Gourd Pieces (41%), Iodised Salt, Refined Rice Bran Oil (100% Natural), Lime Juice, Chilli Powder, Tamarind Extract, Mustard Seeds, Cumin Powder, Fenugreek Powder, Dried Chillies, Acidity Regulator (E260 & E330), Turmeric Powder, Curry Leaves and Asafoetida. Contains permitted Class-II preservatives (INS-211).",
    accent: "#4a6a1f",
  },
  {
    id: "garlic-pickle",
    name: "Garlic Pickle",
    category: "pickles",
    description: "Whole garlic in oil with Kashmiri chilli, cumin, fenugreek and fennel.",
    image: "/images/products/garlic-pickle.webp",
    badge: "Extra Hot",
    prices: { "400g": 220, "1kg": 420, "5kg": 1800 },
    ingredients: "Garlic Whole, Acidity Regulator (260), Sugar, Iodised Salt, White Oil, Rice Bran Oil, Red Chilli Powder (1%), Kashmiri Red Chilli Powder (1.2%), Cumin Seeds (0.9%), Fenugreek Seeds (0.8%), Fennel Seeds (0.5%), Coriander Seeds (0.3%), Turmeric Powder (0.2%). Contains permitted Class-II preservatives (INS-211).",
    accent: "#3b5a9a",
  },
  {
    id: "green-chilli-pickle",
    name: "Green Chilli Pickle",
    category: "pickles",
    description: "Green chilli and cabbage in oil with mixed spices, for real heat.",
    image: "/images/products/green-chilli-pickle.webp",
    badge: "Extra Hot",
    ingredients: "Green Chilli, Canola Oil, Cabbage, Salt, Mixed Spices, Vinegar, Sodium Benzoate as preservative. Contains permitted Class-II preservatives (INS-211).",
    accent: "#b3121b",
  },
];

/** [size, price] pairs, smallest pack first. */
export const sortedPrices = (p: Product): [string, number][] =>
  Object.entries(p.prices ?? {}).sort((a, b) => toGrams(a[0]) - toGrams(b[0]));

/** Column headings for a group of products: every size used, smallest first. */
export const sizeColumns = (items: Product[]): string[] =>
  Array.from(new Set(items.flatMap((p) => Object.keys(p.prices ?? {})))).sort((a, b) => toGrams(a) - toGrams(b));

export const formatPrice = (amount: number, currency = "Rs.") => `${currency} ${amount}`;
