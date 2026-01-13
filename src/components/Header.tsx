"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/lib/cart";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="font-bold text-lg text-[var(--color-primary)]">
          {siteConfig.name}
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/categoria/celulares" className="hover:text-[var(--color-primary)]">
            Celulares
          </Link>
          <Link href="/categoria/acessorios" className="hover:text-[var(--color-primary)]">
            Acessórios
          </Link>
          <Link href="/buscar" className="hover:text-[var(--color-primary)]">
            Buscar
          </Link>

          {/* CARRINHO ÍCONE */}
          <Link href="/carrinho" className="relative">
            <span className="text-2xl">🛒</span>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
        </nav>

        {/* BOTÃO MOBILE */}
        <div className="flex items-center gap-4 md:hidden">
          {/* CARRINHO MOBILE */}
          <Link href="/carrinho" className="relative">
            <span className="text-2xl">🛒</span>

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* HAMBURGUER */}
          <button className="text-2xl" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="flex flex-col p-4 gap-4">
            <Link onClick={() => setOpen(false)} href="/categoria/celulares">
              Celulares
            </Link>
            <Link onClick={() => setOpen(false)} href="/categoria/acessorios">
              Acessórios
            </Link>
            <Link onClick={() => setOpen(false)} href="/buscar">
              Buscar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
