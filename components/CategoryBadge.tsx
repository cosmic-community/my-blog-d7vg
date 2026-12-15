import Link from 'next/link'
import type { Category } from '@/types'
import { getCategoryName } from '@/lib/cosmic'

interface CategoryBadgeProps {
  category: Category
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="inline-block rounded-full bg-ocean-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ocean-700 transition hover:bg-ocean-200"
    >
      {getCategoryName(category)}
    </Link>
  )
}