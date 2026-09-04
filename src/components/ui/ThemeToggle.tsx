import { useTheme } from '../../context/ThemeContext'

/*
 * Two-slot theme toggle with a sliding knob. Track is 66×26 (Figma spec, off
 * the design system's size scale — kept as component-scoped constants below);
 * padding is 2px vertical / --space-2 horizontal, gap --space-2, radius
 * --radius-lg (16px). Each mode sits in a 20×20 slot holding a 16×16 icon.
 * Both slots are transparent — the visual differentiator is the knob (a
 * --color-knob pill positioned absolutely inside the track) which sits behind
 * the active icon and glides between the two slot positions on toggle.
 */

/* Figma-spec dimensions — off the general 4/8 spacing/size grid, kept as
   named constants scoped to this component rather than polluting tokens.css. */
const TRACK_WIDTH = 66
const TRACK_HEIGHT = 26
const SLOT_SIZE = 20 // matches --primitive-size-20
const ICON_SIZE = 16 // matches --primitive-size-16
const V_PADDING = 2  // below the 4px base unit — kept as a literal
/* Slot centers computed from track math: 2×8px h-padding + 2×20 slots + 8px gap = 64,
   leaving 2px of horizontal slack (1px each side) inside the 66px track. Knob
   sits at the LIGHT position by default and translates by KNOB_TRAVEL when dark
   — using transform (not `left`) so motion is GPU-composited and symmetric in
   both directions instead of competing with the theme-flip layout thrash. */
const KNOB_LEFT_LIGHT = 9 // 8 padding + 1 centering fudge
const KNOB_TRAVEL = 28 // 20 slot + 8 gap
const KNOB_TOP = 3 // 2 v-padding + 1 centering fudge for the 20-tall knob in 22-tall content

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={dark}
      className="theme-toggle"
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-2)',
        width: `${TRACK_WIDTH}px`,
        height: `${TRACK_HEIGHT}px`,
        padding: `${V_PADDING}px var(--space-2)`,
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-surface-main)',
        border: 'none',
        cursor: 'pointer',
        transition: 'background var(--duration-theme)',
      }}
    >
      {/* Sliding knob — sits behind the slots (z-index 0). Its --color-knob fill shows
          through the transparent active slot; when it slides to the other side, the
          inactive slot's grey fill hides it. Hidden on mobile (single-icon mode). */}
      <span
        aria-hidden
        className="theme-toggle__knob"
        style={{
          position: 'absolute',
          left: `${KNOB_LEFT_LIGHT}px`,
          top: `${KNOB_TOP}px`,
          width: `${SLOT_SIZE}px`,
          height: `${SLOT_SIZE}px`,
          borderRadius: 'var(--radius-lg)',
          background: 'var(--color-knob)',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)',
          transform: dark ? `translateX(${KNOB_TRAVEL}px)` : 'translateX(0)',
          transition: 'transform var(--duration-toggle) var(--ease-standard), background var(--duration-theme)',
          willChange: 'transform',
          zIndex: 0,
        }}
      />
      <Slot src="/icons/light.svg" alt="Light mode" active={!dark} />
      <Slot src="/icons/dark.svg" alt="Dark mode" active={dark} />
    </button>
  )
}

function Slot({ src, active }: { src: string; active: boolean; alt: string }) {
  /* Icon rendered via CSS mask so we can recolor it — the SVG file's baked fill is
     discarded and the icon takes whatever color we set here. Active state uses the
     accent (theme-aware — light indigo-500, dark indigo-400); inactive uses the
     meta color. On mobile, only the active slot is rendered (see
     .theme-toggle__slot--inactive display:none in index.css) so the toggle
     collapses to a single-icon button. */
  return (
    <span
      aria-hidden
      className={`theme-toggle__slot theme-toggle__slot--${active ? 'active' : 'inactive'}`}
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${SLOT_SIZE}px`,
        height: `${SLOT_SIZE}px`,
        padding: `${V_PADDING}px`,
        flexShrink: 0,
      }}
    >
      <span
        style={{
          display: 'block',
          width: `${ICON_SIZE}px`,
          height: `${ICON_SIZE}px`,
          background: active ? 'var(--color-accent)' : 'var(--color-text-meta)',
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          transition: 'background var(--duration-theme)',
        }}
      />
    </span>
  )
}
