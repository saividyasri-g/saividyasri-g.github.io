import PaletteControls from './PaletteControls'
import PalettePreview from './PalettePreview'
import { usePaletteOverrides } from './usePaletteOverrides'

/*
 * Palette page — personal dev-only tool for iterating on the portfolio's
 * color palette. Accessed via #/palette (not linked from nav).
 *
 * Layout: sticky controls column on the left, two live-page previews on the
 * right (light + dark, side by side). Overrides live in a hook that persists
 * to localStorage, applied to each preview column via inline CSS custom
 * properties on a wrapper — tokens.css is never modified.
 *
 * See notes/palette-page-brief.md for the full spec.
 */

export default function Palette() {
  const { overrides, setOverride, resetOne, resetAll, copyToCss } = usePaletteOverrides()

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        /* Escape the app's usual centered layout — palette page uses the full
           viewport. Position:fixed anchors the palette panel to (0,0) so the
           ScrollToTop from App.tsx doesn't offset it. */
        position: 'fixed',
        inset: 0,
        background: '#fff',
      }}
    >
      <PaletteControls
        overrides={overrides}
        setOverride={setOverride}
        resetOne={resetOne}
        resetAll={resetAll}
        copyToCss={copyToCss}
      />
      <PalettePreview theme="light" overrides={overrides} />
      <PalettePreview theme="dark" overrides={overrides} />
    </div>
  )
}
