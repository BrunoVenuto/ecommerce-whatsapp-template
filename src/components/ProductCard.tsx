"use client";

import { useCart } from "@/lib/cart";
import { useToast } from "@/components/Toast";
import { useRouter } from "next/navigation";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const router = useRouter();

  function handleAdd(e: React.MouseEvent) {
    e.stopPropagation(); // evita abrir o produto ao clicar no botão

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });

    showToast("Produto adicionado ao carrinho");
  }

  return (
    <div
      onClick={() => router.push(`/produto/${product.slug}`)}
      className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col cursor-pointer hover:shadow-md hover:-translate-y-1 transition-all"

    >
      <img
        src={product.image}
        alt={product.name}
        className="h-40 md:h-48 w-full object-contain bg-gray-100"
      />

      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-medium text-sm md:text-base line-clamp-2 mb-2">
          {product.name}
        </h3>

        <p className="text-[var(--color-primary)] font-bold text-base md:text-lg mb-3">
          R$ {product.price.toFixed(2)}
        </p>

        <button
          onClick={handleAdd}
          className="mt-auto bg-[var(--color-primary)] text-white py-3 rounded-lg font-semibold text-sm md:text-base"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}
