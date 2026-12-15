// app/authors/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getAuthorBySlug,
  getPostsByAuthor,
  getAuthorName,
  getMetafieldValue,
} from '@/lib/cosmic'
import { createExcerpt, imgUrl } from '@/lib/utils'
import PostCard from '@/components/PostCard'
import EmptyState from '@/components/EmptyState'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) {
    return { title: 'Author not found' }
  }
  return {
    title: getAuthorName(author),
    description: createExcerpt(getMetafieldValue(author.metadata?.bio), 160) || undefined,
    other: {
      'cosmic-context': JSON.stringify({ object_id: author.id, object_type: author.type }),
    },
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)
  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const name = getAuthorName(author)
  const bio = getMetafieldValue(author.metadata?.bio)
  const photo = imgUrl(author.metadata?.photo, 320, 320)

  return (
    <div>
      <header className="bg-gradient-to-b from-ocean-950 to-ocean-700 py-16 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link href="/authors" className="text-sm font-medium text-ocean-200 hover:text-white">
            ← All authors
          </Link>
          <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            {photo ? (
              <img
                src={photo}
                alt={name}
                width={160}
                height={160}
                className="h-32 w-32 rounded-full object-cover ring-4 ring-white/30 sm:h-40 sm:w-40"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-ocean-600 text-5xl font-bold ring-4 ring-white/30 sm:h-40 sm:w-40">
                {name.charAt(0)}
              </div>
            )}
            <div>
              <h1 className="text-4xl font-bold sm:text-5xl">{name}</h1>
              {bio && <p className="mt-3 max-w-2xl text-lg text-ocean-100">{bio}</p>}
              <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-coral-400">
                {posts.length} {posts.length === 1 ? 'story' : 'stories'}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-ocean-900">Stories by {name}</h2>
        {posts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No stories yet"
            message="This author hasn't published anything yet."
            href="/posts"
            linkLabel="Browse all stories"
          />
        )}
      </div>
    </div>
  )
}