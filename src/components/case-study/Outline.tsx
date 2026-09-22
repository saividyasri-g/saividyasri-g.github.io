import { useEffect, useRef, useState } from 'react'
import { ArrowIcon } from '../ui/ArrowIcon'

interface OutlineItem {
  id: string
  num: string
  label: string
}

interface OutlineProps {
  items: OutlineItem[]
  nextProject?: { label: string; href: string }
}

export default function Outline({ items, nextProject }: OutlineProps) {
  const [active, setActive] = useState(items[0]?.id ?? '')
  const [showTop, setShowTop] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  /*
   * "Scroll to top" appears above the section list only when TopBar has left
   * the viewport. Observing the TopBar element directly (rather than a scroll
   * threshold) means the trigger always matches what the reader actually
   * sees, regardless of TopBar height changes across breakpoints.
   */
  useEffect(() => {
    const topBar = document.querySelector('.top-bar')
    if (!topBar) return
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => setShowTop(!e.isIntersecting)) },
      { threshold: 0 },
    )
    observer.observe(topBar)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const ids = items.map(i => i.id)
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  /*
   * Mirror the active section id onto a data attribute so CSS can style content
   * inside that section (e.g. its eyebrow) as the reader scrolls, without every
   * eyebrow having to subscribe to the active state through React.
   */
  useEffect(() => {
    const el = document.getElementById(active)
    if (!el) return
    el.setAttribute('data-section-active', 'true')
    return () => el.removeAttribute('data-section-active')
  }, [active])

  return (
    <aside
      className="layout-sidebar"
      style={{
        background: 'transparent',
        paddingTop: 'var(--space-10)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignSelf: 'flex-start',
        transition: 'var(--transition-theme)',
      }}
    >
      <div>
        {showTop && (
          <a
            href="#/"
            className="outline-link"
            style={{
              display: 'inline-flex',
              width: 'fit-content',
              alignItems: 'center',
              justifyContent: 'flex-start',
              textAlign: 'left',
              gap: 'var(--space-2)',
              padding: 'var(--space-1) var(--space-2)',
              marginBottom: 'var(--space-4)',
              borderRadius: 'var(--radius-full)',
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--text-sm)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: 'var(--color-text-meta)',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
              <path d="M2 6h8M6 2L2 6l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </a>
        )}
        <nav ref={navRef} style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 'var(--space-2)', marginTop: showTop ? 0 : 'var(--space-2)' }}>
          {items.map(item => {
            const on = active === item.id
            return (
              <a
                key={item.id}
                ref={el => { linkRefs.current[item.id] = el }}
                href={`#${item.id}`}
                className="outline-link"
                onClick={e => {
                  e.preventDefault()
                  document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  gap: 'var(--space-2)',
                  padding: 'var(--space-1) var(--space-2)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--text-sm)',
                  fontWeight: on ? 400 : 400,
                  lineHeight: 1.2,
                  color: on ? 'var(--color-text-title)' : 'var(--color-text-meta)',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                {item.num && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      letterSpacing: '.06em',
                      color: on ? 'var(--color-accent)' : 'var(--color-text-faint)',
                      transition: 'color var(--duration-fast)',
                    }}
                  >
                    {item.num}
                  </span>
                )}
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>

      {nextProject && (
        <a
          href={nextProject.href}
          className="outline-next-project"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
            background: 'var(--color-surface-card)',
            border: '1px solid var(--color-border-hair)',
            borderRadius: 'var(--radius-widget)',
            padding: '14px 16px',
            textDecoration: 'none',
            transition: 'var(--transition-theme)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: '.14em',
              textTransform: 'uppercase' as const,
              color: 'var(--color-text-meta)',
              transition: 'var(--transition-theme)',
            }}
          >
            Next project
          </span>
          <span
            style={{
              fontSize: 'var(--text-base)',
              fontWeight: 600,
              color: 'var(--color-text-title)',
              letterSpacing: '-0.01em',
              transition: 'var(--transition-theme)',
            }}
          >
            {nextProject.label}{' '}
            <span className="nav-arrow" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <ArrowIcon direction="right" />
            </span>
          </span>
        </a>
      )}
    </aside>
  )
}
