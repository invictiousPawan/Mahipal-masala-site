import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { ingredients } from "@/data/ingredients";

export default function Ingredients() {
  return (
    <section id="ingredients" className="relative overflow-hidden bg-maroon px-5 py-24 text-cream md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-5xl font-bold leading-[1.02] sm:text-6xl xl:text-7xl">Where Every Flavour Begins</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-lg leading-relaxed text-cream/75">Every blend starts with carefully selected spices, chosen for aroma, freshness and consistency.</p>
          </Reveal>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
          {ingredients.map((ing, i) => (
            <li key={ing.id} className={i % 2 === 1 ? "md:translate-y-12" : ""}>
              <Reveal delay={(i % 4) * 0.08}>
                <figure className="group relative aspect-[4/5] overflow-hidden rounded-[4px] ring-1 ring-gold/25">
                  <SafeImage
                    src={ing.image}
                    alt={ing.name}
                    fill
                    sizes="(min-width:768px) 22vw, 45vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    fallbackColor={ing.color}
                    label={ing.name}
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <p className="font-display text-2xl font-bold sm:text-3xl">{ing.name}</p>
                    <p className="text-sm text-cream/75 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:translate-y-2 md:opacity-0">{ing.note}</p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
