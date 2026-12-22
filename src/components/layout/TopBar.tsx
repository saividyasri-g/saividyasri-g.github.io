import NavPill from './NavPill'
import { useTheme } from '../../context/ThemeContext'

/*
 * Page top bar — logo tile on the left, nav pill on the right. Sits in the
 * document flow at the top of every page (not sticky). Since FloatingNav was
 * removed, TopBar is the only nav affordance and scrolls away with the page.
 *
 * Logo spec (per notes/home-redesign-instructions.md): 32×32 SVG inside a 36×36
 * white container with 2px inner padding and --radius-md (8px) border-radius.
 * Uses theme-aware SVG pairs — light-logo(-hover) in light mode, dark-logo
 * (-hover) in dark mode. 36 and 32 are Figma-spec dimensions that don't map
 * to design tokens; kept as named constants here. 2px inner padding is below
 * the 4/8 spacing grid — kept as a literal for the same reason.
 */

const LOGO_TILE_SIZE = 36
const LOGO_IMG_SIZE = 32
const LOGO_INNER_PADDING = '2px'

interface TopBarProps {
  /** False on index pages (Work, Lab), which are light-only. See spec §8. */
  showThemeToggle?: boolean
}

export default function TopBar({ showThemeToggle = true }: TopBarProps) {
  const { theme } = useTheme()
  const logoBase = theme === 'dark' ? 'dark' : 'light'
  const defaultSrc = `/${logoBase}-logo.svg`
  const hoverSrc = `/${logoBase}-logo-hover.svg`

  return (
    <div
      className="top-bar"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-6)',
        marginBottom: 'var(--space-16)',
      }}
    >
      <a
        href="#/"
        aria-label="Home"
        className="top-bar-logo"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${LOGO_TILE_SIZE}px`,
          height: `${LOGO_TILE_SIZE}px`,
          padding: LOGO_INNER_PADDING,
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-surface-card)',
          transition: 'var(--transition-theme)',
          flexShrink: 0,
        }}
      >
        {/* Default + hover images stacked; opacity crossfade on hover via the
            .top-bar-logo CSS rules (index.css). React swaps the src pair on
            theme change, so the tile always uses the mode-appropriate assets. */}
        <span style={{ position: 'relative', width: `${LOGO_IMG_SIZE}px`, height: `${LOGO_IMG_SIZE}px`, display: 'block' }}>
          <img
            key={`default-${logoBase}`}
            src={defaultSrc}
            alt=""
            width={LOGO_IMG_SIZE}
            height={LOGO_IMG_SIZE}
            className="top-bar-logo__default"
            style={{ position: 'absolute', inset: 0, display: 'block' }}
          />
          <img
            key={`hover-${logoBase}`}
            src={hoverSrc}
            alt=""
            width={LOGO_IMG_SIZE}
            height={LOGO_IMG_SIZE}
            className="top-bar-logo__hover"
            style={{ position: 'absolute', inset: 0, display: 'block' }}
          />
        </span>
      </a>
      <NavPill showThemeToggle={showThemeToggle} />
    </div>
  )
}
