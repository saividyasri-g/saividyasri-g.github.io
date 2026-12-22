import { Link, useLocation } from 'react-router-dom'

/**
 * Index nav. Horizontal, full width, one type size.
 *
 * The active state is COLOUR ONLY — no weight change, no underline, no pill.
 * See VISUAL-LANGUAGE-SPEC.md §5: the index page runs entirely at weight 400
 * and builds every bit of hierarchy from colour.
 *
 * `Resume` is deliberately absent: there is no /resume route, and a dead nav
 * link on a portfolio is worse than a missing one. Add it back once the route
 * exists or a PDF is in public/.
 */

const ITEMS = [
  { label: 'Work', to: '/' },
  { label: 'Lab', to: '/lab' },
  { label: 'About', to: '/about' },
] as const

const linkStyle = (active: boolean) => ({
  textDecoration: 'none',
  fontSize: 'var(--text-sm)',
  fontWeight: 400,
  letterSpacing: 'var(--tracking-small)',
  lineHeight: 'var(--leading-flat)',
  color: active ? 'var(--color-accent)' : 'var(--color-text-meta)',
  transition: `color var(--duration-hover) var(--ease-standard)`,
})

export default function TopNav() {
  const { pathname } = useLocation()

  return (
    <nav
      aria-label="Primary"
      style={{
        display: 'flex',
        gap: 'var(--space-7, 28px)',
        marginBottom: 'var(--space-20)',
      }}
    >
      {ITEMS.map(({ label, to }) => {
        const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
        return (
          <Link
            key={to}
            to={to}
            style={linkStyle(active)}
            aria-current={active ? 'page' : undefined}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
