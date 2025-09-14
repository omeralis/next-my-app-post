"use client";

import { useEffect, useMemo, useState } from "react";

type AdminProduct = {
  id: string;            // uuid
  title: string;
  price: number;
  category: string;
  image?: string;
  description?: string;
  createdAt: string;     // ISO
};

const STORAGE_KEY = "admin.products";

export default function AdminProductsPage() {
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [query, setQuery] = useState("");

  // form state
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<string>("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  // load from localStorage once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  // persist on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.category.toLowerCase().includes(q) ||
        (it.description ?? "").toLowerCase().includes(q)
    );
  }, [items, query]);

  function resetForm() {
    setTitle("");
    setPrice("");
    setCategory("");
    setImage("");
    setDescription("");
  }

  function addItem(e: React.FormEvent) {
    e.preventDefault();
    // بسيط: تحقق من الحقول المطلوبة
    const priceNumber = Number(price);
    if (!title.trim()) return alert("Title is required");
    if (!category.trim()) return alert("Category is required");
    if (!price || isNaN(priceNumber) || priceNumber < 0) return alert("Price must be a valid number");

    const newItem: AdminProduct = {
      id: crypto.randomUUID(),
      title: title.trim(),
      category: category.trim(),
      price: Number(priceNumber.toFixed(2)),
      image: image.trim() || undefined,
      description: description.trim() || undefined,
      createdAt: new Date().toISOString(),
    };

    setItems((prev) => [newItem, ...prev]);
    resetForm();
  }

  function removeItem(id: string) {
    if (!confirm("Delete this item?")) return;
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  async function seedFromFakeStore() {
    const res = await fetch("https://fakestoreapi.com/products?limit=6");
    const data: Array<{
      id: number; title: string; price: number; category: string; image: string; description: string;
    }> = await res.json();

    const seeded: AdminProduct[] = data.map((p) => ({
      id: crypto.randomUUID(),
      title: p.title,
      price: Number(p.price.toFixed(2)),
      category: p.category,
      image: p.image,
      description: p.description,
      createdAt: new Date().toISOString(),
    }));

    setItems((prev) => [...seeded, ...prev]);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <div className="flex items-center gap-2">
          <input
            className="w-full md:w-72 px-3 py-2 border rounded-lg outline-none"
            placeholder="Search by title/category/desc…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            className="px-3 py-2 border rounded-lg hover:bg-gray-100"
            type="button"
            onClick={() => setQuery("")}
          >
            Clear
          </button>
          <button
            className="px-3 py-2 border rounded-lg hover:bg-gray-100"
            type="button"
            onClick={seedFromFakeStore}
            title="Load 6 sample items from Fake Store API"
          >
            Seed 6
          </button>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={addItem}
        className="bg-white rounded-2xl p-4 shadow-sm border grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <div>
          <label className="block text-xs mb-1">Title *</label>
          <input
            className="w-full px-3 py-2 border rounded-lg outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Cotton T-Shirt"
          />
        </div>

        <div>
          <label className="block text-xs mb-1">Category *</label>
          <input
            className="w-full px-3 py-2 border rounded-lg outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g. men’s clothing"
          />
        </div>

        <div>
          <label className="block text-xs mb-1">Price (USD) *</label>
          <input
            type="number"
            inputMode="decimal"
            className="w-full px-3 py-2 border rounded-lg outline-none"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 19.99"
          />
        </div>

        <div>
          <label className="block text-xs mb-1">Image URL</label>
          <input
            className="w-full px-3 py-2 border rounded-lg outline-none"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="https://…"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs mb-1">Description</label>
          <textarea
            className="w-full px-3 py-2 border rounded-lg outline-none h-24"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional…"
          />
        </div>

        <div className="md:col-span-2 flex items-center gap-2">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-black text-white hover:opacity-90"
          >
            Add item
          </button>
          <button
            type="button"
            className="px-4 py-2 rounded-lg border hover:bg-gray-100"
            onClick={resetForm}
          >
            Reset
          </button>
        </div>
      </form>

      {/* Table */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border overflow-x-auto">
        <table className="min-w-[720px] w-full">
          <thead className="text-left text-xs text-gray-500">
            <tr>
              <th className="py-2 pr-3">Title</th>
              <th className="py-2 pr-3">Category</th>
              <th className="py-2 pr-3">Price</th>
              <th className="py-2 pr-3">Created</th>
              <th className="py-2 pr-3">Image</th>
              <th className="py-2 pr-3">Actions</th>
            </tr>
          </thead>
          <tbody className="align-top">
            {filtered.map((it) => (
              <tr key={it.id} className="border-t">
                <td className="py-3 pr-3 font-medium">{it.title}</td>
                <td className="py-3 pr-3">{it.category}</td>
                <td className="py-3 pr-3">${it.price.toFixed(2)}</td>
                <td className="py-3 pr-3 text-xs text-gray-500">
                  {new Date(it.createdAt).toLocaleString()}
                </td>
                <td className="py-3 pr-3">
                  {it.image ? (
                    <img src={it.image} alt="" className="h-10 object-contain" />
                  ) : (
                    <span className="text-xs text-gray-400">—</span>
                  )}
                </td>
                <td className="py-3 pr-3">
                  <button
                    onClick={() => removeItem(it.id)}
                    className="px-2 py-1 rounded border text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td className="py-6 text-center text-sm text-gray-500" colSpan={6}>
                  No items. Use the form above or click “Seed 6”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
