import type { Metadata } from 'next'
import { getPosts, getCategories, getPostTags } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryFilter from '@/components/CategoryFilter'
import TagFilter from '@/components/TagFilter'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'All surf travel stories, guides and dispatches.',
}

interface PostsPageProps {
  searchParams: Promise<{ category?: string; tag?: string }>
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const { category, tag } = await searchParams
  const [posts, categories] = await Promise.all([getPosts(), getCategories()])

  const allTags = Array.from(new Set(posts.flatMap((post) => getPostTags(post)))).sort(
    (a, b) => a.localeCompare(b)
  )

  const filtered = posts.filter((post) => {
    const matchesCategory = !category || post.metadata?.category?.slug === category
    const matchesTag =
      !tag || getPostTags(post).some((t) => t.toLowerCase() === tag.toLowerCase())
    return matchesCategory && matchesTag
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral-600">
          The Journal
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ocean-900 sm:text-5xl">
          Every story from the lineup
        </h1>
        <p className="mt-4 text-lg text-ocean-800/80">
          Filter by category or tag to find your next break.
        </p>
      </header>

      <div className="mb-10 space-y-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ocean-100">
        <CategoryFilter
          categories={categories}
          activeCategory={category}
          activeTag={tag}
        />
        <TagFilter tags={allTags} activeTag={tag} activeCategory={category} />
      </div>

      <p className="mb-6 text-sm text-ocean-800/70">
        Showing {filtered.length} {filtered.length === 1 ? 'story' : 'stories'}
      </p>

      {filtered.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No stories match those filters"
          message="Try clearing a filter to see more posts."
          href="/posts"
          linkLabel="Clear filters"
        />
      )}
    </div>
  )
}