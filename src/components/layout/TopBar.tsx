import NavPill from './NavPill'
import { ArrowIcon } from '../ui/ArrowIcon'

const LOGO_TILE_SIZE = 24
const LOGO_IMG_SIZE = 24
const LOGO_INNER_PADDING = '0px'

interface TopBarProps {
  /** False on index pages (Work, Lab), which are light-only. See spec §8. */
  showThemeToggle?: boolean
  /** When set, replaces the logo with a breadcrumb: ← Work / {label}. */
  breadcrumb?: { label: string }
}

export default function TopBar({ showThemeToggle = true, breadcrumb }: TopBarProps) {
  const defaultSrc = '/logo-default.svg'
  const hoverSrc = '/logo-hover.svg'

  return (
    <div className="top-bar-sticky">
      <div
        className="top-bar"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-6)',
          height: 'var(--top-bar-height)',
          maxWidth: '1800px',
          margin: '0 auto',
          padding: '0 var(--page-inset)',
        }}
      >
        {breadcrumb ? (
          <nav className="top-bar-breadcrumb" aria-label="Breadcrumb" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <a href="#/" className="top-bar-breadcrumb__back" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <ArrowIcon direction="left" size={14} />
              Work
            </a>
            <span className="top-bar-breadcrumb__sep">/</span>
            <span className="top-bar-breadcrumb__current">{breadcrumb.label}</span>
          </nav>
        ) : (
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
              transition: 'var(--transition-theme)',
              flexShrink: 0,
            }}
          >
            <span style={{ position: 'relative', width: `${LOGO_IMG_SIZE}px`, height: `${LOGO_IMG_SIZE}px`, display: 'block' }}>
              <img
                src={defaultSrc}
                alt=""
                width={LOGO_IMG_SIZE}
                height={LOGO_IMG_SIZE}
                className="top-bar-logo__default"
                style={{ position: 'absolute', inset: 0, display: 'block' }}
              />
              <img
                src={hoverSrc}
                alt=""
                width={LOGO_IMG_SIZE}
                height={LOGO_IMG_SIZE}
                className="top-bar-logo__hover"
                style={{ position: 'absolute', inset: 0, display: 'block' }}
              />
            </span>
          </a>
        )}
        <NavPill showThemeToggle={showThemeToggle} />
      </div>
    </div>
  )
}
