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
  title?: string
  tags?: string[]
  overview?: ReactNode
  impact?: ReactNode
  description?: ReactNode
  topMedia?: ReactNode
  meta?: MetaItem[]
  belowMeta?: ReactNode
  hero?: ReactNode
  children: ReactNode
}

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
      <TopBar showThemeToggle={false} breadcrumb={title ? { label: title } : undefined} />
      <div ref={topBarSentinelRef} aria-hidden style={{ height: 0 }} />
      <div
        style={{
          maxWidth: '1800px',
          margin: '0 auto',
          padding: '0 var(--page-inset) var(--page-inset)',
          transition: 'var(--transition-theme)',
        }}
      >

        <div className="case-study-layout">
          <div
            className="case-study-rail"
            style={{
              opacity: outlineRevealed ? 1 : 0,
              visibility: outlineRevealed ? 'visible' : 'hidden',
              transition: 'opacity 240ms ease-out, visibility 240ms',
            }}
          >
            <Outline items={outline} nextProject={nextProject} />
          </div>

          <div className="case-study-main">
            {title ? (
              <TopBlock title={title} tags={tags} overview={overview} impact={impact} description={description} topMedia={topMedia} meta={meta} belowMeta={belowMeta} />
            ) : (
              hero
            )}

            {children}
          </div>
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
