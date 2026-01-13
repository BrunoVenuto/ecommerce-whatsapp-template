"use client";

import { products } from "@/config/products";
import { notFound, useRouter } from "next/navigation";
import ProductClient from "./ProductClient";

interface Props {
  params: {
    slug: string;
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  const router = useRouter();

  if (!product) return notFound();

  return (
    <main className="max-w-5xl mx-auto px-4 py-4 md:py-10">
      {/* TOPO COM VOLTAR */}
      <div className="mb-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-black"
        >
          ← Voltar
        </button>
      </div>

      <div className="md:grid md:grid-cols-2 md:gap-10">
        {/* IMAGEM */}
        <div className="bg-white rounded-xl p-4 flex items-center justify-center mb-6 md:mb-0">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[300px] md:max-h-[420px] object-contain"
          />
        </div>

        {/* INFO */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3">
            {product.name}
          </h1>

          <p className="text-xl md:text-2xl font-bold text-[var(--color-primary)] mb-4">
            R$ {product.price.toFixed(2)}
          </p>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <ProductClient product={product} />
        </div>
      </div>
    </main>
  );
}
