import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Hero() {
  return (
    <section className="bg-[var(--color-secondary)] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* TEXTO */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {siteConfig.hero.title}
          </h1>

          <p className="text-gray-300 mb-6 text-base md:text-lg">
            {siteConfig.hero.subtitle}
          </p>

          <Link
            href="#produtos"
            className="inline-block bg-[var(--color-primary)] px-6 py-3 rounded-lg font-semibold"
          >
            {siteConfig.hero.cta}
          </Link>
        </div>

        {/* IMAGEM */}
        <div className="relative flex justify-center">
          <div className="absolute w-72 h-72 bg-[var(--color-primary)] opacity-20 blur-3xl rounded-full"></div>

          <img
            src={siteConfig.heroImage}
            alt="Produto em destaque"
            className="relative w-64 md:w-96 object-contain"
          />
        </div>
      </div>
    </section>
  );
}
