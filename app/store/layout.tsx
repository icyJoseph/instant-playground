import Link from 'next/link'

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="max-w-2xl mx-auto p-8">
      <div className="mb-6 space-y-2">
        <h2 className="text-xl font-semibold text-green-400">
          Store (Instant Demo)
        </h2>
        <p className="text-sm text-zinc-500">
          Same structure as /shop, but product info uses{' '}
          <code className="text-green-400">use cache</code> and inventory
          streams behind its own Suspense boundary. The{' '}
          <code className="text-green-400">unstable_instant</code> export
          validates that every entry point produces an instant shell.
        </p>
        <div className="flex gap-4 text-sm">
          <Link href="/store/shoes" className="text-green-400 hover:underline">
            Shoes
          </Link>
          <Link href="/store/hats" className="text-green-400 hover:underline">
            Hats
          </Link>
        </div>
      </div>
      {children}
    </div>
  )
}
