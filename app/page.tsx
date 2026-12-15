import Link from 'next/link'
import { getPosts, getCategories, getAuthors, getCategoryName, getMetafieldValue } from '@/lib/cosmic'
import { countPostsByAuthor, countPostsByCategory, createExcerpt, imgUrl } from '@/lib/utils'
import FeaturedPost from '@/components/FeaturedPost'
import PostCard from '@/components/PostCard'
import AuthorCard from '@/components/AuthorCard'
import SectionHeading from '@/components/SectionHeading'
import EmptyState from '@/components/EmptyState'

export default async function HomePage() {
  const [posts, categories, authors] = await Promise.all([
    getPosts(),
    getCategories(),
    getAuthors(),
  ])

  const featured = posts[0]
  const latest = posts.slice(1, 7)
  const categoryCounts = countPostsByCategory(posts)
  const authorCounts = countPostsByAuthor(posts)
  const heroImage = imgUrl(featured?.metadata?.featured_image, 1800, 900)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ocean-950 via-ocean-800 to-ocean-600 text-white">
        {heroImage && (
          <img
            src={heroImage}
            alt=""
            width={1800}
            height={900}
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <div className="relative mx-auto max-w-6xl px-4 pb-32 pt-24 sm:px-6 sm:pt-32 lg:px-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-coral-400">
            Surf Travel Journal
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
            Chase the next swell, one coastline at a time.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ocean-100">
            Destination guides, trip reports and local knowledge from surfers who
            have paddled out around the world.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/posts"
              className="rounded-full bg-coral-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-coral-600"
            >
              Read the journal
            </Link>
            <Link
              href="/categories"
              className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Browse categories
            </Link>
          </div>
        </div>
        <svg
          className="absolute bottom-0 left-0 w-full text-sand-50"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,48 C240,96 480,0 720,32 C960,64 1200,96 1440,40 L1440,90 L0,90 Z"
          />
        </svg>
      </section>

      {/* Featured */}
      <section className="mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        {featured ? (
          <FeaturedPost post={featured} />
        ) : (
          <EmptyState
            title="No stories yet"
            message="Publish your first post in Cosmic and it will show up here."
          />
        )}
      </section>

      {/* Latest */}
      {latest.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fresh off the lineup"
            title="Latest stories"
            href="/posts"
            linkLabel="View all stories"
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-ocean-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Pick your adventure"
              title="Explore by category"
              href="/categories"
              linkLabel="All categories"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => {
                const description = createExcerpt(
                  getMetafieldValue(category.metadata?.description),
                  110
                )
                const count = categoryCounts[category.id] ?? 0
                return (
                  <Link
                    key={category.id}
                    href={`/categories/${category.slug}`}
                    className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ocean-100 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-3 text-3xl">🌊</div>
                    <h3 className="text-xl font-semibold text-ocean-900 group-hover:text-ocean-600">
                      {getCategoryName(category)}
                    </h3>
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
          </div>
        </section>
      )}

      {/* Authors */}
      {authors.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Voices from the water"
            title="Meet the writers"
            href="/authors"
            linkLabel="All authors"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {authors.slice(0, 3).map((author) => (
              <AuthorCard
                key={author.id}
                author={author}
                postCount={authorCounts[author.id] ?? 0}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}