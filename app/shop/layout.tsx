import Link from "next/link";
import { setTimeout } from "timers/promises";

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await setTimeout(100);
  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="mb-6 space-y-2">
        <h2 className="text-xl font-semibold text-red-400">
          Shop (Blocking Demo)
        </h2>
        <p className="text-sm text-zinc-500">
          This layout is shared between /shop/shoes and /shop/hats. It has no
          Suspense boundary. On the initial load the root Suspense catches the
          async work, but on a client-side navigation between these pages the
          root Suspense is above the entry point, so the navigation blocks.
        </p>
        <div className="flex gap-4 text-sm">
          <Link href="/shop/shoes" className="text-red-400 hover:underline">
            Shoes
          </Link>
          <Link href="/shop/hats" className="text-red-400 hover:underline">
            Hats
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
