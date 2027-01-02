"use client";

import { useMemo, useState } from "react";
import { Search, Plus, PackageX } from "lucide-react";
import { products, categories } from "@/lib/data";

const statusStyles = {
  "In Stock": "bg-brand-50 text-brand-700",
  "Low Stock": "bg-amber-50 text-amber-700",
  "Out of Stock": "bg-red-50 text-red-700",
};

export default function InventoryPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Inventory</h1>
          <p className="text-sm text-stone-500 mt-1">
            {filtered.length} of {products.length} products
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products by name..."
            className="w-full rounded-lg border border-stone-300 bg-white pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                category === c
                  ? "bg-navy-900 text-white"
                  : "bg-white border border-stone-300 text-stone-600 hover:bg-stone-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Product table */}
      <div className="rounded-xl border border-stone-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-left">
                <th className="px-5 py-3 font-semibold text-stone-600">Product</th>
                <th className="px-5 py-3 font-semibold text-stone-600">Category</th>
                <th className="px-5 py-3 font-semibold text-stone-600">Quantity</th>
                <th className="px-5 py-3 font-semibold text-stone-600">Price</th>
                <th className="px-5 py-3 font-semibold text-stone-600">Expiry</th>
                <th className="px-5 py-3 font-semibold text-stone-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50">
                  <td className="px-5 py-3.5 font-medium text-navy-900">{p.name}</td>
                  <td className="px-5 py-3.5 text-stone-600">{p.category}</td>
                  <td className="px-5 py-3.5 text-stone-600">{p.quantity}</td>
                  <td className="px-5 py-3.5 text-stone-600">₹{p.price}</td>
                  <td className="px-5 py-3.5 text-stone-600">{p.expiry}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-stone-500">
                    <PackageX className="mx-auto mb-2 text-stone-300" size={28} />
                    No products match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
