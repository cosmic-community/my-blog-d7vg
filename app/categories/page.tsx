import type { Metadata } from 'next'
import Link from 'next/link'
import { getCategories, getPosts, getCategoryName, getMetafieldValue } from '@/lib/cosmic'
import { countPostsByCategory, createExcerpt } from '@/lib/utils'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse surf travel stories by category.',
}

export default async function CategoriesPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()])
  const counts = countPostsByCategory(posts)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral-600">
          Categories
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ocean-900 sm:text-5xl">
          Find your kind of trip
        </h1>
      </header>

      {categories.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const count = counts[category.id] ?? 0
            const description = createExcerpt(
              getMetafieldValue(category.metadata?.description),
              140
            )
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 text-3xl">🌴</div>
                <h2 className="text-2xl font-semibold text-ocean-900 group-hover:text-ocean-600">
                  {getCategoryName(category)}
                </h2>
                {description && (
                  <p className="mt-2 text-sm text-ocean-800/80">{description}</p>
                )}
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-coral-600">
                  {count} {count === 1 ? 'story' : 'stories'}
                </p>
              </Link>
            )
          })}
        </div>
      ) : (
        <EmptyState title="No categories yet" message="Add categories in Cosmic to see them here." />
      )}
    </div>
  )
}