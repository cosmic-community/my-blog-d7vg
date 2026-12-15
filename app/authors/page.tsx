import type { Metadata } from 'next'
import { getAuthors, getPosts } from '@/lib/cosmic'
import { countPostsByAuthor } from '@/lib/utils'
import AuthorCard from '@/components/AuthorCard'
import EmptyState from '@/components/EmptyState'

export const metadata: Metadata = {
  title: 'Authors',
  description: 'Meet the surfers and travel writers behind the stories.',
}

export default async function AuthorsPage() {
  const [authors, posts] = await Promise.all([getAuthors(), getPosts()])
  const counts = countPostsByAuthor(posts)

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-coral-600">
          Authors
        </p>
        <h1 className="mt-2 text-4xl font-bold text-ocean-900 sm:text-5xl">
          The people behind the stories
        </h1>
      </header>

      {authors.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} postCount={counts[author.id] ?? 0} />
          ))}
        </div>
      ) : (
        <EmptyState title="No authors yet" message="Add authors in Cosmic to see them here." />
      )}
    </div>
  )
}