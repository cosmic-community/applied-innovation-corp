import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="section">
      <div className="container-default flex flex-col items-center text-center">
        <span className="text-6xl">🚀</span>
        <h1 className="mt-6 text-3xl font-extrabold text-ink-900">Page not found</h1>
        <p className="mt-3 text-ink-700">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Back home
        </Link>
      </div>
    </div>
  )
}