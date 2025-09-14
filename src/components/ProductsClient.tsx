// src/components/ProductsClient.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export default function ProductsClient({products,categories,}: {products: Product[];categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = minPrice === "" ? -Infinity : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);

    return products.filter((p) => {
      const byQuery = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const byCategory = category === "all" || p.category === category;
      const byPrice = p.price >= min && p.price <= max;
      return byQuery && byCategory && byPrice;
    });
  }, [products, query, category, minPrice, maxPrice]);

  return (
    <section>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
        <div>
          <label className="block text-xs mb-1">Search</label>
          <input
            inputMode="search"
            className="w-full px-3 py-2 border rounded-lg outline-none"
            placeholder="Search title/description…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs mb-1">Category</label>
          <select
            className="w-full px-3 py-2 border rounded-lg"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs mb-1">Min Price</label>
          <input
            type="number"
            inputMode="decimal"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="e.g. 10"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs mb-1">Max Price</label>
          <input
            type="number"
            inputMode="decimal"
            className="w-full px-3 py-2 border rounded-lg"
            placeholder="e.g. 100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filtered.map((p) => (
          <li
            key={p.id}
            className="border rounded-xl p-3 flex flex-col items-center gap-2 shadow-sm"
          >
            <Link href={`/Product/${p.id}`}>
              <img src={p.image} alt={p.title} className="h-36 object-contain" />
            <div className="font-semibold text-center">{p.title}</div>
            <div className="text-xs text-gray-500">{p.category}</div>
            <div className="font-bold">${p.price.toFixed(2)}</div>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-4">No products match your filters.</p>
      )}
    </section>
  );
}
