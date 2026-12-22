import { useEffect, useRef, useState, type ReactNode } from 'react'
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
  /** When true, the card fills its grid row height instead of sizing from `thumbAspect`.
   *  Used to bottom-align a shorter tile with a taller sibling in the same row. */
  fill?: boolean
  /** Accent-colored cursor-follow tooltip label shown on hover (e.g. "View demo",
   *  "View GitHub"). Omitted for cards without an href. */
  tooltipLabel?: string
}

/** Lab tile — same visual language as Work's ProjectCard. MediaCard renders the
    thumbnail/placeholder shell; a 14px/light description sits below it in an
    8px h-padded region separated from the card by an 8px gap. */
function LabCard({ tile }: { tile: LabTile }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, fromRight: false, fromBottom: false })
  const hasThumb = !!(tile.thumbNode || tile.thumb)
  const clickable = !!tile.href
  const showTooltip = clickable && !!tile.tooltipLabel

  const onMouseMove = (e: React.MouseEvent) => {
    if (!showTooltip) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setCursorPos({ x, y, fromRight: x > rect.width / 2, fromBottom: y > rect.height / 2 })
  }

  const tooltip = showTooltip && isHovered ? (
    <span
      aria-hidden
      style={{
        position: 'absolute',
        left: cursorPos.x,
        top: cursorPos.y,
        transform: `translate(${cursorPos.fromRight ? 'calc(-100% - 14px)' : '14px'}, ${cursorPos.fromBottom ? 'calc(-100% - 14px)' : '14px'})`,
        zIndex: 2,
        pointerEvents: 'none',
        background: 'var(--color-accent)',
        color: '#fff',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: 'var(--text-xs)',
        letterSpacing: '0.01em',
        padding: '6px 10px',
        borderRadius: 'var(--radius-full)',
        whiteSpace: 'nowrap',
      }}
    >
      {tile.tooltipLabel}
    </span>
  ) : null

  const outerStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    /* 8px gap between MediaCard and the text region, matching ProjectCard + spec. */
    gap: 'var(--space-2)',
    textDecoration: 'none',
    /* Anchor the whole card to the secondary text color so the clickable
       (<a>) variant doesn't inherit the browser default link color. */
    color: 'var(--color-text-secondary)',
    cursor: clickable ? 'pointer' : 'default',
    transition: 'var(--transition-theme)',
    /* fill mode: card fills its grid row height so a shorter tile bottom-aligns
       with a taller sibling. MediaCard becomes flex:1 below. */
    ...(tile.fill ? { height: '100%' } : null),
  }

  const content = (
    <>
      {/* MediaCard shell — 4px padding + 12px radius + hair border, inner surface
          fills with --color-surface-main. Thumbnail (image or live component) sits
          inside the inner surface; non-thumbnail cards get an empty surface. */}
      <MediaCard
        style={tile.fill ? { flex: 1 } : undefined}
        innerStyle={tile.fill
          ? { position: 'relative' }
          : { position: 'relative', aspectRatio: tile.thumbAspect ?? '1 / 1' }}
      >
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
          lineHeight: 1.6,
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
    <a
      href={tile.href}
      target="_blank"
      rel="noopener noreferrer"
      className="lab-card"
      style={outerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={onMouseMove}
    >
      {tooltip}
      {content}
    </a>
  )
}

/** Hover-driven slideshow used as the painting card thumb. Fills the MediaCard
 *  inner surface edge-to-edge (no padding, no per-image radius). On hover,
 *  cycles images with a horizontal slide; on mouse leave, resets to the first. */
function HoverSlideshow({ images, interval = 1200 }: { images: string[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  const timerRef = useRef<number | null>(null)

  const stop = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }
  const start = () => {
    if (timerRef.current !== null) return
    timerRef.current = window.setInterval(() => {
      setIndex(i => (i + 1) % images.length)
    }, interval)
  }

  useEffect(() => stop, [])

  return (
    <div
      onMouseEnter={start}
      onMouseLeave={() => { stop(); setIndex(0) }}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}
    >
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `translateX(${(i - index) * 100}%)`,
            transition: 'transform 0.5s var(--ease-standard)',
            display: 'block',
          }}
        />
      ))}
    </div>
  )
}

/** Autoplay-muted-loop video used as a LabCard thumbnail. Rendered inside the
 *  absolutely-positioned .card-thumb-wrap so it fills the MediaCard inner surface. */
function VideoThumb({ src }: { src: string }) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
      }}
    />
  )
}

export default function Lab() {
  const colGap = 'var(--space-10)'

  // Column 1 (top block)
  const holoTile: LabTile = {
    desc: 'I made a css-layered hologram inspired from Kyle Turman’s website. Move your cursor over it.',
    thumbNode: (
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <HoloAvatar />
      </div>
    ),
    // Fills its grid row so its bottom aligns with the row's taller sibling
    // (screenprint at 16/10 in the 2/3 slot).
    fill: true,
    href: '/experiments/hologram/index.html',
    tooltipLabel: 'View demo',
  }
  // Column 2 (top block)
  const scraperAgentTile: LabTile = {
    desc: 'Agent that pulls job openings of my interest and keeps track of them, upon the command - "jobs" on my terminal.',
    thumbNode: <VideoThumb src="/lab/job-scraper.mp4" />,
    thumbAspect: '16 / 10',
    href: 'https://github.com/saividyasri-g/job-scraper',
    tooltipLabel: 'View GitHub',
  }
  const screenprintTile: LabTile = {
    desc: 'I explored screen print effect on images. Combining this with hologram trick led to some fun outputs.',
    thumbNode: <VideoThumb src="/lab/screenprint.mp4" />,
    thumbAspect: '16 / 10',
    href: '/experiments/screenprint/index.html',
    tooltipLabel: 'View demo',
  }

  // AI Inference tile temporarily hidden from the bento — screenprint occupies
  // its slot in Row 2. Restore by adding it back into the grid below.
  // const aiInferenceTile: LabTile = {
  //   desc: 'Investigated buying journey of AI inference tools in mid-size companies, and how that should shape the intake interaction.',
  //   thumb: '/ai_inference/header.png',
  //   thumbAspect: '16 / 10',
  //   href: '#/ai-inference-tools',
  // }
  const courseCompassTile: LabTile = {
    desc: 'An AI-assisted course discovery concept that helps students identify curriculum paths based on goals, constraints, and prior knowledge.',
    thumbNode: <VideoThumb src="/lab/course-compass.mp4" />,
    thumbAspect: '16 / 10',
  }

  // Bottom row
  const comicsTile: LabTile = {
    desc: 'I create comic illustrations. I post them on my Instagram, and sometimes I print them as zines.',
    thumb: '/comic.jpeg',
    thumbAspect: '4 / 3',
    href: 'https://www.instagram.com/imafartisttoo/',
    tooltipLabel: 'View comics',
  }
  const paintingTile: LabTile = {
    desc: 'Painting was one of the many classes my mom signed me up for as a kid, and one of the few that stuck.',
    thumbNode: (
      <HoverSlideshow images={['/painting/IMG_7703.jpeg', '/painting/IMG_7704.jpeg', '/painting/IMG_7705.jpeg']} />
    ),
    thumbAspect: '4 / 3',
  }

  return (
    <>
      <div
        className="reveal-footer-content"
        style={{
          minHeight: '100vh',
          transition: 'var(--transition-theme)',
        }}
      >
      <div className="layout-content layout-content--centered page-outer-pad" style={{ padding: 'var(--space-20) var(--space-10) var(--space-20)', background: 'var(--color-surface-page)', transition: 'var(--transition-theme)' }}>
        <TopBar showThemeToggle={false} />
        <h1
          style={{
            fontSize: 'var(--text-md)',
            lineHeight: 1.2,
            fontWeight: 600,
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
            lineHeight: 1.6,
            fontWeight: 400,
            color: 'var(--color-text-meta)',
            margin: 0,
            transition: 'var(--transition-theme)',
          }}
        >
          In-progress experiments, agents I've built through AI-assisted coding, and a few things I make by hand.
        </p>

        {/* Experimental-links line — inline underlined hyperlinks reading as one
            sentence that continues from the description above. No pill/hover
            chrome, no icons. 64px bottom gap preserves the header→grid rhythm. */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-base)',
            lineHeight: 1.6,
            color: 'var(--color-text-meta)',
            margin: 'var(--space-1) 0 var(--space-16)',
            transition: 'var(--transition-theme)',
          }}
        >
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

        {/* Bento grid — 6 equal columns so full-width, half-width, and 2/3-width
            slots all divide cleanly. Every tile is 16/10 aspect so heights within
            each row match automatically at equal widths.
              Row 1: Course Compass (full-width, span 6)
              Row 2: Hologram (1/3, span 2) | Screenprint (2/3, span 4)
              Row 3: Scraper (full-width, span 6)
              Row 4: Instagram/comics (span 3) | Painting (span 3)
            Collapses to a single stacked column ≤768px via .lab-bento (index.css). */}
        <div
          className="lab-bento"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: colGap,
            alignItems: 'stretch',
          }}
        >
          {/* Row 1 — Course Compass full width */}
          <div style={{ gridColumn: '1 / -1' }}><LabCard tile={courseCompassTile} /></div>
          {/* Row 2 — Hologram (1/3) + Screenprint (2/3) */}
          <div style={{ gridColumn: 'span 2' }}><LabCard tile={holoTile} /></div>
          <div style={{ gridColumn: 'span 4' }}><LabCard tile={screenprintTile} /></div>
          {/* Row 3 — Scraper full width */}
          <div style={{ gridColumn: '1 / -1' }}><LabCard tile={scraperAgentTile} /></div>
          {/* Row 4 — Instagram + Painting, equal halves */}
          <div style={{ gridColumn: 'span 3' }}><LabCard tile={comicsTile} /></div>
          <div style={{ gridColumn: 'span 3' }}><LabCard tile={paintingTile} /></div>
        </div>
      </div>
      </div>
      <Footer />
    </>
  )
}
