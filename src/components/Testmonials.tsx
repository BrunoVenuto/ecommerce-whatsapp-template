import { siteConfig } from "@/config/site";

export default function Testimonials() {
  return (
    <section className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          O que nossos clientes dizem
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {siteConfig.testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-600 mb-4 text-sm">“{t.text}”</p>
              <p className="font-semibold text-sm text-gray-800">— {t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
