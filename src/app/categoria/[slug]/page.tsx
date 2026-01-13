import { products } from "@/config/products";
import { categories } from "@/config/categories";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";

interface Props {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: Props) {
  const { slug } = params;

  const category = categories.find((c) => c.slug === slug);

  if (!category) return notFound();

  const filteredProducts = products.filter(
    (p) => p.category === category.id
  );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-10">{category.name}</h1>

      {filteredProducts.length === 0 && (
        <p>Nenhum produto nesta categoria.</p>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
