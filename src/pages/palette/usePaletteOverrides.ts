import { useCallback, useEffect, useState } from 'react'

/*
 * Palette-tool state: which primitive tokens have been overridden in the preview,
 * persisted to localStorage so the session survives a refresh. The tool never
 * writes to tokens.css — overrides apply only to the palette page's preview
 * columns via inline CSS custom-property style on a wrapper div.
 */

/** Editable primitives + their tokens.css defaults, in the order they render in the control panel. */
export const PALETTE_TOKENS: Record<string, string> = {
  '--primitive-light-title': '#111316',
  '--primitive-light-text': '#191b1e',
  '--primitive-light-secondary': '#3f454c',
  '--primitive-light-meta': '#5f6570',
  '--primitive-light-faint': '#9aa0a7',
  '--primitive-light-hair': '#e6e8eb',
  '--primitive-light-card': '#fcfcfc',
  '--primitive-light-page': '#f5f6f7',
  '--primitive-light-main': '#f7f8f9',
  '--primitive-light-sidebar': '#eceef0',
  '--primitive-light-accent': '#6366f1',
  '--primitive-dark-accent': '#818cf8',
}

export type PaletteToken = string
export type Overrides = Record<string, string>

const STORAGE_KEY = 'palette-tool-overrides-v1'

export function usePaletteOverrides() {
  const [overrides, setOverrides] = useState<Overrides>(() => {
    if (typeof window === 'undefined') return {}
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return {}
      const parsed = JSON.parse(raw)
      return typeof parsed === 'object' && parsed !== null ? parsed : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides))
    } catch {
      /* private mode / storage full — silently skip */
    }
  }, [overrides])

  const setOverride = useCallback((token: PaletteToken, value: string) => {
    setOverrides(prev => ({ ...prev, [token]: value }))
  }, [])

  const resetOne = useCallback((token: PaletteToken) => {
    setOverrides(prev => {
      const next = { ...prev }
      delete next[token]
      return next
    })
  }, [])

  const resetAll = useCallback(() => setOverrides({}), [])

  const getValue = useCallback(
    (token: PaletteToken): string => overrides[token] ?? PALETTE_TOKENS[token],
    [overrides],
  )

  /** Format the current values as a paste-ready `:root { ... }` CSS block matching tokens.css primitive naming. */
  const copyToCss = useCallback((): string => {
    const lines = Object.keys(PALETTE_TOKENS).map(
      t => `  ${t}: ${overrides[t] ?? PALETTE_TOKENS[t]};`,
    )
    const block = `:root {\n${lines.join('\n')}\n}\n`
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(block).catch(() => { /* clipboard blocked — ignore, block is still returned */ })
    }
    return block
  }, [overrides])

  return { overrides, setOverride, resetOne, resetAll, getValue, copyToCss }
}
