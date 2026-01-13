"use client";

import { getWhatsappLink } from "@/lib/whatsapp";

export default function FloatingCTA() {
    return (
        <a
            href={getWhatsappLink("Olá! Preciso de ajuda.")}
            target="_blank"
            className="fixed bottom-5 right-5 z-50 bg-green-500 text-white px-4 py-4 rounded-full shadow-lg flex items-center justify-center font-semibold animate-shake"
            aria-label="Precisa de ajuda?"
        >
            {/* TEXTO NO DESKTOP */}
            <span className="hidden md:inline">Precisa de ajuda?</span>

            {/* ÍCONE NO MOBILE */}
            {/* ÍCONE NO MOBILE */}
            <span className="md:hidden text-xl">💬</span>

        </a>
    );
}
