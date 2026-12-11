"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import SafeImage from "./SafeImage";
import { groupProducts } from "@/lib/catalog";
import { formatPrice, sizeColumns, type Product } from "@/data/products";
import { brand } from "@/data/brand";

function Row({ p, cols }: { p: Product; cols: string[] }) {
  const hasPrices = !!p.prices && Object.keys(p.prices).length > 0;
  const poster = p.imageStyle === "poster";
  return (
    <li id={p.id} style={{ "--cols": cols.length } as React.CSSProperties} className="scroll-mt-28 grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-3 py-5 md:grid-cols-[6rem_1fr_repeat(var(--cols),6.5rem)] md:gap-x-6">
      <div className="relative h-24 w-[4.5rem] md:h-28 md:w-24">
        <SafeImage
          src={p.image}
          alt={`${brand.name} ${p.name}`}
          fill
          sizes="96px"
          className={poster ? "rounded-[3px] object-cover" : "object-contain drop-shadow-[0_8px_8px_rgba(58,11,13,0.25)]"}
          fallbackColor={p.accent}
          label={p.name}
        />
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold text-ink md:text-3xl">{p.name}</h3>
        <p className="mt-1 max-w-md text-sm text-ink/65">{p.description}</p>
        {p.ingredients && (
          <details className="group mt-2 max-w-md text-sm">
            <summary className="cursor-pointer text-chili underline decoration-chili/40 underline-offset-4 marker:content-none hover:decoration-chili">
              Ingredients
            </summary>
            <p className="mt-2 leading-relaxed text-ink/70">{p.ingredients}</p>
          </details>
        )}
      </div>

      {hasPrices ? (
        <div className="col-span-2 flex flex-wrap gap-2 md:contents">
          {cols.map((s) => {
            const v = p.prices?.[s];
            return (
              <p
                key={s}
                className={`${v === undefined ? "hidden md:block" : ""} rounded-full bg-beige px-3 py-1 text-sm text-ink md:bg-transparent md:p-0 md:text-right md:text-lg`}
              >
                <span className="text-brown md:sr-only">{s} </span>
                {v === undefined ? <span aria-label="Not available" className="text-ink/30">&ndash;</span> : <span className="font-semibold text-maroon">{formatPrice(v, brand.currency)}</span>}
              </p>
            );
          })}
        </div>
      ) : (
        <p className="col-span-2 text-sm text-brown md:col-[3/-1] md:text-right">
          {p.weight ? `${p.weight}. ` : ""}Price on request
        </p>
      )}
    </li>
  );
}

export default function ProductList() {
  const all = useMemo(() => groupProducts(), []);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all
      .filter((g) => active === "all" || g.category.id === active)
      .map((g) => ({
        ...g,
        items: q ? g.items.filter((p) => `${p.name} ${p.ingredients ?? ""}`.toLowerCase().includes(q)) : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [all, query, active]);

  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm transition-colors ${on ? "border-maroon bg-maroon text-cream" : "border-ink/20 text-ink hover:border-maroon"}`;

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")} className={chip(active === "all")}>All</button>
          {all.map(({ category }) => (
            <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => setActive(category.id)} className={chip(active === category.id)}>
              {category.name}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search products or ingredients</span>
          <Search aria-hidden size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search masala or ingredient"
            className="w-full rounded-full border border-ink/20 bg-cream py-2.5 pl-11 pr-4 text-sm outline-none focus:border-maroon"
          />
        </label>
      </div>

      {groups.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-display text-3xl text-maroon">No products match &ldquo;{query}&rdquo;.</p>
          <button type="button" onClick={() => { setQuery(""); setActive("all"); }} className="mt-5 text-chili underline underline-offset-8">
            Clear search and filters
          </button>
        </div>
      ) : (
        groups.map(({ category, items }) => {
          const cols = sizeColumns(items);
          return (
          <section key={category.id} aria-labelledby={`list-${category.id}`} className="mt-14">
            <h2 id={`list-${category.id}`} className="font-display text-3xl font-bold text-maroon md:text-4xl">{category.name}</h2>
            <div aria-hidden style={{ "--cols": cols.length } as React.CSSProperties} className="mt-5 hidden grid-cols-[6rem_1fr_repeat(var(--cols),6.5rem)] gap-x-6 border-b-2 border-maroon/80 pb-2 text-sm font-medium text-brown md:grid">
              <span />
              <span>Product</span>
              {cols.map((s) => <span key={s} className="text-right">{s}</span>)}
            </div>
            <ul className="divide-y divide-ink/10 border-t border-ink/10 md:border-t-0">
              {items.map((p) => <Row key={p.id} p={p} cols={cols} />)}
            </ul>
          </section>
          );
        })
      )}

      <p className="mt-14 max-w-xl text-sm text-ink/60">
        Prices are in {brand.currency} per pack and may change. For current rates, bulk orders or wholesale,{" "}
        <Link href="/#contact" className="text-chili underline underline-offset-4">contact us</Link>.
      </p>
    </div>
  );
}
