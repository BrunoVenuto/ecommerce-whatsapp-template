import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center text-sm text-gray-500">
        <p className="font-semibold text-gray-700 mb-1">
          {siteConfig.name}
        </p>

        <p>{siteConfig.footer.text}</p>

        <p className="mt-4 text-xs">
          © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
