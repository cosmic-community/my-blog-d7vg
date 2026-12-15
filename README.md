# My Blog: Surf Travel Journal
![App Preview](https://imgix.cosmicjs.com/cb2022a0-f8a1-11f1-a249-5940366a9223-autopilot-photo-1502680390469-be75c86b636f-1797350920637.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern surf travel blog built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). It features a home page, a filterable blog listing, post pages, category pages, and author pages.

## Features

- 🏄 Home page with a featured story, latest posts, categories, and authors
- 🔎 Blog listing with category and tag filters
- 📖 Rich-text post pages with author byline, reading time, tags, and related posts
- 🏷️ Category index and category detail pages
- ✍️ Author index and author profile pages
- 📱 Responsive Tailwind CSS design with optimized imgix images
- 🔒 All Cosmic requests run on the server

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2165e5896ed7e7c4d28c95&clone_repository=6b216cda896ed7e7c4d28fb2)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories. User instructions: A surf travel blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a company website called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: A surf travel blog website powered by existing Cosmic content types: Posts (rich-text content, featured image, tags, author, category), Authors (name, bio, photo), and Categories (name, description). Pages: home with featured/latest posts, blog listing with category and tag filters, individual post pages, category pages, and author pages. IMPORTANT: make sure every file that is imported exists, including app/globals.css (with Tailwind directives) imported by app/layout.tsx.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org) (App Router, Server Components)
- [React 19](https://react.dev)
- [Cosmic](https://www.cosmicjs.com/docs) with `@cosmicjs/sdk`
- [Tailwind CSS](https://tailwindcss.com) with the Typography plugin
- TypeScript (strict mode)
- Bun

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic bucket with `posts`, `authors`, and `categories` object types

### Installation

```bash
bun install
```

Set these environment variables in your shell or hosting dashboard:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

```bash
bun run dev
```

Open http://localhost:3000.

## Cosmic SDK Examples

```typescript
// Fetch posts with their author and category included
const { objects } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Query posts by category using the category object id
const { objects: categoryPosts } = await cosmic.objects
  .find({ type: 'posts', 'metadata.category': categoryId })
  .depth(1)
```

## Cosmic CMS Integration

The app reads three object types:

| Type | Metafields |
| --- | --- |
| `posts` | `content`, `featured_image`, `tags`, `author`, `category` |
| `authors` | `name`, `bio`, `photo` |
| `categories` | `name`, `description` |

All data access lives in `lib/cosmic.ts`. See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

## Deployment Options

- **Vercel**: import the repository and add `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in Project Settings → Environment Variables.
- **Netlify**: use the Next.js runtime and add the same environment variables in Site settings.
<!-- README_END -->