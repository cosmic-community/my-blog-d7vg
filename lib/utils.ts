import type { CosmicFile, Post } from '@/types'

export function imgUrl(
  file: CosmicFile | undefined,
  width: number,
  height?: number
): string | null {
  if (!file || !file.imgix_url) return null
  const size = height ? `&h=${height}&fit=crop` : ''
  return `${file.imgix_url}?w=${width}${size}&auto=format,compress`
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export function createExcerpt(html: string, max: number = 160): string {
  const text = stripHtml(html)
  if (text.length <= max) return text
  return `${text.slice(0, max).trimEnd()}…`
}

export function readingTime(html: string): number {
  const words = stripHtml(html).split(' ').filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function buildPostsHref(params: { category?: string; tag?: string }): string {
  const search = new URLSearchParams()
  if (params.category) search.set('category', params.category)
  if (params.tag) search.set('tag', params.tag)
  const query = search.toString()
  return query ? `/posts?${query}` : '/posts'
}

export function countPostsByCategory(posts: Post[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const post of posts) {
    const id = post.metadata?.category?.id
    if (id) {
      counts[id] = (counts[id] ?? 0) + 1
    }
  }
  return counts
}

export function countPostsByAuthor(posts: Post[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const post of posts) {
    const id = post.metadata?.author?.id
    if (id) {
      counts[id] = (counts[id] ?? 0) + 1
    }
  }
  return counts
}