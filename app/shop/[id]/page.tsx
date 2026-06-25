import { fetchProduct, fetchInventory } from "../../lib/data";

// export const unstable_instant = { prefetch: "static" };

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await fetchProduct(id);
  const inventory = await fetchInventory(id);

  return (
    <div className="rounded-lg border border-zinc-800 p-6 space-y-3">
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-2xl font-bold">${product.price}</p>
      <p className="text-zinc-400">{inventory.count} in stock</p>
      <p className="text-xs text-zinc-600">
        Rendered at {new Date().toISOString()}
      </p>
    </div>
  );
}
