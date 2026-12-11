import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { dishes } from "@/data/recipes";

/** Magazine-style mosaic. Spans repeat on a 6-item pattern, so adding dishes just works. */
const spans = [
  "md:col-span-3 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-3 aspect-[4/3]",
  "md:col-span-2 aspect-[4/3]",
  "md:col-span-2 aspect-[4/3]",
  "md:col-span-2 aspect-[4/3]",
  "md:col-span-3 aspect-[4/3]",
];

export default function Recipes() {
  return (
    <section id="kitchen" className="bg-beige px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-4xl">
          <h2 className="font-display text-5xl font-bold leading-[1.02] text-ink sm:text-7xl">One Masala. Endless Possibilities.</h2>
          <p className="mt-6 max-w-xl text-lg text-ink/70">From a slow-cooked curry to a street-side snack, here is what the Mahipal kitchen makes.</p>
        </Reveal>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-6 md:auto-rows-[15rem] lg:auto-rows-[17rem]">
          {dishes.map((d, i) => (
            <Reveal as="li" key={d.id} delay={(i % 3) * 0.08} className={`group relative overflow-hidden rounded-[4px] ${spans[i % spans.length]}`}>
              <SafeImage src={d.image} alt={d.name} fill sizes="(min-width:768px) 40vw, 90vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" label={d.name} />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-5 text-cream">
                <p className="font-display text-2xl font-bold sm:text-3xl">{d.name}</p>
                <p className="text-sm text-cream/75">Made with {d.madeWith}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
