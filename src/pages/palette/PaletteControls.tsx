import { useState } from 'react'
import { PALETTE_TOKENS, type PaletteToken } from './usePaletteOverrides'

/*
 * Control panel for the palette page — one row per editable primitive, plus
 * global reset / copy-to-CSS actions. Deliberately styled with hardcoded
 * greys (not design tokens) so the control panel's own appearance doesn't
 * shift when the user drags accent/text colors around.
 */

interface Props {
  overrides: Record<string, string>
  setOverride: (token: PaletteToken, value: string) => void
  resetOne: (token: PaletteToken) => void
  resetAll: () => void
  copyToCss: () => string
}

/** Human-readable labels for each editable primitive. */
const TOKEN_META: Record<string, { label: string; role: string }> = {
  '--primitive-light-title': { label: 'Title', role: 'Headings' },
  '--primitive-light-text': { label: 'Text', role: 'Body highest contrast' },
  '--primitive-light-secondary': { label: 'Secondary', role: 'Body prose' },
  '--primitive-light-meta': { label: 'Meta', role: 'Captions / meta' },
  '--primitive-light-faint': { label: 'Faint', role: 'Faint text / eyebrows' },
  '--primitive-light-hair': { label: 'Hair', role: 'Hairline borders' },
  '--primitive-light-card': { label: 'Card', role: 'Card background' },
  '--primitive-light-page': { label: 'Page', role: 'Page background' },
  '--primitive-light-main': { label: 'Main', role: 'Content panel' },
  '--primitive-light-sidebar': { label: 'Sidebar', role: 'Sidebar tint' },
  '--primitive-light-accent': { label: 'Accent (light)', role: 'Accent — light mode' },
  '--primitive-dark-accent': { label: 'Accent (dark)', role: 'Accent — dark mode' },
}

export default function PaletteControls({ overrides, setOverride, resetOne, resetAll, copyToCss }: Props) {
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle')

  const handleCopy = () => {
    copyToCss()
    setCopyState('copied')
    window.setTimeout(() => setCopyState('idle'), 1500)
  }

  return (
    <aside style={panelStyle}>
      <header style={headerStyle}>
        <h1 style={h1Style}>Palette</h1>
        <p style={helperStyle}>
          Preview only — nothing is saved to <code>tokens.css</code>. Copy the CSS when you&rsquo;re happy.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {Object.keys(PALETTE_TOKENS).map(token => {
          const value = overrides[token] ?? PALETTE_TOKENS[token]
          const dirty = overrides[token] !== undefined
          const { label, role } = TOKEN_META[token]

          return (
            <div key={token} style={rowStyle}>
              <label style={swatchLabelStyle}>
                <input
                  type="color"
                  value={value}
                  onChange={e => setOverride(token, e.target.value)}
                  style={colorInputStyle}
                  aria-label={`${label} color picker`}
                />
              </label>
              <input
                type="text"
                value={value}
                onChange={e => setOverride(token, e.target.value)}
                style={{ ...hexInputStyle, color: dirty ? '#000' : '#666' }}
                aria-label={`${label} hex value`}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: '#111' }}>{label}</div>
                <div style={{ fontSize: 11, color: '#666' }}>{role}</div>
              </div>
              <button
                type="button"
                onClick={() => resetOne(token)}
                disabled={!dirty}
                style={{
                  ...smallBtnStyle,
                  opacity: dirty ? 1 : 0.35,
                  cursor: dirty ? 'pointer' : 'not-allowed',
                }}
                aria-label={`Reset ${label} to default`}
                title="Reset to default"
              >
                ↻
              </button>
            </div>
          )
        })}
      </div>

      <footer style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
        <button type="button" onClick={resetAll} style={btnStyle}>
          Reset all
        </button>
        <button type="button" onClick={handleCopy} style={{ ...btnStyle, background: '#111', color: '#fff' }}>
          {copyState === 'copied' ? 'Copied ✓' : 'Copy as CSS'}
        </button>
      </footer>
    </aside>
  )
}

const panelStyle: React.CSSProperties = {
  padding: 16,
  background: '#fafafa',
  borderRight: '1px solid #e5e5e5',
  fontFamily: 'system-ui, -apple-system, sans-serif',
  overflowY: 'auto',
  height: '100vh',
  width: 320,
  flexShrink: 0,
}

const headerStyle: React.CSSProperties = { marginBottom: 20 }
const h1Style: React.CSSProperties = { fontSize: 16, fontWeight: 600, margin: '0 0 4px', color: '#111' }
const helperStyle: React.CSSProperties = { fontSize: 12, color: '#666', margin: 0, lineHeight: 1.5 }

const rowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: 6,
  borderRadius: 6,
  background: '#fff',
  border: '1px solid #eee',
}

const swatchLabelStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: 4,
  overflow: 'hidden',
  border: '1px solid #ddd',
  cursor: 'pointer',
  flexShrink: 0,
}

const colorInputStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  background: 'transparent',
}

const hexInputStyle: React.CSSProperties = {
  width: 78,
  padding: '4px 6px',
  fontSize: 11,
  fontFamily: 'ui-monospace, SF Mono, Menlo, monospace',
  border: '1px solid #ddd',
  borderRadius: 4,
  background: '#fff',
}

const smallBtnStyle: React.CSSProperties = {
  width: 24,
  height: 24,
  padding: 0,
  border: '1px solid #ddd',
  borderRadius: 4,
  background: '#fff',
  cursor: 'pointer',
  fontSize: 12,
  color: '#666',
  flexShrink: 0,
}

const btnStyle: React.CSSProperties = {
  padding: '6px 12px',
  fontSize: 12,
  fontWeight: 500,
  border: '1px solid #ddd',
  borderRadius: 6,
  background: '#fff',
  cursor: 'pointer',
  fontFamily: 'system-ui, -apple-system, sans-serif',
}
