import NavPill from './NavPill'

/*
 * Page top bar — logo tile on the left, nav pill on the right. Sits in the
 * document flow at the top of every page (not sticky). Since FloatingNav was
 * removed, TopBar is the only nav affordance and scrolls away with the page.
 *
 * Logo spec (per notes/home-redesign-instructions.md): 32×32 SVG inside a 36×36
 * white container with 2px inner padding and --radius-md (8px) border-radius.
 * 36 and 32 are Figma-spec dimensions that don't map to design tokens; kept as
 * named constants here. 2px inner padding is below the 4/8 spacing grid — kept
 * as a literal for the same reason.
 */

const LOGO_TILE_SIZE = 36
const LOGO_IMG_SIZE = 32
const LOGO_INNER_PADDING = '2px'

export default function TopBar() {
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
          background: 'var(--primitive-light-card)',
          transition: 'var(--transition-theme)',
          flexShrink: 0,
        }}
      >
        {/* Default + hover images stacked; opacity crossfade on hover via the
            .top-bar-logo CSS rules (index.css). Both images preload so the
            first hover has no flash. */}
        <span style={{ position: 'relative', width: `${LOGO_IMG_SIZE}px`, height: `${LOGO_IMG_SIZE}px`, display: 'block' }}>
          <img
            src="/page-logo.svg"
            alt=""
            width={LOGO_IMG_SIZE}
            height={LOGO_IMG_SIZE}
            className="top-bar-logo__default"
            style={{ position: 'absolute', inset: 0, display: 'block' }}
          />
          <img
            src="/page-logo-hover.svg"
            alt=""
            width={LOGO_IMG_SIZE}
            height={LOGO_IMG_SIZE}
            className="top-bar-logo__hover"
            style={{ position: 'absolute', inset: 0, display: 'block' }}
          />
        </span>
      </a>
      <NavPill />
    </div>
  )
}
