import { products } from "@/config/products";
import ProductCard from "@/components/ProductCard";

interface Props {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;

  const query = q?.toLowerCase() || "";

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query)
  );

  return (
    <main className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">
        Resultados para: "{q || ""}"
      </h1>

      {filtered.length === 0 && <p>Nenhum produto encontrado.</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
