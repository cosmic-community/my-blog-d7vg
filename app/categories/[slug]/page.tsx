// app/categories/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getCategoryBySlug,
  getPostsByCategory,
  getCategoryName,
  getMetafieldValue,
} from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import EmptyState from '@/components/EmptyState'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) {
    return { title: 'Category not found' }
  }
  return {
    title: getCategoryName(category),
    description: getMetafieldValue(category.metadata?.description) || undefined,
    other: {
      'cosmic-context': JSON.stringify({ object_id: category.id, object_type: category.type }),
    },
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)
  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div>
      <header className="bg-gradient-to-b from-ocean-950 to-ocean-700 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/categories" className="text-sm font-medium text-ocean-200 hover:text-white">
            ← All categories
          </Link>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{getCategoryName(category)}</h1>
          {description && <p className="mt-4 max-w-2xl text-lg text-ocean-100">{description}</p>}
          <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-coral-400">
            {posts.length} {posts.length === 1 ? 'story' : 'stories'}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        {posts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nothing here yet"
            message="No stories have been filed under this category."
            href="/posts"
            linkLabel="Browse all stories"
          />
        )}
      </div>
    </div>
  )
}