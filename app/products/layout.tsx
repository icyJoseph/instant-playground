import Link from "next/link";

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-2xl p-8">
      <div className="mb-6 space-y-2">
        <h2 className="text-xl font-semibold text-red-400">
          Products (Blocking Demo)
        </h2>
        <p className="text-sm text-zinc-500">
          This route fetches from{" "}
          <code>https://next-recipe-api.vercel.dev</code>. The page awaits{" "}
          <code>params</code> at the top level and calls an uncached{" "}
          <code>fetch()</code>, so both block the prefetch and the in-flight
          navigation.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/products/tee" className="text-red-400 hover:underline">
            Tee
          </Link>
          <Link
            href="/products/joggers"
            className="text-red-400 hover:underline"
          >
            Joggers
          </Link>
          <Link
            href="/products/tennis-shoes"
            className="text-red-400 hover:underline"
          >
            Tennis Shoes
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
