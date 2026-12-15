import Link from 'next/link'
import type { Post } from '@/types'
import { getAuthorName, getMetafieldValue, getPostTags } from '@/lib/cosmic'
import { buildPostsHref, createExcerpt, formatDate, imgUrl } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const image = imgUrl(post.metadata?.featured_image, 800, 600)
  const category = post.metadata?.category
  const author = post.metadata?.author
  const tags = getPostTags(post).slice(0, 3)
  const excerpt = createExcerpt(getMetafieldValue(post.metadata?.content), 130)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/posts/${post.slug}`}
        className="block aspect-[4/3] overflow-hidden bg-ocean-100"
        aria-label={post.title}
      >
        {image ? (
          <img
            src={image}
            alt={post.title}
            width={400}
            height={300}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">🌊</div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        {category && (
          <div className="mb-3">
            <CategoryBadge category={category} />
          </div>
        )}
        <h3 className="text-xl font-semibold leading-snug text-ocean-900">
          <Link href={`/posts/${post.slug}`} className="hover:text-ocean-600">
            {post.title}
          </Link>
        </h3>
        {excerpt && <p className="mt-3 line-clamp-3 text-sm text-ocean-800/80">{excerpt}</p>}

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={buildPostsHref({ tag })}
                className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-medium text-ocean-800 transition hover:bg-sand-200"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-auto pt-5 text-xs text-ocean-700/70">
          {author && <span className="font-semibold text-ocean-800">{getAuthorName(author)}</span>}
          {author && <span aria-hidden="true"> · </span>}
          <span>{formatDate(post.created_at)}</span>
        </div>
      </div>
    </article>
  )
}