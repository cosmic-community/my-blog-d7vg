import Link from 'next/link'

const links = [
  { href: '/posts', label: 'Journal' },
  { href: '/categories', label: 'Categories' },
  { href: '/authors', label: 'Authors' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ocean-100 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-ocean-900">
          <span aria-hidden="true">🏄</span>
          <span className="font-display">My Blog</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ocean-800 transition hover:bg-ocean-100 hover:text-ocean-950 sm:px-4"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}