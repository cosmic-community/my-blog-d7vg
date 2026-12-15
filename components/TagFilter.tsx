import Link from 'next/link'
import { buildPostsHref } from '@/lib/utils'

interface TagFilterProps {
  tags: string[]
  activeTag?: string
  activeCategory?: string
}

export default function TagFilter({ tags, activeTag, activeCategory }: TagFilterProps) {
  if (tags.length === 0) {
    return null
  }

  const baseClass = 'rounded-full px-3 py-1 text-sm font-medium transition'
  const activeClass = 'bg-coral-500 text-white'
  const idleClass = 'bg-sand-100 text-ocean-800 hover:bg-sand-200'

  return (
    <div>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ocean-700/70">
        Tags
      </p>
      <div className="flex flex-wrap gap-2">
        {activeTag && (
          <Link href={buildPostsHref({ category: activeCategory })} className={`${baseClass} ${idleClass}`}>
            ✕ Clear tag
          </Link>
        )}
        {tags.map((tag) => {
          const isActive = activeTag?.toLowerCase() === tag.toLowerCase()
          return (
            <Link
              key={tag}
              href={buildPostsHref({ category: activeCategory, tag })}
              className={`${baseClass} ${isActive ? activeClass : idleClass}`}
            >
              #{tag}
            </Link>
          )
        })}
      </div>
    </div>
  )
}