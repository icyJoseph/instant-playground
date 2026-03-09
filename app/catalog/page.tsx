"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

const catalog: Record<string, string[]> = {
  shoes: ["Running Shoes", "Hiking Boots", "Sneakers", "Sandals"],
  hats: ["Baseball Cap", "Beanie", "Sun Hat", "Fedora"],
  bags: ["Tote Bag", "Backpack", "Crossbody", "Duffel"],
};

export default function CatalogPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "shoes";
  const items = catalog[category] ?? catalog.shoes;

  return (
    <div className="max-w-2xl mx-auto p-8 space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-blue-400">
          Catalog: {category}
        </h2>
        <p className="text-sm text-zinc-500">
          This page uses{" "}
          <code className="text-blue-400">useSearchParams()</code>. On the
          initial server render the hook suspends because search params are not
          known at build time. But on a client-side navigation the router
          already has the params, so the hook resolves synchronously. Click
          between the links below after the first load to see the difference.
        </p>
      </div>

      <div className="flex gap-4 text-sm">
        <Link
          href="/catalog?category=shoes"
          className={`hover:underline ${category === "shoes" ? "text-blue-300 font-semibold" : "text-blue-400"}`}
        >
          Shoes
        </Link>
        <Link
          href="/catalog?category=hats"
          className={`hover:underline ${category === "hats" ? "text-blue-300 font-semibold" : "text-blue-400"}`}
        >
          Hats
        </Link>
        <Link
          href="/catalog?category=bags"
          className={`hover:underline ${category === "bags" ? "text-blue-300 font-semibold" : "text-blue-400"}`}
        >
          Bags
        </Link>
      </div>

      <ul className="rounded-lg border border-zinc-800 divide-y divide-zinc-800">
        {items.map((item) => (
          <li key={item} className="px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
