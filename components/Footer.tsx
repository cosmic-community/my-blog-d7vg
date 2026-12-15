import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 bg-ocean-950 text-ocean-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="max-w-sm">
          <p className="flex items-center gap-2 text-xl font-bold text-white">
            <span aria-hidden="true">🏄</span>
            <span className="font-display">My Blog</span>
          </p>
          <p className="mt-3 text-sm text-ocean-200">
            Surf travel stories, destination guides and dispatches from the world&apos;s best
            breaks.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/posts" className="hover:text-white">
                Journal
              </Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-white">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/authors" className="hover:text-white">
                Authors
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-ocean-900 py-6 text-center text-xs text-ocean-300">
        © {year} My Blog. All rights reserved.
      </div>
    </footer>
  )
}