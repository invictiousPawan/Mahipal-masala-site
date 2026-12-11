import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import ProductShowcase from "@/components/ProductShowcase";
import Ingredients from "@/components/Ingredients";
import WhyUs from "@/components/WhyUs";
import Recipes from "@/components/Recipes";
import Story from "@/components/Story";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <ProductShowcase />
        <Ingredients />
        <WhyUs />
        <Recipes />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
