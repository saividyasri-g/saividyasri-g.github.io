import NavLinks from './NavLinks'
import ThemeToggle from '../ui/ThemeToggle'

/*
 * The static in-page nav pill used by TopBar on Home/Lab/About. White
 * fully-rounded container that wraps NavLinks + the ThemeToggle side-by-side.
 * Distinct from FloatingNav (which is a scroll-triggered fixed pill with a
 * shadow) — this one sits in the document flow at the top of the page.
 */
export default function NavPill() {
  return (
    <nav
      className="nav-pill"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-5)',
        /* Vertical padding matches Figma's 4px; horizontal snaps to --space-2 (8px)
           instead of Figma's 10px so it stays on the 4/8 grid — 2px imperceptible. */
        padding: 'var(--space-1) var(--space-2)',
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-surface-card)',
        transition: 'var(--transition-theme)',
      }}
    >
      <NavLinks />
      <ThemeToggle />
    </nav>
  )
}
