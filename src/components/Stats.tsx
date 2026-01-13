"use client";

import { siteConfig } from "@/config/site";
import { useEffect, useState } from "react";

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = 16;
    const increment = value / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{display.toLocaleString("pt-BR")}</span>;
}

export default function Stats() {
  return (
    <section className="bg-white py-12 md:py-16 border-y">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {siteConfig.stats.map((stat, index) => (
          <div key={index}>
            <div className="text-3xl md:text-4xl font-bold text-[var(--color-primary)]">
              <AnimatedNumber value={stat.value} />
              {stat.suffix}
            </div>
            <div className="text-gray-600 mt-2 text-sm md:text-base">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
