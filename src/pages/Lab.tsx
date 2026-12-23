import { useState } from 'react'
import HoloAvatar from '../components/HoloAvatar'
import Footer from '../components/ui/Footer'
import TopBar from '../components/layout/TopBar'
import IntroColumn from '../components/index/IntroColumn'
import PageEntry from '../components/motion/PageEntry'
import Reveal from '../components/motion/Reveal'
import { experiments, type Experiment } from '../content/experiments'

const componentMap: Record<string, React.FC> = {
  HoloAvatar,
}

function ExperimentCard({ experiment }: { experiment: Experiment }) {
  const [hovered, setHovered] = useState(false)
  const { media, title, subtitle, href } = experiment
  const clickable = !!href

  const borderStyle: React.CSSProperties = {
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--color-border-hair)',
    borderColor: hovered
      ? 'var(--color-border-hair-hover)'
      : 'var(--color-border-hair)',
    background: 'var(--color-surface-card)',
    transition: 'border-color var(--duration-hover) var(--ease-standard)',
  }

  let mediaEl: React.ReactNode
  if (media.kind === 'video') {
    mediaEl = (
      <video
        src={media.src}
        autoPlay
        loop
        muted
        playsInline
        style={{ display: 'block', width: '100%', ...borderStyle }}
      />
    )
  } else if (media.kind === 'component') {
    const Comp = componentMap[media.component]
    mediaEl = Comp ? (
      <div style={{ aspectRatio: '1 / 1', position: 'relative', overflow: 'hidden', ...borderStyle }}>
        <Comp />
      </div>
    ) : null
  } else {
    mediaEl = (
      <img
        src={media.src}
        alt={`${title} — preview`}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', width: '100%', ...borderStyle }}
      />
    )
  }

  const inner = (
    <>
      {mediaEl}
      <div style={{ marginTop: 'var(--space-3)' }}>
        <span
          style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 400,
            lineHeight: 'var(--leading-flat)',
            letterSpacing: 'var(--tracking-small)',
            color: hovered ? 'var(--color-accent)' : 'var(--color-text-title)',
            transition: 'color var(--duration-hover) var(--ease-standard)',
          }}
        >
          {title}
        </span>{' '}
        <span style={{ color: 'var(--color-text-faint)' }}>·</span>{' '}
        <span
          style={{
            fontSize: 'var(--text-sm)',
            fontWeight: 400,
            lineHeight: 'var(--leading-flat)',
            letterSpacing: 'var(--tracking-small)',
            color: 'var(--color-text-meta)',
          }}
        >
          {subtitle}
        </span>
      </div>
    </>
  )

  if (!clickable) {
    return <div className="masonry-card">{inner}</div>
  }

  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="masonry-card"
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {inner}
    </a>
  )
}

const labDescription = (
  <>
    <p style={{ margin: 0 }}>
      In-progress experiments, agents I've built through AI-assisted coding,
      and a few things I make by hand.
    </p>
    <p style={{ margin: 'var(--space-1) 0 0' }}>
      See my work on{' '}
      <a
        href="https://github.com/saividyasri-g"
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
      >
        Github
      </a>
      {' '}and{' '}
      <a
        href="https://www.instagram.com/imafartisttoo/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
      >
        Instagram
      </a>
      .
    </p>
  </>
)

export default function Lab() {
  return (
    <>
      <div
        className="reveal-footer-content"
        style={{
          minHeight: '100vh',
          transition: 'var(--transition-theme)',
        }}
      >
        <TopBar showThemeToggle={false} />
        <div
          style={{
            maxWidth: '1800px',
            margin: '0 auto',
            padding: '0 var(--page-inset) var(--page-inset)',
          }}
        >
          <div className="index-layout">
            <PageEntry>
              <IntroColumn title="Laboratory" description={labDescription} />
            </PageEntry>

            <div className="masonry-grid">
              <div className="masonry-col">
                {experiments.filter((_, i) => i % 2 === 0).map((exp, ci) => (
                  <Reveal key={exp.slug} delay={ci * 2 * 0.07} className="masonry-item">
                    <ExperimentCard experiment={exp} />
                  </Reveal>
                ))}
              </div>
              <div className="masonry-col">
                {experiments.filter((_, i) => i % 2 === 1).map((exp, ci) => (
                  <Reveal key={exp.slug} delay={(ci * 2 + 1) * 0.07} className="masonry-item">
                    <ExperimentCard experiment={exp} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
