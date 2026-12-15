export interface CosmicFile {
  url: string
  imgix_url: string
}

interface CosmicBase {
  id: string
  slug: string
  title: string
  created_at: string
  modified_at: string
  published_at?: string
}

export interface Author extends CosmicBase {
  type: 'authors'
  metadata: {
    name?: string
    bio?: string
    photo?: CosmicFile
  }
}

export interface Category extends CosmicBase {
  type: 'categories'
  metadata: {
    name?: string
    description?: string
  }
}

export interface Post extends CosmicBase {
  type: 'posts'
  metadata: {
    content?: string
    featured_image?: CosmicFile
    tags?: string | string[]
    author?: Author
    category?: Category
  }
}

export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit: number
  skip: number
}