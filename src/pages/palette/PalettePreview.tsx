import { useState, type ComponentType } from 'react'
import Home from '../Home'
import About from '../About'
import Lab from '../Lab'
import Fidelity from '../fidelity'

/*
 * One preview column. Renders a live page component inside a wrapper div that
 * carries theme + primitive-token overrides via CSS custom properties. Because
 * `--color-accent = var(--primitive-light-accent)` (and similar) resolves at
 * the point of use, overriding the primitive on the wrapper cascades correctly
 * into the child page's semantic tokens without touching tokens.css.
 *
 * Caveat: JS `useTheme()` (used by TopBar for logo variant and ThemeToggle for
 * its own state) still reads the *global* app theme. Both preview columns will
 * show the app's global-theme logo, not the column's preview theme. This tool
 * exists for palette review, not behavior parity — if the mismatch becomes a
 * problem, TopBar can accept an optional theme-override prop later.
 */

type PageKey = 'home' | 'about' | 'lab' | 'fidelity'

const PAGES: { key: PageKey; label: string; component: ComponentType }[] = [
  { key: 'home', label: 'Home', component: Home },
  { key: 'about', label: 'About', component: About },
  { key: 'lab', label: 'Lab', component: Lab },
  { key: 'fidelity', label: 'Fidelity', component: Fidelity },
]

interface Props {
  theme: 'light' | 'dark'
  overrides: Record<string, string>
  /** Preview zoom (0.5 = render page at 200% content, downscale to 50%). Defaults to 0.6. */
  scale?: number
}

export default function PalettePreview({ theme, overrides, scale = 0.6 }: Props) {
  const [selected, setSelected] = useState<PageKey>('home')
  const active = PAGES.find(p => p.key === selected)!
  const PageComponent = active.component

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', flex: 1, minWidth: 0, borderRight: '1px solid #e5e5e5' }}>
      {/* Column header: theme label + page tabs */}
      <div style={headerStyle}>
        <span style={themeLabelStyle}>{theme === 'dark' ? 'Dark' : 'Light'}</span>
        <div style={{ display: 'flex', gap: 4 }}>
          {PAGES.map(p => (
            <button
              key={p.key}
              type="button"
              onClick={() => setSelected(p.key)}
              style={{
                ...tabBtnStyle,
                background: selected === p.key ? '#111' : 'transparent',
                color: selected === p.key ? '#fff' : '#666',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scaled preview viewport. Scaled child uses inverse width/height math so
          the scaled content still fills the viewport rather than leaving a gap.
          overflow:auto lets long pages scroll inside the column. */}
      <div style={{ flex: 1, overflow: 'auto', background: theme === 'dark' ? '#0c0f16' : '#f5f6f7' }}>
        <div
          data-theme={theme}
          style={{
            /* Apply all token overrides as inline CSS custom properties on
               this wrapper. Since semantic tokens (--color-accent etc.) are
               defined as var(--primitive-*), overriding the primitive here
               cascades cleanly to all descendants. */
            ...overrides,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: `${100 / scale}%`,
            minHeight: `${100 / scale}vh`,
          } as React.CSSProperties}
        >
          <PageComponent />
        </div>
      </div>
    </div>
  )
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 12px',
  background: '#fafafa',
  borderBottom: '1px solid #e5e5e5',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  flexShrink: 0,
}

const themeLabelStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#666',
}

const tabBtnStyle: React.CSSProperties = {
  padding: '4px 10px',
  fontSize: 11,
  fontWeight: 500,
  border: 'none',
  borderRadius: 4,
  cursor: 'pointer',
  fontFamily: 'system-ui, -apple-system, sans-serif',
}
