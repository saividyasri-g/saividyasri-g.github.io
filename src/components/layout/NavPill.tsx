import NavLinks from './NavLinks'
import ThemeToggle from '../ui/ThemeToggle'

/*
 * Right-hand nav group in TopBar: Work / Lab / About / Resume, optionally
 * followed by the theme toggle.
 *
 * The pill container is gone. It was a --radius-full surface, which the
 * least-rounded radius decision retired, and the nav is plain text now —
 * hierarchy comes from colour alone. See VISUAL-LANGUAGE-SPEC.md §5, §6.
 *
 * `showThemeToggle` is false on index pages (Work, Lab), which are light-only:
 * a toggle on a page that can't change theme reads as broken. See §8.
 */

interface NavPillProps {
  showThemeToggle?: boolean
}

export default function NavPill({ showThemeToggle = true }: NavPillProps) {
  return (
    <nav
      aria-label="Primary"
      className="nav-group"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-6)',
      }}
    >
      <NavLinks />
      {showThemeToggle ? <ThemeToggle /> : null}
    </nav>
  )
}
