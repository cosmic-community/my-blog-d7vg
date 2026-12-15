// app/posts/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getPostBySlug,
  getPostsByCategory,
  getPostTags,
  getAuthorName,
  getMetafieldValue,
} from '@/lib/cosmic'
import { buildPostsHref, createExcerpt, formatDate, imgUrl, readingTime } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'
import AuthorCard from '@/components/AuthorCard'
import PostCard from '@/components/PostCard'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    return { title: 'Story not found' }
  }
  return {
    title: post.title,
    description: createExcerpt(getMetafieldValue(post.metadata?.content), 160),
    other: {
      'cosmic-context': JSON.stringify({ object_id: post.id, object_type: post.type }),
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) {
    notFound()
  }

  const category = post.metadata?.category
  const author = post.metadata?.author
  const content = getMetafieldValue(post.metadata?.content)
  const image = imgUrl(post.metadata?.featured_image, 1800, 900)
  const tags = getPostTags(post)

  const related = category
    ? (await getPostsByCategory(category.id))
        .filter((candidate) => candidate.id !== post.id)
        .slice(0, 3)
    : []

  return (
    <article>
      <header className="bg-gradient-to-b from-ocean-950 to-ocean-800 pb-28 pt-16 text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/posts"
            className="text-sm font-medium text-ocean-200 transition hover:text-white"
          >
            ← Back to the journal
          </Link>
          {category && (
            <div className="mt-6">
              <CategoryBadge category={category} />
            </div>
          )}
          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ocean-100">
            {author && (
              <Link
                href={`/authors/${author.slug}`}
                className="font-semibold text-white hover:text-coral-400"
              >
                By {getAuthorName(author)}
              </Link>
            )}
            <span>{formatDate(post.created_at)}</span>
            {content && <span>{readingTime(content)} min read</span>}
          </div>
        </div>
      </header>

      <div className="mx-auto -mt-16 max-w-4xl px-4 sm:px-6">
        {image && (
          <img
            src={image}
            alt={post.title}
            width={900}
            height={450}
            className="aspect-[16/9] w-full rounded-2xl object-cover shadow-xl"
          />
        )}

        <div className="mx-auto mt-10 max-w-3xl">
          {content ? (
            <div
              className="prose prose-lg max-w-none prose-headings:text-ocean-900 prose-a:text-ocean-600 prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="text-ocean-800/70">This story has no content yet.</p>
          )}

          {tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-ocean-100 pt-6">
              {tags.map((tag) => (
                <Link
                  key={tag}
                  href={buildPostsHref({ tag })}
                  className="rounded-full bg-sand-100 px-3 py-1 text-sm font-medium text-ocean-800 transition hover:bg-sand-200"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {author && (
            <div className="mt-10">
              <AuthorCard author={author} />
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-ocean-900">More in this category</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.id} post={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  )
}