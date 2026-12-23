import { useState, type ReactNode } from 'react'
import Card from '../components/ui/Card'
import HoloAvatar from '../components/HoloAvatar'
import TopBar from '../components/layout/TopBar'
import MediaCard from '../components/ui/MediaCard'
import Footer from '../components/ui/Footer'

/** Inline text link with a dotted underline and a small autoplay-loop video
 *  popup that follows the cursor while hovered. Popup is fixed-positioned so it
 *  overlays layout; pointer-events disabled so it doesn't steal hover. */
function HoverVideoLink({ href, src, children }: { href: string; src: string; children: ReactNode }) {
  const [hover, setHover] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
        style={{ textDecorationStyle: 'dotted' }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onMouseMove={e => setPos({ x: e.clientX, y: e.clientY })}
      >
        {children}
      </a>
      {hover && (
        <div
          style={{
            position: 'fixed',
            top: pos.y + 16,
            left: pos.x + 12,
            width: 260,
            aspectRatio: '16 / 10',
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden',
            border: '1px solid var(--color-border-hair)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
            background: 'var(--color-surface-main)',
            pointerEvents: 'none',
            zIndex: 1000,
          }}
        >
          <video
            src={src}
            autoPlay
            loop
            muted
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      )}
    </>
  )
}

const toolkit = [
  {
    icon: '/assets/media/about/complexity.svg',
    title: 'Translate Complexity',
    desc: 'I have a knack for breaking down complex problems into a clear set of knowns and unknowns.',
  },
  {
    icon: '/assets/media/about/rapid.svg',
    title: 'Rapid Iteration',
    desc: 'I explore and test ideas early — it’s the most efficient way to find what actually works.',
  },
  {
    icon: '/assets/media/about/systems.svg',
    title: 'Systems & Product Thinking',
    desc: 'I think holistically about product and business, not just design.',
  },
  {
    icon: '/assets/media/about/storytelling.svg',
    title: 'Visual Storytelling',
    desc: 'I transform complex concepts into visually compelling narratives.',
  },
]

const principles = [
  {
    icon: '/assets/media/about/people.svg',
    title: 'People',
    desc: 'Listen and learn from the people you design for and the people you build with.',
  },
  {
    icon: '/assets/media/about/peripheries.svg',
    title: 'Peripheries',
    desc: 'Design for a better life for all, and not just a few.',
  },
  {
    icon: '/assets/media/about/passion.svg',
    title: 'Passion',
    desc: 'Be passionate about what you’re solving for, and care about the details.',
  },
]

const values = [
  {
    title: 'Curiosity & strength',
    desc: 'I ask what no one else seems willing to. Getting here meant I stopped relying on the world around me to feel secure, and started building that security within my own thinking.',
  },
  {
    title: 'Experiences & learning',
    desc: 'I keep an open mind to learn from diverse stories, past and present. Through them I’m invited to experiences and lessons I could never have imagined.',
  },
  {
    title: 'Intuitions & taste',
    desc: 'Intuition is the outcome of reflection and introspection; taste is a sacred quality of a person. Both are strengths I actively cultivate.',
  },
]

function SectionHeader({ label }: { label: string }) {
  /* Small-page-heading treatment: sentence case, 16px, weight 500, title color,
     no letter-spacing, no border-bottom. Slightly taller than body copy so the
     three About sub-sections (Toolkit / Ethics / Current values) read as
     distinct rest points as you scroll. */
  return (
    <h2
      style={{
        margin: `0 0 var(--space-6)`,
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-base)',
        fontWeight: 500,
        lineHeight: 1.2,
        letterSpacing: 0,
        color: 'var(--color-text-title)',
        transition: 'var(--transition-theme)',
      }}
    >
      {label}
    </h2>
  )
}

function IconCard({
  icon,
  title,
  desc,
  hovered,
  onEnter,
  onLeave,
  iconSize = 46,
}: {
  icon: string
  title: string
  desc: string
  hovered: boolean
  onEnter: () => void
  onLeave: () => void
  iconSize?: number
}) {
  return (
    <Card
      style={{
        border: `0.6px solid ${hovered ? 'var(--color-border-hair-hover)' : 'var(--color-border-hair)'}`,
        padding: '20px',
        cursor: 'default',
        transition: `var(--transition-theme), border-color var(--duration-fast) var(--ease-standard)`,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        style={{
          width: `${iconSize}px`,
          height: `${iconSize}px`,
          marginBottom: '20px',
          overflow: 'hidden',
        }}
      >
        <img
          src={icon}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: hovered ? 'scale(1.12)' : 'scale(1)',
            transition: `transform var(--duration-hover) var(--ease-standard)`,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 'var(--text-base)',
          fontWeight: 500,
          letterSpacing: 0,
          lineHeight: 1.2,
          color: 'var(--color-text-title)',
          marginBottom: 'var(--space-2)',
          transition: 'var(--transition-theme)',
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 'var(--text-sm)',
          lineHeight: 1.6,
          fontWeight: 400,
          color: 'var(--color-text-secondary)',
          transition: 'var(--transition-theme)',
        }}
      >
        {desc}
      </div>
    </Card>
  )
}

function ValueCard({
  title,
  desc,
  hovered,
  onEnter,
  onLeave,
}: {
  title: string
  desc: string
  hovered: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <Card
      style={{
        border: `0.6px solid ${hovered ? 'var(--color-border-hair-hover)' : 'var(--color-border-hair)'}`,
        padding: '20px',
        cursor: 'default',
        transition: `var(--transition-theme), border-color var(--duration-fast) var(--ease-standard)`,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        style={{
          fontSize: 'var(--text-base)',
          fontWeight: 500,
          lineHeight: 1.2,
          color: 'var(--color-text-title)',
          marginBottom: 'var(--space-2)',
          transition: 'var(--transition-theme)',
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 'var(--text-sm)',
          lineHeight: 1.6,
          fontWeight: 400,
          color: 'var(--color-text-secondary)',
          transition: 'var(--transition-theme)',
        }}
      >
        {desc}
      </div>
    </Card>
  )
}

export default function About() {
  const [toolkitHover, setToolkitHover] = useState<number | null>(null)
  const [principlesHover, setPrinciplesHover] = useState<number | null>(null)
  const [valuesHover, setValuesHover] = useState<number | null>(null)

  /* Treat the About bio like the intro description on Home/Lab: 14px, same
     secondary color and comfortable line-height. */
  const bio: React.CSSProperties = {
    fontSize: 'var(--text-base)',
    lineHeight: 1.6,
    fontWeight: 400,
    color: 'var(--color-text-secondary)',
    margin: 'var(--space-2) 0 var(--space-4)',
    transition: 'var(--transition-theme)',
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
      <TopBar showThemeToggle={false} />
      <div className="layout-content layout-content--centered page-outer-pad" style={{ padding: '0 var(--space-10) var(--space-20)', background: 'var(--color-surface-page)', transition: 'var(--transition-theme)' }}>

            {/* ── Page header — h1 + description, matches the Home/Lab treatment.
                Description uses the same 14px secondary style with var(--space-3)
                top margin per the annotated About frame. ── */}
            <h1
              style={{
                fontSize: 'var(--text-md)',
                lineHeight: 1.2,
                fontWeight: 600,
                margin: 0,
                color: 'var(--color-text-title)',
                transition: 'var(--transition-theme)',
              }}
            >
              About
            </h1>
            <p
              style={{
                fontSize: 'var(--text-base)',
                lineHeight: 1.6,
                fontWeight: 400,
                color: 'var(--color-text-meta)',
                margin: 'var(--space-3) 0 0',
                transition: 'var(--transition-theme)',
              }}
            >
              Hey there! My name is Sai. I'm a Product Designer based in San Francisco Bay Area.
            </p>

            {/* Connect line — inline underlined hyperlinks reading as one sentence
                that continues from the description above. No pill/hover chrome,
                no icons, no copy button. */}
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-base)',
                lineHeight: 1.5,
                color: 'var(--color-text-meta)',
                margin: 'var(--space-1) 0 0',
                transition: 'var(--transition-theme)',
              }}
            >
              Get in touch via{' '}
              <a
                href="https://www.linkedin.com/in/sai-vidyasri-giridharan-a98270146/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                LinkedIn
              </a>
              {' '}or{' '}
              <a
                href="mailto:vidya1997@gmail.com"
                className="text-link"
              >
                email
              </a>
              .
            </p>

            {/* ── Two-column intro: identity card left, bio right.
                64px top gap from the header block per annotation. ── */}
            <div
              className="about-intro-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '300px minmax(0, 1fr)',
                columnGap: 'var(--space-5)',
                rowGap: 'var(--space-10)',
                alignItems: 'start',
                marginTop: 'var(--space-16)',
                marginBottom: 'var(--space-16)',
              }}
            >
              {/* Left column — identity card. Sticky-then-releases: pins at
                  top: var(--space-20) while the grid parent is in view. */}
              <MediaCard
                className="about-identity-card"
                style={{
                  position: 'sticky',
                  top: 'var(--space-20)',
                }}
                innerStyle={{ aspectRatio: '1 / 1', position: 'relative' }}
                contentAfter={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 'var(--space-2)', padding: '0 var(--space-1)' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 300,
                        lineHeight: 1.5,
                        color: 'var(--color-text-meta)',
                        transition: 'var(--transition-theme)',
                      }}
                    >
                      Sai Vidyasri Giridharan
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 300,
                        lineHeight: 1.5,
                        color: 'var(--color-text-meta)',
                        transition: 'var(--transition-theme)',
                      }}
                    >
                      she/her
                    </span>
                  </div>
                }
              >
                <HoloAvatar />
              </MediaCard>

              {/* Right column — bio. */}
              <section>
                <p style={bio}>
                  I design end-to-end digital product solutions to be intuitive. Along the way,
                  I like having a good time with the people I build them with.
                  I studied biotechnology &amp; bioinformatics. Before design, I was an analyst in
                  pharmaceutical R&amp;D, where I helped build{' '}
                  <HoverVideoLink href="https://seewise.us/index.html" src="/lab/seewise.mp4">
                    seewise
                  </HoverVideoLink>{' '}
                  &mdash; a tool to manage and visualise clinical trial data. That was my window into
                  UX &amp; design.
                </p>
                <p style={{ ...bio, margin: 0 }}>
                  Outside of work, I enjoy exploring new recipes, watching cooking videos, doodling
                  comics from my childhood, reading, and occasionally painting. I&rsquo;m learning to
                  grow into adulthood while keeping my inner child alive.
                </p>
              </section>
            </div>

            {/* ── Toolkit ── */}
            <section style={{ marginBottom: '60px' }}>
              <SectionHeader label="My Toolkit" />
              <div
                className="about-card-grid-2"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                }}
              >
                {toolkit.map((item, i) => (
                  <IconCard
                    key={item.title}
                    icon={item.icon}
                    title={item.title}
                    desc={item.desc}
                    hovered={toolkitHover === i}
                    onEnter={() => setToolkitHover(i)}
                    onLeave={() => setToolkitHover(null)}

                  />
                ))}
              </div>
            </section>

            {/* ── Ethics & Principles ── */}
            <section style={{ marginBottom: '60px' }}>
              <SectionHeader label="Ethics & Principles" />
              <div
                className="about-card-grid-3"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '20px',
                }}
              >
                {principles.map((item, i) => (
                  <IconCard
                    key={item.title}
                    icon={item.icon}
                    title={item.title}
                    desc={item.desc}
                    hovered={principlesHover === i}
                    onEnter={() => setPrinciplesHover(i)}
                    onLeave={() => setPrinciplesHover(null)}
                    iconSize={64}
                  />
                ))}
              </div>
            </section>

            {/* ── Current Values ── */}
            <section style={{ marginBottom: '24px' }}>
              <SectionHeader label="Current Values" />
              <div
                className="about-card-grid-3"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '20px',
                }}
              >
                {values.map((item, i) => (
                  <ValueCard
                    key={item.title}
                    title={item.title}
                    desc={item.desc}
                    hovered={valuesHover === i}
                    onEnter={() => setValuesHover(i)}
                    onLeave={() => setValuesHover(null)}

                  />
                ))}
              </div>
            </section>

      </div>
      </div>
      <Footer />
    </>
  )
}
