async function getFeatured() {
  const res = await fetch(
    "https://next-recipe-api.vercel.dev/products?limit=3",
  );
  return res.json();
}

function FeaturedSection({
  items,
}: {
  items: Array<{ id: string; name: string; price: number }>;
}) {
  return (
    <div className="mb-4 rounded-lg bg-zinc-900 p-4">
      <h3 className="mb-2 text-sm font-semibold text-zinc-400">Featured</h3>
      <ul className="space-y-1 text-sm">
        {items.map((item) => (
          <li key={item.id} className="text-zinc-300">
            {item.name} · ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProductPage(
  props: PageProps<"/products/[slug]">,
) {
  const featured = await getFeatured();
  const { slug } = await props.params;
  const res = await fetch(
    `https://next-recipe-api.vercel.dev/products/${slug}`,
  );
  const product = await res.json();

  return (
    <div className="space-y-4">
      <FeaturedSection items={featured} />
      <div className="space-y-3 rounded-lg border border-zinc-800 p-6">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-2xl font-bold">${product.price}</p>
        <p className="text-zinc-400">{product.description}</p>
        <p className="text-xs text-zinc-600">
          Rendered at {new Date().toISOString()}
        </p>
      </div>
    </div>
  );
}
