"use client";

import { useCart } from "@/lib/cart";
import { siteConfig } from "@/config/site";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function finishOrder() {
    if (!name || !phone) {
      alert("Preencha nome e telefone");
      return;
    }

    let message = `Olá! Quero fazer um pedido:%0A%0A`;

    items.forEach((item) => {
      message += `• ${item.name} (${item.quantity}x) - R$ ${item.price.toFixed(
        2
      )}%0A`;
    });

    message += `%0ATotal: R$ ${total.toFixed(2)}%0A`;
    message += `Pagamento: Pix%0A`;
    message += `Nome: ${name}%0A`;
    message += `Telefone: ${phone}`;

    const url = `https://wa.me/${siteConfig.whatsapp}?text=${message}`;

    window.open(url, "_blank");
    clear();
  }

  if (items.length === 0) {
    return (
      <main className="max-w-4xl mx-auto p-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h1>
        <Link href="/" className="text-[var(--color-primary)] hover:underline">
          Voltar para a loja
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      {/* Formulário */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Finalizar compra</h1>

        <div className="border rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Nome</label>
            <input
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              placeholder="Seu nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">Telefone</label>
            <input
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              placeholder="Seu WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button
            onClick={finishOrder}
            className="w-full bg-[var(--color-primary)] hover:opacity-90 transition text-white py-4 rounded-xl text-lg font-semibold"
          >
            Finalizar pedido no WhatsApp
          </button>

          <p className="text-xs text-gray-500 text-center">
            Você será redirecionado para o WhatsApp para concluir o atendimento.
          </p>
        </div>
      </div>

      {/* Resumo */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Resumo do pedido</h2>

        <div className="border rounded-2xl p-6 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.quantity}x {item.name}
              </span>
              <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>R$ {total.toFixed(2)}</span>
          </div>

          <div className="text-sm text-gray-600">
            💳 Pagamento via Pix <br />
            🚚 Entrega combinada via WhatsApp
          </div>
        </div>
      </div>
    </main>
  );
}
