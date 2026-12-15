import Link from 'next/link'

interface EmptyStateProps {
  title: string
  message: string
  href?: string
  linkLabel?: string
}

export default function EmptyState({ title, message, href, linkLabel }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-ocean-200 bg-white/60 px-6 py-16 text-center">
      <div className="text-4xl">🏝️</div>
      <h3 className="mt-4 text-xl font-semibold text-ocean-900">{title}</h3>
      <p className="mt-2 text-ocean-800/80">{message}</p>
      {href && linkLabel && (
        <Link
          href={href}
          className="mt-6 inline-block rounded-full bg-ocean-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-ocean-800"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  )
}