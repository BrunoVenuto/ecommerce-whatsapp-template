"use client";

import { useCart } from "@/lib/cart";
import { useToast } from "@/components/Toast";

interface Props {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
}

export default function ProductClient({ product }: Props) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  function handleAdd() {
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
    <button
      onClick={handleAdd}
      className="w-full bg-[var(--color-primary)] text-white py-4 rounded-xl text-lg font-semibold"
    >
      Adicionar ao carrinho
    </button>
  );
}
