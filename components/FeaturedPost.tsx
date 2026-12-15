import Link from 'next/link'
import type { Post } from '@/types'
import {
  getAuthorName,
  getCategoryName,
  getMetafieldValue,
} from '@/lib/cosmic'
import { createExcerpt, formatDate, imgUrl } from '@/lib/utils'

interface FeaturedPostProps {
  post: Post
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const image = imgUrl(post.metadata?.featured_image, 1600, 900)
  const category = post.metadata?.category
  const author = post.metadata?.author
  const excerpt = createExcerpt(getMetafieldValue(post.metadata?.content), 200)

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group relative block overflow-hidden rounded-3xl bg-ocean-900 shadow-2xl"
    >
      <div className="aspect-[16/9] w-full sm:aspect-[21/9]">
        {image ? (
          <img
            src={image}
            alt={post.title}
            width={1100}
            height={520}
            className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-ocean-600 to-ocean-900" />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ocean-950 via-ocean-950/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-coral-500 px-3 py-1">Featured</span>
          {category && <span className="text-ocean-100">{getCategoryName(category)}</span>}
        </div>
        <h2 className="mt-3 max-w-3xl text-2xl font-bold leading-tight sm:text-4xl">
          {post.title}
        </h2>
        {excerpt && (
          <p className="mt-3 hidden max-w-2xl text-ocean-100 sm:block">{excerpt}</p>
        )}
        <p className="mt-4 text-sm text-ocean-200">
          {author && <span className="font-semibold text-white">{getAuthorName(author)}</span>}
          {author && <span aria-hidden="true"> · </span>}
          {formatDate(post.created_at)}
        </p>
      </div>
    </Link>
  )
}