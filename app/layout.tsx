import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'Instant Navigation Playground',
  description:
    'Demonstrating blocking vs instant client-side navigations in Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-zinc-950 text-zinc-100 min-h-screen">
        <nav className="border-b border-zinc-800 px-6 py-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <Link href="/" className="font-bold text-white hover:underline">
              Home
            </Link>

            <span className="text-zinc-600">|</span>
            <span className="text-zinc-500 font-medium">Blocking:</span>
            <Link
              href="/products/tee"
              className="text-red-400 hover:text-red-300"
            >
              Tee
            </Link>
            <Link
              href="/products/joggers"
              className="text-red-400 hover:text-red-300"
            >
              Joggers
            </Link>
            <Link
              href="/products/tennis-shoes"
              className="text-red-400 hover:text-red-300"
            >
              Tennis Shoes
            </Link>

            <span className="text-zinc-600">|</span>
            <span className="text-zinc-500 font-medium">Instant:</span>
            <Link
              href="/store/shoes"
              className="text-green-400 hover:text-green-300"
            >
              Store Shoes
            </Link>
            <Link
              href="/store/hats"
              className="text-green-400 hover:text-green-300"
            >
              Store Hats
            </Link>

            <span className="text-zinc-600">|</span>
            <span className="text-zinc-500 font-medium">useSearchParams:</span>
            <Link
              href="/catalog?category=shoes"
              className="text-blue-400 hover:text-blue-300"
            >
              Catalog (shoes)
            </Link>
            <Link
              href="/catalog?category=hats"
              className="text-blue-400 hover:text-blue-300"
            >
              Catalog (hats)
            </Link>
          </div>
        </nav>

        <Suspense
          fallback={
            <div className="p-8 text-zinc-500 animate-pulse">
              Loading page...
            </div>
          }
        >
          {children}
        </Suspense>
      </body>
    </html>
  )
}
