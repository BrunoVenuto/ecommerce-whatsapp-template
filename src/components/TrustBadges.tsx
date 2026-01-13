import { siteConfig } from "@/config/site";

export default function TrustBadges() {
  return (
    <section className="py-10 border-y bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {siteConfig.trustBadges.map((badge, i) => (
          <div
            key={i}
            className="font-semibold text-gray-700 text-sm md:text-base"
          >
            ✅ {badge}
          </div>
        ))}
      </div>
    </section>
  );
}
