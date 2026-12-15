import Link from 'next/link'
import type { Author } from '@/types'
import { getAuthorName, getMetafieldValue } from '@/lib/cosmic'
import { createExcerpt, imgUrl } from '@/lib/utils'

interface AuthorCardProps {
  author: Author
  postCount?: number
}

export default function AuthorCard({ author, postCount }: AuthorCardProps) {
  const name = getAuthorName(author)
  const photo = imgUrl(author.metadata?.photo, 200, 200)
  const bio = createExcerpt(getMetafieldValue(author.metadata?.bio), 140)

  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-lg"
    >
      {photo ? (
        <img
          src={photo}
          alt={name}
          width={64}
          height={64}
          loading="lazy"
          className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-ocean-100 text-2xl font-bold text-ocean-700">
          {name.charAt(0)}
        </div>
      )}
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-ocean-900 group-hover:text-ocean-600">
          {name}
        </h3>
        {bio && <p className="mt-1 text-sm text-ocean-800/80">{bio}</p>}
        {typeof postCount === 'number' && (
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-coral-600">
            {postCount} {postCount === 1 ? 'story' : 'stories'}
          </p>
        )}
      </div>
    </Link>
  )
}