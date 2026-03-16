import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">Jeffrey Grocery Store</h1>
        <p className="mb-6">School project demo using Next.js and Supabase.</p>

        <div className="flex gap-4">
          <Link href="/products" className="px-4 py-2 bg-black text-white rounded">
            View Products
          </Link>
          <Link href="/cart" className="px-4 py-2 border rounded">
            View Cart
          </Link>
          <Link href="/login" className="px-4 py-2 border rounded">
            Login
          </Link>
        </div>
    </main>
  )
}