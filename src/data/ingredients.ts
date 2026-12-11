export interface Ingredient {
  id: string;
  name: string;
  note: string;
  image: string;
  /** Used as a fallback tint if the image file is missing. */
  color: string;
}

export const ingredients: Ingredient[] = [
  { id: "cumin", name: "Cumin", note: "Earthy and warm", image: "/images/ingredients/cumin.jpg", color: "#a8872a" },
  { id: "coriander", name: "Coriander", note: "Citrusy and mellow", image: "/images/ingredients/coriander.jpg", color: "#b98f3c" },
  { id: "cardamom", name: "Cardamom", note: "Sweet and floral", image: "/images/ingredients/cardamom.jpg", color: "#7a8a3a" },
  { id: "cinnamon", name: "Cinnamon", note: "Woody and sweet", image: "/images/ingredients/cinnamon.jpg", color: "#9a5a2a" },
  { id: "clove", name: "Clove", note: "Deep and pungent", image: "/images/ingredients/clove.jpg", color: "#4a2a1a" },
  { id: "black-pepper", name: "Black Pepper", note: "Sharp and bright", image: "/images/ingredients/black-pepper.jpg", color: "#2a1a14" },
  { id: "turmeric", name: "Turmeric", note: "Golden and earthy", image: "/images/ingredients/turmeric.jpg", color: "#d9a010" },
  { id: "red-chili", name: "Red Chili", note: "Colour and heat", image: "/images/ingredients/red-chili.jpg", color: "#b3121b" },
];
