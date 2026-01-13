import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { siteConfig } from "@/config/site";
import { ToastProvider } from "@/components/Toast";

export const metadata = {
  title: "Loja",
  description: "Template de loja WhatsApp + Pix",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className="min-h-screen flex flex-col"
        style={
          {
            "--color-primary": siteConfig.theme.primary,
            "--color-secondary": siteConfig.theme.secondary,
          } as React.CSSProperties
        }
      >
        <ToastProvider>
          <CartProvider>
            <Header />

            <main className="flex-1">{children}</main>

            <Footer />
            <FloatingCTA />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
