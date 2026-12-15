import Link from 'next/link'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  href?: string
  linkLabel?: string
}

export default function SectionHeading({ eyebrow, title, href, linkLabel }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral-600">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-3xl font-bold text-ocean-900 sm:text-4xl">{title}</h2>
      </div>
      {href && linkLabel && (
        <Link href={href} className="text-sm font-semibold text-ocean-600 hover:text-ocean-800">
          {linkLabel} →
        </Link>
      )}
    </div>
  )
}