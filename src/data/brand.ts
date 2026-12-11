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
  siteUrl: "https://www.mahipalmasala.com.np", // TODO: your real domain
  phone: "+977-9854026956 /+977-9819603939", // TODO
  email: "mahipalmasala@gmail.com", // TODO
  address: "Sita chowk, Janakpur dham-1, Nepal", // TODO
  social: {
    instagram: "https://mahipalmasalapickle37.com/yourbrand",
    facebook: "https://https://www.facebook.com/profile.php?id=61594378112995&__tn__=%2Cd.com/yourbrand",
    tiktok: "https://tiktok.com/@mahipalmasala",
  },
  /** Swap these for your own photography at any time. */
  images: {
    intro: "/images/products/garam-masala.webp",
    introDetail: "/images/ingredients/cinnamon.jpg",
    story: "/images/brand/logos.png",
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
