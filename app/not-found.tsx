import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-32 text-center">
      <div className="text-6xl">🌊</div>
      <h1 className="mt-6 text-4xl font-bold text-ocean-900">Wiped out!</h1>
      <p className="mt-4 text-lg text-ocean-800/80">
        We couldn&apos;t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-coral-500 px-6 py-3 font-semibold text-white transition hover:bg-coral-600"
      >
        Paddle back home
      </Link>
    </div>
  )
}