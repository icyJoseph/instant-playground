import { Suspense } from "react";
import { fetchProduct, fetchInventory } from "../../lib/data";
import { connection } from "next/server";

export const unstable_instant = { prefetch: "static" };

export default async function StoreProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="rounded-lg border border-zinc-800 p-6 space-y-3">
      <Suspense>
        {params.then(({ id }) => {
          return <ProductInfo id={id} />;
        })}
      </Suspense>
      <Suspense
        fallback={
          <p className="text-zinc-500 animate-pulse">
            Checking availability...
          </p>
        }
      >
        <Inventory params={params} />
      </Suspense>
      <Suspense>
        {connection().then(() => {
          return (
            <p className="text-xs text-zinc-600">
              Rendered at {new Date().toISOString()}
            </p>
          );
        })}
      </Suspense>
    </div>
  );
}

async function ProductInfo({ id }: { id: string }) {
  "use cache";
  const product = await fetchProduct(id);
  return (
    <>
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-2xl font-bold">${product.price}</p>
    </>
  );
}

async function Inventory({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const inventory = await fetchInventory(id);
  return <p className="text-zinc-400">{inventory.count} in stock</p>;
}
