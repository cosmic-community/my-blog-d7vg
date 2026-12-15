import { getCosmic } from '@/lib/cosmic-preview'
import type { Author, Category, Post } from '@/types'

// Simple error helper for Cosmic SDK errors
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely converts any metafield value to a renderable string
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function getAuthorName(author?: Author): string {
  if (!author) return ''
  return getMetafieldValue(author.metadata?.name) || author.title
}

export function getCategoryName(category?: Category): string {
  if (!category) return ''
  return getMetafieldValue(category.metadata?.name) || category.title
}

export function getPostTags(post: Post): string[] {
  const raw: unknown = post.metadata?.tags
  let values: string[] = []
  if (Array.isArray(raw)) {
    values = raw.map((item: unknown) => getMetafieldValue(item))
  } else {
    values = getMetafieldValue(raw).split(',')
  }
  const cleaned = values.map((tag) => tag.trim()).filter((tag) => tag.length > 0)
  return Array.from(new Set(cleaned))
}

const OBJECT_PROPS = [
  'id',
  'slug',
  'title',
  'type',
  'created_at',
  'modified_at',
  'metadata',
]

async function findObjects<T>(query: Record<string, unknown>): Promise<T[]> {
  const { cosmic, previewToken } = await getCosmic()
  try {
    const request = cosmic.objects.find(query).props(OBJECT_PROPS).depth(1)
    const response = previewToken ? await request.status('any') : await request
    return (response.objects ?? []) as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch content from Cosmic')
  }
}

function newestFirst<T extends { created_at?: string; modified_at?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => getDateValue(b) - getDateValue(a))
}

export async function getPosts(): Promise<Post[]> {
  const posts = await findObjects<Post>({ type: 'posts' })
  return newestFirst(posts)
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await findObjects<Post>({ type: 'posts', slug })
  return posts[0] ?? null
}

export async function getPostsByCategory(categoryId: string): Promise<Post[]> {
  const posts = await findObjects<Post>({ type: 'posts', 'metadata.category': categoryId })
  return newestFirst(posts)
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  const posts = await findObjects<Post>({ type: 'posts', 'metadata.author': authorId })
  return newestFirst(posts)
}

export async function getCategories(): Promise<Category[]> {
  const categories = await findObjects<Category>({ type: 'categories' })
  return [...categories].sort((a, b) =>
    getCategoryName(a).localeCompare(getCategoryName(b))
  )
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await findObjects<Category>({ type: 'categories', slug })
  return categories[0] ?? null
}

export async function getAuthors(): Promise<Author[]> {
  const authors = await findObjects<Author>({ type: 'authors' })
  return [...authors].sort((a, b) => getAuthorName(a).localeCompare(getAuthorName(b)))
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  const authors = await findObjects<Author>({ type: 'authors', slug })
  return authors[0] ?? null
}