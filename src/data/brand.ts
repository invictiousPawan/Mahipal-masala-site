/** Everything brand-specific lives here. Edit once, updates everywhere. */
export const brand = {
  name: "Mahipal",
  fullName: "Mahipal Masala",
  established: 2008,
  tagline: "Desh Ko Swad",
  motto: "Real Taste. Real Purity.",
  description:
    "Discover authentic spice blends and traditional pickles from Mahipal, a family business making rich aroma and flavour since 2008.",
  currency: "Rs.",
  logo: { src: "/images/brand/logo.png", width: 502, height: 221 },
  siteUrl: "https://www.example.com", // TODO: your real domain
  phone: "+977 00 0000 0000", // TODO
  email: "hello@example.com", // TODO
  address: "Your address, City, Country", // TODO
  social: {
    instagram: "https://instagram.com/yourbrand",
    facebook: "https://facebook.com/yourbrand",
    tiktok: "https://tiktok.com/@yourbrand",
  },
  /** Swap these for your own photography at any time. */
  images: {
    intro: "/images/products/garam-masala.webp",
    introDetail: "/images/ingredients/cinnamon.jpg",
    story: "/images/recipes/biryani.jpg",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/#story" },
    { label: "Masalas", href: "/#masalas" },
    { label: "Ingredients", href: "/#ingredients" },
    { label: "Product List", href: "/products" },
    { label: "Contact", href: "/#contact" },
  ],
  highlights: [
    { value: "100%", label: "Authentic Taste" },
    { value: "Hand-picked", label: "Carefully Selected Spices" },
    { value: "Traditional", label: "Blending" },
    { value: "Everyday", label: "Made for Everyday Cooking" },
  ],
};
export type Brand = typeof brand;
