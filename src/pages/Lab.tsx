import { useState, type ReactNode } from 'react'
import HoloAvatar from '../components/HoloAvatar'
import TopBar from '../components/layout/TopBar'
import MediaCard from '../components/ui/MediaCard'
import Footer from '../components/ui/Footer'

interface LabTile {
  desc: string
  href?: string
  /** Static image thumbnail. */
  thumb?: string
  /** Live component thumbnail (e.g. the hologram effect) — takes precedence over `thumb`. */
  thumbNode?: ReactNode
  thumbAspect?: string
}

/** Lab tile — same visual language as Work's ProjectCard. MediaCard renders the
    thumbnail/placeholder shell; a 14px/light description sits below it in an
    8px h-padded region separated from the card by an 8px gap. */
function LabCard({ tile }: { tile: LabTile }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const hasThumb = !!(tile.thumbNode || tile.thumb)
  const clickable = !!tile.href

  const outerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    /* 8px gap between MediaCard and the text region, matching ProjectCard + spec. */
    gap: 'var(--space-2)',
    textDecoration: 'none',
    cursor: clickable ? 'pointer' : 'default',
    transition: 'var(--transition-theme)',
  }

  const content = (
    <>
      {/* MediaCard shell — 4px padding + 12px radius + hair border, inner surface
          fills with --color-surface-main. Thumbnail (image or live component) sits
          inside the inner surface; non-thumbnail cards get an empty surface. */}
      <MediaCard innerStyle={{ position: 'relative', aspectRatio: tile.thumbAspect ?? '1 / 1' }}>
        {hasThumb && (
          <div
            className="card-thumb-wrap"
            style={{ position: 'absolute', inset: 0 }}
          >
            {tile.thumbNode ?? (
              <img
                src={tile.thumb}
                alt=""
                className="card-thumb"
                onLoad={() => setImgLoaded(true)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  opacity: imgLoaded ? 1 : 0,
                  transition: 'opacity 0.5s ease-out, transform 0.55s var(--ease-standard)',
                }}
              />
            )}
          </div>
        )}
      </MediaCard>

      {/* Description below the card — 14px, light weight, 150% line-height,
          secondary color; 8px inline padding matches the annotated spec. */}
      <p
        style={{
          padding: '0 var(--space-2)',
          fontSize: 'var(--text-sm)',
          fontWeight: 300,
          lineHeight: 1.5,
          color: 'var(--color-text-secondary)',
          margin: 0,
          transition: 'var(--transition-theme)',
        }}
      >
        {tile.desc}
      </p>
    </>
  )

  if (!clickable) {
    return <div className="lab-card" style={outerStyle}>{content}</div>
  }

  return (
    <a href={tile.href} target="_blank" rel="noopener noreferrer" className="lab-card" style={outerStyle}>
      {content}
    </a>
  )
}

const SHUFFLE_S = 1.2
const LIFT_SCALE = 1.18

/** Painting photos laid out like a fanned-out stack of cards — centered, rotated outward from the middle image, middle image on top. Hovering a card that's peeking out from behind shuffles it to front: it lifts, carries over to the front slot, and settles back down — all one continuous `@keyframes` timeline (`painting-card-to-front` in index.css) rather than several transitions stitched together in JS, so the motion doesn't step between phases. The other cards in the stack ease over to their new offsets on a plain `transition` at the same time. */
function FannedPhotos({ images }: { images: string[] }) {
  const [order, setOrder] = useState(images)
  const [lift, setLift] = useState<{ src: string; fromX: number; fromRot: number } | null>(null)

  const bringToFront = (src: string) => {
    if (lift) return
    const mid = (order.length - 1) / 2
    const fromIndex = order.indexOf(src)
    if (fromIndex === mid) return
    const fromOffset = fromIndex - mid
    setLift({ src, fromX: fromOffset * 56, fromRot: fromOffset * 9 })
    setOrder(prev => {
      const rest = prev.filter(s => s !== src)
      const insertAt = Math.floor(rest.length / 2)
      return [...rest.slice(0, insertAt), src, ...rest.slice(insertAt)]
    })
  }

  const mid = (order.length - 1) / 2

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {order.map((src, i) => {
        const offset = i - mid
        const isLifting = lift?.src === src

        const style: React.CSSProperties = {
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '52%',
          aspectRatio: '4 / 5',
          zIndex: isLifting ? order.length + 1 : order.length - Math.abs(offset),
          borderRadius: 'var(--radius-sm)',
          overflow: 'hidden',
          border: '4px solid #fff',
          boxShadow: isLifting ? '0 20px 40px rgba(0,0,0,0.3)' : '0 10px 24px rgba(0,0,0,0.2)',
        }

        if (isLifting && lift) {
          Object.assign(style, {
            '--from-x': `${lift.fromX}px`,
            '--from-rot': `${lift.fromRot}deg`,
            '--to-x': `${offset * 56}px`,
            '--to-rot': `${offset * 9}deg`,
            '--lift-scale': LIFT_SCALE,
            animation: `painting-card-to-front ${SHUFFLE_S}s var(--ease-standard) forwards`,
          })
        } else {
          style.transform = `translate(-50%, -50%) translateX(${offset * 56}px) rotate(${offset * 9}deg) scale(1)`
          style.transition = `transform ${SHUFFLE_S}s var(--ease-standard), box-shadow ${SHUFFLE_S}s var(--ease-standard)`
        }

        return (
          <div
            key={src}
            className="painting-card"
            onMouseEnter={() => bringToFront(src)}
            onAnimationEnd={() => setLift(cur => (cur?.src === src ? null : cur))}
            style={style}
          >
            <img
              src={src}
              alt=""
              style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        )
      })}
    </div>
  )
}

export default function Lab() {
  const colGap = 'var(--space-6)'

  // Column 1 (top block)
  const holoTile: LabTile = {
    desc: 'I made a css-layered hologram inspired from Kyle Turman’s website. It’s a pretty cool css trick.',
    thumbNode: (
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <HoloAvatar />
      </div>
    ),
    // Shorter than the default 1/1 square — trims the column so this card's stack
    // bottoms out flush with the Visual Effect card at the bottom of column 2.
    thumbAspect: '15 / 14',
    href: '/experiments/hologram/index.html',
  }
  const researchAgentTile: LabTile = {
    desc: 'A second agent for deeper company or domain research based on my rules and hands me a good material before conversations.',
    href: 'https://github.com/saividyasri-g/company-intel',
  }

  // Column 2 (top block)
  const scraperAgentTile: LabTile = {
    desc: 'A job-scraper agent I built for myself - pulls listings, adds company intel, tracks applications. Seems like a necessity in 2026.',
    href: 'https://github.com/saividyasri-g/job-scraper',
  }
  const screenprintTile: LabTile = {
    desc: 'I explored screen print effect on images. Combining this with hologram trick led to some good outputs.',
    thumb: '/experiments/screenprint-thumb.png',
    href: '/experiments/screenprint/index.html',
  }

  // Bottom row
  const comicsTile: LabTile = {
    desc: 'I create comic illustrations in a weirdly ugly-cute aesthetic. An ongoing side thing.',
    thumb: '/comic.jpeg',
    thumbAspect: '2 / 3',
    href: 'https://www.instagram.com/imafartisttoo/',
  }
  const paintingTile: LabTile = {
    desc: 'Painting was one of the many classes my mom signed me up for as a kid, and one of the few that stuck. Lately, trying to pick it back up.',
    thumbNode: (
      <FannedPhotos images={['/painting/IMG_7703.jpeg', '/painting/IMG_7704.jpeg', '/painting/IMG_7705.jpeg']} />
    ),
    // Taller than 4/3 — bottoms this card out flush with the Illustration
    // card beside it in the bottom row.
    thumbAspect: '6 / 5',
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-surface-page)',
        transition: 'var(--transition-theme)',
      }}
    >
      <div className="layout-content layout-content--centered page-outer-pad" style={{ padding: 'var(--space-20) var(--space-10) var(--space-20)', background: 'var(--color-surface-main)', transition: 'var(--transition-theme)' }}>
        <TopBar />
        <h1
          style={{
            fontSize: 'var(--text-md)',
            lineHeight: 1.4,
            fontWeight: 600,
            letterSpacing: '-0.005em',
            margin: '0 0 var(--space-3)',
            color: 'var(--color-text-title)',
            transition: 'var(--transition-theme)',
          }}
        >
          Laboratory
        </h1>
        <p
          style={{
            fontSize: 'var(--text-base)',
            lineHeight: 1.55,
            fontWeight: 400,
            color: 'var(--color-text-meta)',
            margin: 0,
            transition: 'var(--transition-theme)',
          }}
        >
          In-progress experiments, agents I've built through AI-assisted coding, and a few things I make by hand.
        </p>

        {/* "Find my experimental stuff at:" + GitHub / Instagram — flows directly
            under the description as if it's part of the same paragraph (no top
            margin). Same nav-link treatment as About's Connect row. 64px bottom
            gap before the tile grid preserves the header→grid rhythm. */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            marginBottom: 'var(--space-16)',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--text-base)',
              lineHeight: 1.55,
              color: 'var(--color-text-meta)',
              transition: 'var(--transition-theme)',
            }}
          >
            Find my experimental stuff on -
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
            {[
              { label: 'Github', href: 'https://github.com/saividyasri-g', icon: '/icons/github.svg' },
              { label: 'Instagram', href: 'https://www.instagram.com/imafartisttoo/', icon: '/icons/instagram.svg' },
            ].map(link => (
              <span
                key={link.label}
                className="nav-link"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0 6px',
                  margin: '0 -6px',
                  borderRadius: 'var(--radius-lg)',
                  transition: 'var(--transition-theme)',
                }}
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'var(--text-base)',
                    color: 'var(--color-text-meta)',
                    textDecoration: 'none',
                  }}
                >
                  <span
                    role="img"
                    aria-label=""
                    className="hover-accent-icon"
                    style={{
                      display: 'block',
                      width: '14px',
                      height: '14px',
                      flexShrink: 0,
                      maskImage: `url(${link.icon})`,
                      WebkitMaskImage: `url(${link.icon})`,
                      maskSize: 'contain',
                      WebkitMaskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                    }}
                  />
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </div>

        {/* Top block — two independent flex columns (not a row-locked grid), so each stack's total height is free to differ.
            Both rows collapse to a single stacked column on mobile via .lab-cards-row (see index.css ≤768). */}
        <div className="lab-cards-row" style={{ display: 'flex', gap: colGap }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: colGap }}>
            <LabCard tile={holoTile} />
            <LabCard tile={researchAgentTile} />
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: colGap }}>
            <LabCard tile={scraperAgentTile} />
            <LabCard tile={screenprintTile} />
          </div>
        </div>

        {/* Bottom row — comics narrower, painting wider. */}
        <div className="lab-cards-row" style={{ display: 'flex', gap: colGap, marginTop: colGap }}>
          <div style={{ flex: '1' }}>
            <LabCard tile={comicsTile} />
          </div>
          <div style={{ flex: '1.8' }}>
            <LabCard tile={paintingTile} />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
