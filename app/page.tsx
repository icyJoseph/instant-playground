export default function Home() {
  return (
    <main className="max-w-2xl mx-auto p-8 space-y-8">
      <h1 className="text-3xl font-bold">Instant Navigation Playground</h1>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-red-400">
          1. Blocking (/products)
        </h2>
        <p className="text-zinc-400">
          Navigate between <code>/products/tee</code>,{" "}
          <code>/products/joggers</code>, and{" "}
          <code>/products/tennis-shoes</code>. The page fetches a featured list
          and a single product from{" "}
          <code>https://next-recipe-api.vercel.dev</code>. The featured fetch is
          uncached and <code>params</code> is awaited at the top level, so both
          block the prefetch and the in-flight navigation. Fixing this is a
          two-step progression: cache the uncached fetch, then move the param
          await into a Suspense boundary.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-green-400">
          2. Instant (/store)
        </h2>
        <p className="text-zinc-400">
          Navigate between <code>/store/shoes</code> and{" "}
          <code>/store/hats</code>. Product info is cached with{" "}
          <code>use cache</code> and inventory streams behind its own Suspense
          boundary. The <code>unstable_instant</code> export validates that the
          caching structure produces instant navigations at every entry point.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-blue-400">
          3. useSearchParams (/catalog)
        </h2>
        <p className="text-zinc-400">
          <code>useSearchParams()</code> suspends on the initial server render
          because search params are not known at build time. But on client-side
          navigations it resolves synchronously from the router state. Visit{" "}
          <code>/catalog?category=shoes</code> to see the loading fallback, then
          click between the catalog links to see instant updates.
        </p>
      </section>
    </main>
  );
}
