import { useEffect, useRef, useState, type ReactNode } from 'react'
import TopBar from '../layout/TopBar'
import MediaCard from '../ui/MediaCard'
import Outline from './Outline'
import { eyebrowStyle, pStyle } from './Prose'

interface OutlineItem {
  id: string
  num: string
  label: string
}

interface MetaItem {
  label: string
  value: ReactNode
}

interface CaseStudyShellProps {
  outline: OutlineItem[]
  nextProject?: { label: string; href: string }
  /* Structured top block. When `title` is set, the shell renders:
     h1 → Overview + Impact 2-col → topMedia (in MediaCard) → optional meta row.
     This is the current pattern. */
  title?: string
  /* Short tags rendered as an eyebrow row directly under the h1
     (e.g. ["Enterprise", "Shipped 2023"]). */
  tags?: string[]
  overview?: ReactNode
  impact?: ReactNode
  /** Single-line description rendered below the tags, above the media.
   *  Used instead of overview+impact when a short summary is enough. */
  description?: ReactNode
  topMedia?: ReactNode
  /* Alt text for topMedia when it's a bare <img>. Only used if topMedia is a string src. */
  meta?: MetaItem[]
  belowMeta?: ReactNode
  /* Legacy hero prop for pages not yet migrated to the structured top block.
     Rendered directly above `children`, unchanged from the old pattern.
     Ignored when `title` is present. */
  hero?: ReactNode
  children: ReactNode
}

/*
 * Canonical shell for every case-study page. Main column matches Home
 * exactly: 860px `.layout-content` cap + 80/40 `.page-outer-pad` padding,
 * viewport-centered. The Outline sidebar is positioned in the right gutter
 * OUTSIDE the main column via `.case-study-outline-external` (see index.css)
 * — main content stays at Home's horizontal position, sidebar sits 8px to
 * the right of the padded content edge.
 *
 * Sidebar is hidden below ~1152px viewport (where it would overlap main).
 */
export default function CaseStudyShell({
  outline,
  nextProject,
  title,
  tags,
  overview,
  impact,
  description,
  topMedia,
  meta,
  belowMeta,
  hero,
  children,
}: CaseStudyShellProps) {
  /* Sidebar stays hidden until the TopBar scrolls out of view. A zero-height
     sentinel is placed just below the TopBar; IntersectionObserver flips the
     revealed state the moment that sentinel's top crosses the viewport top
     edge (i.e. the TopBar is fully off-screen). */
  const topBarSentinelRef = useRef<HTMLDivElement>(null)
  const [outlineRevealed, setOutlineRevealed] = useState(false)
  useEffect(() => {
    const el = topBarSentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setOutlineRevealed(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-surface-page)',
        color: 'var(--color-text-body)',
        fontFamily: 'var(--font-sans)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div className="case-study-shell" style={{ position: 'relative' }}>
        <div
          className="layout-content layout-content--centered page-outer-pad"
          style={{
            padding: 'var(--space-20) var(--space-10) var(--space-20)',
            background: 'var(--color-surface-main)',
            transition: 'var(--transition-theme)',
          }}
        >
          <TopBar />
          <div ref={topBarSentinelRef} aria-hidden style={{ height: 0 }} />

          {title ? (
            <TopBlock title={title} tags={tags} overview={overview} impact={impact} description={description} topMedia={topMedia} meta={meta} belowMeta={belowMeta} />
          ) : (
            hero
          )}

          {children}
        </div>

        <div
          className="case-study-outline-external"
          style={{
            opacity: outlineRevealed ? 1 : 0,
            visibility: outlineRevealed ? 'visible' : 'hidden',
            transition: 'opacity 240ms ease-out, visibility 240ms',
          }}
        >
          <Outline items={outline} nextProject={nextProject} />
        </div>
      </div>
    </div>
  )
}

interface TopBlockProps {
  title: string
  tags?: string[]
  overview?: ReactNode
  impact?: ReactNode
  description?: ReactNode
  topMedia?: ReactNode
  meta?: MetaItem[]
  belowMeta?: ReactNode
}

/*
 * The at-a-glance top of a case study — everything a reader should see in
 * the first viewport (title, overview + impact, media, meta) before any
 * outline section starts. Not itself a scroll target; sits above the first
 * `<section id="...">` in the page body.
 */
function TopBlock({ title, tags, overview, impact, description, topMedia, meta, belowMeta }: TopBlockProps) {
  return (
    <div style={{ marginBottom: 'var(--space-16)' }}>
      {topMedia && (
        <MediaCard
          style={{ marginBottom: 'var(--space-5)', padding: 0 }}
          innerStyle={{ position: 'relative', aspectRatio: '16 / 10', border: 'none' }}
        >
          {topMedia}
        </MediaCard>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-4)',
        }}
      >
        <h1
          style={{
            fontSize: 'var(--text-xl)',
            lineHeight: 1.2,
            fontWeight: 600,
            color: 'var(--color-text-title)',
            margin: 0,
            transition: 'var(--transition-theme)',
          }}
        >
          {title}
        </h1>

        {tags && tags.length > 0 && (
          <div
            className="case-study-top-tags"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-4)',
              flexShrink: 0,
            }}
          >
            {tags.map(tag => (
              <span key={tag} className="case-study-eyebrow" style={{ ...eyebrowStyle, marginBottom: 0 }}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {description && (
        <div style={{ ...pStyle, margin: '0 0 var(--space-10)' }}>{description}</div>
      )}

      {(overview || impact) && (
        <div
          className="case-study-top-summary"
          style={{
            display: 'grid',
            gridTemplateColumns: overview && impact ? 'repeat(2, minmax(0, 1fr))' : '1fr',
            gap: 'var(--space-10)',
            marginBottom: 'var(--space-10)',
          }}
        >
          {overview && (
            <div>
              <span className="case-study-eyebrow" style={eyebrowStyle}>Problem overview</span>
              <div style={{ ...pStyle, margin: 0 }}>{overview}</div>
            </div>
          )}
          {impact && (
            <div>
              <span className="case-study-eyebrow" style={eyebrowStyle}>Solution & Impact</span>
              <div style={{ ...pStyle, margin: 0 }}>{impact}</div>
            </div>
          )}
        </div>
      )}

      {meta && meta.length > 0 && (
        <div
          className="case-study-top-meta"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${meta.length}, minmax(0, 1fr))`,
            gap: 'var(--space-10)',
          }}
        >
          {meta.map(item => (
            <div key={item.label}>
              <span className="case-study-eyebrow" style={eyebrowStyle}>{item.label}</span>
              <p style={{ ...pStyle, margin: 0 }}>{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {belowMeta && (
        <div style={{ marginTop: 'var(--space-5)' }}>
          {belowMeta}
        </div>
      )}
    </div>
  )
}
