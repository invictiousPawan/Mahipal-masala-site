import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductList from "@/components/ProductList";
import { brand } from "@/data/brand";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: `Product List & Prices — ${brand.name} Masalas & Spices`,
  description: `Browse every ${brand.name} masala and spice with pack sizes, prices and ingredients.`,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <Navbar solid />
      <main className="min-h-screen bg-cream px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <header className="mb-12 max-w-3xl">
            <h1 className="font-display text-5xl font-bold leading-[1.02] text-ink sm:text-6xl md:text-7xl">Product List</h1>
            <p className="mt-5 text-lg text-ink/70">
              {products.length} masalas, spices and pickles with pack sizes, prices and ingredients.
            </p>
          </header>
          <ProductList />
        </div>
      </main>
      <Footer />
    </>
  );
}
