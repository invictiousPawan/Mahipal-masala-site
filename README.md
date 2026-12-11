# Mahipal Masala — brand site (Next.js 14, TypeScript, Tailwind, Framer Motion)

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Pages
- `/` brand showcase (hero, masalas, ingredients, dishes, story, contact)
- `/products` product list: search, category filter, 25g/50g/100g prices, ingredients

## Add a product (the only file you touch)
Drop the image in `public/images/products/`, then add an entry to `src/data/products.ts`:

    { id: "chicken-masala", name: "Chicken Masala", category: "curry",
      description: "…", image: "/images/products/chicken-masala.webp", prices: { "50g": 70, "100g": 120 }, ingredients: "…", accent: "#c4161c" }

`category` matches a category `id` (or name) in `src/data/categories.ts`. It is placed in the right section,
alternates layout and animates automatically. Unknown categories go to a "More Masalas" section.

## Other content
- `src/data/brand.ts` — name, tagline, contact, social links, nav, intro/story images, SEO description
- `src/data/ingredients.ts`, `src/data/recipes.ts` — ingredient and dish tiles
- Missing images show a tinted fallback, never a broken layout.

## Images
Pack shots are transparent WebP files in `public/images/products/` (cut out from your uploads). Chicken Masala needs `chicken-masala.webp`. The two pickle jars still use the earlier campaign posters (`imageStyle: "poster"`). Dish and spice photos in `recipes/` and `ingredients/` were cropped from
those posters. Replace them with dedicated photography (same file names) when available. The logo is `public/images/brand/logo.png`; the favicon is `src/app/icon.png`.

## Performance notes
- `npm run analyze` opens the bundle analyzer (`ANALYZE=true next build`).
- Animations use `LazyMotion` + `m.*` (lighter than `motion.*`). Always import `m`, never `motion`.
- Images: WebP via `next/image`, 1-day cache (`next.config.mjs`), `sharp` installed for self-hosting.
  If you host on Vercel or a fast server you may add `"image/avif"` back to `images.formats`.
- Blur placeholders for photos live in `src/data/blur.ts` (generated; regenerate when you replace a photo).
- Replacing an image under the same filename can show the old one for up to a day because of caching.
- Verify: `npm run build && npm run start`, then `npx lighthouse http://localhost:3000 --view`.

## Pickles
Each variety is one product; list every pack size in `prices` (e.g. `{ "400g": 175, "1kg": 300, "5kg": 1275 }`). The product list builds its price columns
from the sizes used in each category, so spices show 25g/50g/100g and pickles show 400g/1kg/5kg with no code changes.
Ingredient text on pickle products includes the pack's preservative declaration; keep it when you edit.
# Mahipal-masala-site
