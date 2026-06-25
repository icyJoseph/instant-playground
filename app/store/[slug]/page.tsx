import { Suspense } from "react";
import { fetchProduct, fetchInventory } from "../../lib/data";
import { connection } from "next/server";

export default async function StoreProductPage({
  params,
}: PageProps<"/store/[slug]">) {
  return (
    <div className="rounded-lg border border-zinc-800 p-6 space-y-3">
      <Suspense>
        {params.then(({ slug }) => {
          return <ProductInfo slug={slug} />;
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

async function ProductInfo({ slug }: { slug: string }) {
  "use cache";
  const product = await fetchProduct(slug);
  return (
    <>
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-2xl font-bold">${product.price}</p>
    </>
  );
}

async function Inventory({
  params,
}: Omit<PageProps<"/store/[slug]">, "searchParams">) {
  const { slug } = await params;
  const inventory = await fetchInventory(slug);
  return <p className="text-zinc-400">{inventory.count} in stock</p>;
}
