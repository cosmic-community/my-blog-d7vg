import Link from 'next/link'
import type { Category } from '@/types'
import { getCategoryName } from '@/lib/cosmic'
import { buildPostsHref } from '@/lib/utils'

interface CategoryFilterProps {
  categories: Category[]
  activeCategory?: string
  activeTag?: string
}

export default function CategoryFilter({
  categories,
  activeCategory,
  activeTag,
}: CategoryFilterProps) {
  if (categories.length === 0) {
    return null
  }

  const baseClass = 'rounded-full px-4 py-1.5 text-sm font-medium transition'
  const activeClass = 'bg-ocean-700 text-white'
  const idleClass = 'bg-ocean-50 text-ocean-800 hover:bg-ocean-100'

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ocean-700/70">
        Category
      </p>
      <div className="flex flex-wrap gap-2">
        <Link
          href={buildPostsHref({ tag: activeTag })}
          className={`${baseClass} ${!activeCategory ? activeClass : idleClass}`}
        >
          All
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={buildPostsHref({ category: category.slug, tag: activeTag })}
            className={`${baseClass} ${
              activeCategory === category.slug ? activeClass : idleClass
            }`}
          >
            {getCategoryName(category)}
          </Link>
        ))}
      </div>
    </div>
  )
}