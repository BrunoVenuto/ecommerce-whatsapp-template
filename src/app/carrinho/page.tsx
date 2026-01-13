"use client";

import { useCart } from "@/lib/cart";
import { getWhatsappLink } from "@/lib/whatsapp";

export default function CartPage() {
  const { items, removeItem, clear } = useCart();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-4">Carrinho</h1>
        <p className="text-gray-500">Seu carrinho está vazio.</p>
      </main>
    );
  }

  const message = `
Pedido:

${items
  .map(
    (item) =>
      `• ${item.quantity}x ${item.name} — R$ ${item.price.toFixed(2)}`
  )
  .join("\n")}

Total: R$ ${total.toFixed(2)}
`;

  return (
    <main className="max-w-6xl mx-auto px-4 py-6 md:py-10 grid md:grid-cols-3 gap-6 md:gap-8">
      {/* LISTA */}
      <div className="md:col-span-2 space-y-3 md:space-y-4">
        <h1 className="text-2xl font-bold mb-2 md:mb-4">Carrinho</h1>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 md:gap-4 border rounded-xl p-3 md:p-4 bg-white"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 md:w-20 md:h-20 object-contain bg-gray-100 rounded-lg"
            />

            <div className="flex-1">
              <h3 className="font-medium text-sm md:text-base leading-snug">
                {item.name}
              </h3>
              <p className="text-xs md:text-sm text-gray-500">
                {item.quantity}x — R$ {item.price.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500 text-sm md:text-base"
            >
              Remover
            </button>
          </div>
        ))}
      </div>

      {/* RESUMO */}
      <div className="border rounded-xl p-4 md:p-6 h-fit bg-white">
        <h2 className="text-lg md:text-xl font-bold mb-4">Resumo</h2>

        <div className="flex justify-between mb-4 text-base md:text-lg">
          <span>Total</span>
          <span className="font-bold">R$ {total.toFixed(2)}</span>
        </div>

        <a
          href={getWhatsappLink(message)}
          target="_blank"
          className="block text-center bg-[var(--color-primary)] text-white py-4 rounded-xl font-semibold text-base md:text-lg mb-3"
        >
          Finalizar pedido no WhatsApp
        </a>

        <button
          onClick={clear}
          className="block w-full text-center text-sm text-gray-500 hover:underline"
        >
          Limpar carrinho
        </button>
      </div>
    </main>
  );
}
