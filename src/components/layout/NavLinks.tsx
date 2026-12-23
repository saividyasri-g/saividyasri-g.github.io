import { NavLink, useLocation } from 'react-router-dom'
import { ArrowIcon } from '../ui/ArrowIcon'

interface NavItem {
  label: string
  to: string
  noActive?: boolean
  /** Renders as a plain <a> that opens in a new tab — for off-site links (e.g. resume PDF). */
  external?: boolean
}

export const navItems: NavItem[] = [
  { label: 'Work', to: '/', noActive: false },
  { label: 'Lab', to: '/lab', noActive: false },
  { label: 'About', to: '/about', noActive: false },
  { label: 'Resume', to: '/Resume-Product-Designer.pdf', external: true },
]

/* Plain text links — no pill, no background, no underline.
   The active state is COLOUR ONLY (see VISUAL-LANGUAGE-SPEC.md §5): the nav
   runs at one size and weight, and every bit of hierarchy comes from colour.
   Colour rules live in index.css under .nav-link. */
const linkStyle: React.CSSProperties = {
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  fontSize: 'var(--text-sm)',
  fontWeight: 400,
  lineHeight: 'var(--leading-flat)',
  letterSpacing: 'var(--tracking-small)',
  textDecoration: 'none',
  transition: 'color var(--duration-hover) var(--ease-standard), var(--transition-theme)',
}

const baseClass = 'nav-link'

const nonWorkPaths = ['/lab', '/about', '/palette']

export default function NavLinks() {
  const { pathname } = useLocation()

  return (
    <>
      {navItems.map(item => {
        if (item.external) {
          return (
            <a
              key={item.label}
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              className={baseClass}
              style={linkStyle}
              aria-label={`${item.label} (opens in a new tab)`}
            >
              <span className="fill-btn-label" style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {item.label}
                <span className="nav-arrow" style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <ArrowIcon direction="up-right" />
                </span>
              </span>
            </a>
          )
        }

        const isWork = item.to === '/'
        const active = isWork
          ? !nonWorkPaths.some(p => pathname.startsWith(p))
          : pathname.startsWith(item.to)

        return (
          <NavLink
            key={item.label}
            to={item.to}
            end
            className={[baseClass, (!item.noActive && active) ? 'nav--active' : ''].filter(Boolean).join(' ')}
            style={linkStyle}
          >
            <span className="fill-btn-label" style={{ position: 'relative', zIndex: 1 }}>
              {item.label}
            </span>
          </NavLink>
        )
      })}
    </>
  )
}
