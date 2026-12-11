export interface Dish {
  id: string;
  name: string;
  image: string;
  /** Which masala it pairs with (display only) */
  madeWith: string;
}

export const dishes: Dish[] = [
  { id: "biryani", name: "Chicken Biryani", image: "/images/recipes/biryani.jpg", madeWith: "Biryani Masala" },
  { id: "mutton", name: "Mutton Curry", image: "/images/recipes/mutton-curry.jpg", madeWith: "Meat Masala" },
  { id: "paneer", name: "Paneer Curry", image: "/images/recipes/paneer-curry.jpg", madeWith: "Kitchen King Masala" },
  { id: "fish", name: "Fish Curry", image: "/images/recipes/fish-curry.jpg", madeWith: "Fish Curry Masala" },
  { id: "momo", name: "Steamed Momo", image: "/images/recipes/momo.jpg", madeWith: "Momo Masala" },
  { id: "pani-puri", name: "Pani Puri", image: "/images/recipes/pani-puri.jpg", madeWith: "Pani Puri Masala" },
  { id: "chaat", name: "Fruit Chaat", image: "/images/recipes/fruit-chaat.jpg", madeWith: "Chat Masala" },
  { id: "jaljeera", name: "Jaljeera", image: "/images/recipes/jaljeera.jpg", madeWith: "Jaljeera Masala" },
];
