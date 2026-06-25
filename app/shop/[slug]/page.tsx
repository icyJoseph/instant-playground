import { fetchProduct, fetchInventory } from "../../lib/data";

export default async function ShopProductPage({
  params,
}: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  const inventory = await fetchInventory(slug);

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
