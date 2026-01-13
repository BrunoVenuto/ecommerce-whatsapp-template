import { products } from "@/config/products";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Stats from "@/components/Stats";
import TrustBadges from "@/components/TrustBadges";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testmonials";


export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <TrustBadges />
      <HowItWorks />
      <Testimonials />
      <section id="produtos" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-10">Produtos em destaque</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
