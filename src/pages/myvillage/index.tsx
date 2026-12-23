import { useRef, useState } from 'react'

import {
  CaseStudyShell,
  sectionStyle,
  h2Style,
  pStyle,
  eyebrowStyle,
  Block,
  SectionDivider,
} from '../../components/case-study'
import Reveal from '../../components/motion/Reveal'

const outlineItems = [
  { id: 'problem',            label: 'Problem' },
  { id: 'solution',           label: 'Solution' },
  { id: 'research',           label: 'Research & Findings' },
  { id: 'design-decisions',   label: 'Concepts' },
  { id: 'engineering-design', label: 'Engineering × Design' },
  { id: 'reflection',         label: 'Reflection' },
  { id: 'now',                label: 'Now' },
]

/* ── Inline helpers ──────────────────────────────────── */

function MediaPlaceholder({ label, aspectRatio = '16 / 9' }: { label: string; aspectRatio?: string }) {
  return (
    <div
      style={{
        background: 'var(--color-surface-card)',
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='10' ry='10' stroke='%23BEC1C3' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
        borderRadius: 'var(--radius-card)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        aspectRatio,
        color: 'var(--color-text-secondary)',
        fontSize: 'var(--text-sm)',
        fontStyle: 'italic',
        textAlign: 'center',
        padding: 'var(--space-5)',
        transition: 'var(--transition-theme)',
      }}
    >
      {label}
    </div>
  )
}

/* ── Video player ────────────────────────────────────── */

function VideoPlayer({ src, alt, hasAudio = false }: { src: string; alt: string; hasAudio?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [volume, setVolume] = useState(0.5)

  function toggle() {
    if (!ref.current) return
    if (ref.current.paused) {
      ref.current.play()
      setPlaying(true)
    } else {
      ref.current.pause()
      setPlaying(false)
    }
  }

  function restart() {
    if (!ref.current) return
    ref.current.currentTime = 0
    ref.current.play()
    setPlaying(true)
  }

  function toggleMute() {
    if (!ref.current) return
    const next = !muted
    ref.current.muted = next
    setMuted(next)
  }

  function handleVolume(e: React.ChangeEvent<HTMLInputElement>) {
    if (!ref.current) return
    const v = parseFloat(e.target.value)
    ref.current.volume = v
    setVolume(v)
    if (v > 0 && muted) {
      ref.current.muted = false
      setMuted(false)
    }
  }

  const btnStyle: React.CSSProperties = {
    width: 28,
    height: 28,
    borderRadius: 'var(--radius-full)',
    border: 'none',
    background: 'rgba(0,0,0,0.5)',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 0,
  }

  return (
    <div style={{ position: 'relative' }}>
      <video
        ref={ref}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={alt}
        style={{ width: '100%', display: 'block', borderRadius: '4px' }}
      />
      <div style={{ position: 'absolute', top: 'var(--space-3)', right: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button onClick={restart} aria-label="Restart video" style={btnStyle}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
            <path d="M1.5 1.5v3.5h3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M2.1 7.5a4.5 4.5 0 1 0 .9-3.5L1.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>
        <button onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'} style={btnStyle}>
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
              <rect x="2" y="1" width="3" height="10" rx="0.5" fill="currentColor" />
              <rect x="7" y="1" width="3" height="10" rx="0.5" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
              <path d="M3 1.5l7 4.5-7 4.5V1.5z" fill="currentColor" />
            </svg>
          )}
        </button>
        {hasAudio && (
          <>
            <button onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} style={btnStyle}>
              {muted ? (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path d="M1 4.5h2l3-3v9l-3-3H1v-3z" fill="currentColor" />
                  <path d="M9 4l-3 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M6 4l3 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                  <path d="M1 4.5h2l3-3v9l-3-3H1v-3z" fill="currentColor" />
                  <path d="M8.5 3.5a3.5 3.5 0 0 1 0 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                </svg>
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={muted ? 0 : volume}
              onChange={handleVolume}
              aria-label="Volume"
              style={{ width: 48, height: 4, cursor: 'pointer', accentColor: '#fff' }}
            />
          </>
        )}
      </div>
    </div>
  )
}

/* ── Finding card styles ─────────────────────────────── */

const findingOchre = '#C07800'

const h3Style: React.CSSProperties = {
  fontSize: 'var(--text-base)',
  lineHeight: 1.4,
  fontWeight: 500,
  color: 'var(--color-text-title)',
  margin: '0 0 var(--space-2)',
  transition: 'var(--transition-theme)',
}

const findingHeadingStyle: React.CSSProperties = {
  fontSize: 'var(--text-md)',
  lineHeight: 1.4,
  fontWeight: 400,
  letterSpacing: '-0.02em',
  color: 'var(--color-text-title)',
  margin: '0 0 18px',
  maxWidth: 'var(--content-width-prose)',
  transition: 'var(--transition-theme)',
}

const evidenceCardStyle: React.CSSProperties = {
  background: '#fff',
  borderRadius: '4px',
  padding: 'var(--space-3)',
  transition: 'var(--transition-theme)',
}

const evidenceInnerCardStyle: React.CSSProperties = {
  background: '#F7F7F7',
  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='4' ry='4' stroke='%23BEC1C3' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
  borderRadius: '4px',
  padding: 'var(--space-4)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
}

const evidenceLabelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: 'var(--space-4)',
  fontSize: 'var(--text-xs)',
  fontStyle: 'italic',
  color: 'var(--color-text-faint)',
  transition: 'var(--transition-theme)',
}

const quoteBlockStyle: React.CSSProperties = {
  paddingLeft: 'var(--space-4)',
}

const quoteTextStyle: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  lineHeight: 1.5,
  fontStyle: 'italic',
  color: 'var(--color-text-meta)',
  margin: '0 0 var(--space-2)',
}

const quoteAttributionStyle: React.CSSProperties = {
  display: 'block',
  marginTop: 'var(--space-3)',
  fontSize: 'var(--text-xs)',
  fontWeight: 500,
  color: findingOchre,
}

const evidenceCaptionStyle: React.CSSProperties = {
  fontSize: 'var(--text-xs)',
  color: 'var(--color-text-faint)',
  margin: 'var(--space-3) 0 0',
  transition: 'var(--transition-theme)',
}

/* ── Problem scroll section ──────────────────────────── */

function ProblemScrollSection() {
  return (
    <section id="problem" style={sectionStyle}>
      <span className="case-study-eyebrow" style={eyebrowStyle}>Context</span>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 'var(--space-10)',
          alignItems: 'start',
          marginTop: 'var(--space-6)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)' }}>
          <div>
            <h2 style={{ ...findingHeadingStyle, margin: '0 0 var(--space-3)' }}>Children outgrow clothing every six months on average.</h2>
            <p style={{ ...pStyle, margin: 0 }}>A child cycles through roughly ten sizes between birth and age five.</p>
          </div>
          <div>
            <h2 style={{ ...findingHeadingStyle, margin: '0 0 var(--space-3)' }}>Every time they outgrow, it leaves behind a pile.</h2>
            <p style={{ ...pStyle, margin: 0 }}>A pile of clothes, shoes, toys and gear &mdash; much of it reusable and functional.</p>
          </div>
          <div>
            <h2 style={{ ...findingHeadingStyle, margin: '0 0 var(--space-3)' }}>Every time they outgrow, it creates an expense on top of rent, groceries and utilities.</h2>
            <p style={{ ...pStyle, margin: 0 }}>41% of US households earn above poverty but can&rsquo;t afford housing, food, childcare, transportation, and healthcare. That&rsquo;s 54.5 million households (United For ALICE, 2024).</p>
          </div>
        </div>
        <div style={{ position: 'sticky', top: 'var(--space-16)', alignSelf: 'start' }}>
          <video
            src="/images/myvillage/context-combined.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              borderRadius: 'var(--radius-card)',
              display: 'block',
            }}
          />
        </div>
      </div>
    </section>
  )
}

/* ── Page ─────────────────────────────────────────────── */

export default function MyVillage() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="MyVillage"
      tags={['0 → 1', 'Non-profit Hackathon', 'Shipped · 2026']}
      description="A free, open-source neighborhood app for giving away and finding outgrown children's items."
      topMedia={
        <img
          src="/images/myvillage/head-thumbnail.png"
          alt="MyVillage — giver and receiver flow overview"
          style={{ width: '100%', borderRadius: 'var(--radius-card)', display: 'block' }}
        />
      }
      meta={[
        { label: 'Role', value: 'Product Strategy & Design' },
        {
          label: 'Team',
          value: (
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <a href="https://www.linkedin.com/in/heunaiseri/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Heuna Iseri</a>
              <a href="https://www.linkedin.com/in/sopeketiku/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Sope Ketiku</a>
            </span>
          ),
        },
        { label: 'Timeline', value: '40 hours' },
        {
          label: 'Product links',
          value: (
            <>
              <a href="https://fall-2026-shipathon-team-1.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Vercel
              </a>
              {' · '}
              <a href="https://github.com/techfleetworks/fall-2026-shipathon-team-1" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                GitHub
              </a>
            </>
          ),
        },
      ]}
      belowMeta={
        <>
          <span className="case-study-eyebrow" style={{ ...eyebrowStyle, marginBottom: 'var(--space-4)' }}>Project Highlights</span>
          <div style={evidenceCardStyle}>
            <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-6)' }}>
              <h3 style={h3Style}>
                This project won Shipathon 2026.
              </h3>
              <p style={{ ...pStyle, margin: 0 }}>
                The judges and more than 40 community voters chose MyVillage out of five competing teams. It&rsquo;s becoming an open-source project maintained by Tech Fleet members.
              </p>
            </div>
          </div>
        </>
      }
    >

      {/* ════════════════════════════════════════ */}
      {/* CONTEXT                                  */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <ProblemScrollSection />
      </Reveal>

      <section style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Problem</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-10)', marginTop: 'var(--space-6)' }}>
          <div>
            <h2 style={{ ...findingHeadingStyle, margin: '0 0 var(--space-3)' }}>Giving away children&rsquo;s items one by one is so much work, the pile just sits.</h2>
            <p style={{ ...pStyle, margin: 0 }}>Every item needs its own listing: a photo, a description, a price, a conversation with a stranger, and a pickup time. Parents don&rsquo;t have one item. They have a pile.</p>
          </div>
          <div>
            <h2 style={{ ...findingHeadingStyle, margin: '0 0 var(--space-3)' }}>Finding free children&rsquo;s items takes a lot of effort with no guarantee.</h2>
            <p style={{ ...pStyle, margin: 0 }}>Parents end up monitoring multiple groups, messaging givers one by one, and waiting without knowing if their request will go anywhere.</p>
          </div>
        </div>
      </section>

      {/* Hypothesis callout */}
      <div
        style={{
          position: 'relative',
          borderRadius: 'var(--radius-card)',
          overflow: 'hidden',
          padding: 'var(--space-6) var(--space-16)',
          margin: 'var(--space-16) 0',
          minHeight: '280px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          gap: 'var(--space-3)',
          backgroundImage: 'url(/images/myvillage/hypothesis-bg.png)',
          backgroundSize: 'cover',
        }}
      >
        <iframe
          src="https://backgrounds.supply/gradient-lab/embed#s=eyJtIjoic21va2UiLCJjIjpbIiNmZmJmM2EiLCIjZmZjOTQyIiwiI2ZmY2U0NSIsIiNmZmQzNDciLCIjMDAwMDAwIiwiIzAwMDAwMCIsIiMwMDAwMDAiLCIjMDAwMDAwIl0sIm8iOltbLTAuMjM4LDAuMTAyXSxbMC4zNDcsMC4wMV0sWzAuMzA0LC0wLjI4N10sWzAuMjA1LC0wLjI3NF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF1dLCJuIjo0LCJiIjoxLjA1LCJrIjoxLjAyLCJzIjoxLjA1LCJnIjowLjAyNCwicCI6eyJ1X2RlbnNpdHkiOjIuNjUsInVfb2N0YXZlcyI6NSwidV9jb250cmFzdDIiOjEuNCwidV9zcGVlZCI6MC4xMiwidV9zd2lybCI6MC41OH0sInYiOjIsInBsIjp7InMiOiJva2xhYiIsInQiOlswLDAuNDU5LDAuNzU0LDFdfX0"
          title="Hypothesis gradient"
          loading="lazy"
          allow="fullscreen"
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            border: 0,
            pointerEvents: 'none',
          }}
        />
        <span
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            borderRadius: 'var(--radius-full)',
            padding: 0,
            fontSize: 'var(--text-xs)',
            fontWeight: 500,
            color: '#9A6200',
            width: 'fit-content',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <circle cx="7" cy="7" r="6" stroke="#9A6200" strokeWidth="1.2" />
            <text x="7" y="10" textAnchor="middle" fontSize="9" fontWeight="500" fill="#9A6200">?</text>
          </svg>
          Opportunity
        </span>
        <p
          style={{
            position: 'relative',
            fontSize: 'var(--text-lg)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#111316',
            margin: 0,
            maxWidth: '600px',
          }}
        >
          The items in one family&rsquo;s closet are exactly what another family needs. And currently, there&rsquo;s no low-effort way to connect them.
        </p>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* SOLUTION                                */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="solution" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Solution</span>

        <h2 style={{ ...h2Style, marginBottom: 'var(--space-5)' }}>
          Introducing MyVillage: A free, open-source neighborhood app for giving away and finding outgrown children&rsquo;s items.
        </h2>

        {/* Feature rows */}
        {[
          {
            headline: 'Give away a bundle in one action',
            description: 'One photo creates multiple listings, so a pile of outgrown items gets posted in minutes, not hours.',
            placeholder: 'Giver flow recording',
            video: '/images/myvillage/solution-1.mp4',
          },
          {
            headline: 'Find what you need, know where it stands',
            description: "Search by item, size, or age. See if it's available, claimed, or gone — no guessing, no ghosting.",
            placeholder: 'Receiver flow recording',
          },
          {
            headline: 'Claim and collect in one place',
            description: 'Matching, confirmation, and pickup coordination happen in one flow, so both sides get closure.',
            placeholder: 'Claim & collect flow recording',
          },
        ].map((row, i) => (
          <div
            key={row.headline}
            className="solution-feature-row cs-grid-2"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-10)',
              alignItems: 'center',
              marginBottom: i < 2 ? 'var(--space-16)' : 0,
            }}
          >
            {/* Phone mockup / video */}
            {row.video ? (
              <video
                src={row.video}
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '80%',
                  borderRadius: 'var(--radius-card)',
                  display: 'block',
                  margin: '0 auto',
                }}
              />
            ) : (
              <div
                style={{
                  aspectRatio: '9 / 16',
                  background: 'var(--color-surface-card)',
                  borderRadius: 'var(--radius-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-secondary)',
                  fontSize: 'var(--text-sm)',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  padding: 'var(--space-5)',
                  transition: 'var(--transition-theme)',
                }}
              >
                {row.placeholder}
              </div>
            )}

            {/* Text block */}
            <div>
              <h3
                style={{
                  fontSize: 'var(--text-lg)',
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: 'var(--color-text-title)',
                  margin: '0 0 var(--space-2)',
                  transition: 'var(--transition-theme)',
                }}
              >
                {row.headline}
              </h3>
              <p
                style={{
                  ...pStyle,
                  color: 'var(--color-text-secondary)',
                  margin: 0,
                }}
              >
                {row.description}
              </p>
            </div>
          </div>
        ))}
      </section>
      </Reveal>

      {/* ════════════════════════════════════════ */}
      {/* DEEP DIVE — RESEARCH & FINDINGS          */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="research" style={sectionStyle}>
        <SectionDivider label="Deep Dive" />

        {/* ── The Brief ── */}
        <div id="brief" style={{ marginBottom: 'var(--space-16)' }}>
          <Block
            eyebrow="The Brief"
            header="Research, design, build and ship a mission-driven product."
          >
            <p style={pStyle}>
              <a href="https://techfleetworks.notion.site" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>TechFleet's Fall 2026 Shipathon</a> asked teams to identify and solve a real problem for underserved audiences. The rubric scored:
            </p>
            <div className="cs-flex-row" style={{ ...evidenceCardStyle, display: 'flex', gap: 'var(--space-3)' }}>
              {[
                { title: 'Impactful', desc: 'Solve meaningful problems for underserved and underrepresented audiences.' },
                { title: 'Rooted in lived experience', desc: 'Address root causes of real problems, not theory.' },
                { title: 'Sustainable', desc: 'Driven by more than just money.' },
              ].map(c => (
                <div
                  key={c.title}
                  style={{
                    ...evidenceInnerCardStyle,
                    flex: '1 0 0',
                    justifyContent: 'flex-start',
                  }}
                >
                  <p style={{ ...pStyle, fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 4px', maxWidth: 'none' }}>{c.title}</p>
                  <p style={{ ...pStyle, fontSize: 'var(--text-xs)', margin: 0, maxWidth: 'none' }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </Block>
        </div>

        {/* ── Starting point ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <Block
            eyebrow="Starting point"
            header="We hypothesized that giving-away effort leads to reusable children's items being discarded."
          >
            <p style={{ ...pStyle, margin: 0 }}>
              But we didn&rsquo;t yet understand what the barriers actually were.
            </p>
          </Block>
        </div>

        {/* ── Research ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <Block
            eyebrow="Research"
            header="While our research neither confirmed nor disproved the hypothesis, it revealed where the friction actually sits."
          >
            <MediaPlaceholder label="Research at a glance" />
          </Block>
        </div>

        {/* ── Findings intro ── */}
        <p style={{ ...pStyle, marginBottom: 'var(--space-16)' }}>
          Three findings shaped our product decisions.
        </p>

        {/* ── Finding 1 — Giver-side ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={findingHeadingStyle}>
            #1 — Listing items individually is so tedious that givers either leave platforms or post a single bag photo.
          </h2>

          {/* Evidence card */}
          <div style={evidenceCardStyle}>
            <span style={evidenceLabelStyle}>Evidence</span>
            <div className="cs-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              {/* Quote inner card */}
              <div style={evidenceInnerCardStyle}>
                <div style={quoteBlockStyle}>
                  <p style={{ ...quoteTextStyle, margin: 0 }}>
                    &ldquo;the biggest reason why I kind of stopped doing that&hellip; I just give it to them in bulk.&rdquo; (referring to photographing, describing, posting on Marketplace)
                  </p>
                  <span style={quoteAttributionStyle}>P002 &middot; Parent of two, regularly clears out outgrown clothes. Active in a local church community.</span>
                </div>
                <p style={evidenceCaptionStyle}>Recorded Participant interviews</p>
              </div>
              {/* Screenshots inner card */}
              <div style={evidenceInnerCardStyle}>
                <img
                  src="/images/myvillage/bundle-posting.png"
                  alt="Buy Nothing and OfferUp bundle listings showing single photos with vague descriptions"
                  style={{ width: '100%', borderRadius: '4px' }}
                />
                <p style={evidenceCaptionStyle}>Observed on Buy Nothing / OfferUp screenshots</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Finding 2 — Receiver-side ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={findingHeadingStyle}>
            #2 — Receivers have no way to know whether a listed item is still available.
          </h2>

          {/* Evidence card */}
          <div style={evidenceCardStyle}>
            <span style={evidenceLabelStyle}>Evidence</span>
            <div className="cs-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              {/* Quote inner card */}
              <div style={evidenceInnerCardStyle}>
                <div style={quoteBlockStyle}>
                  <p style={{ ...quoteTextStyle, margin: 0 }}>
                    &ldquo;Did I get the item? Do I need to keep looking?&rdquo; (waiting after expressing interest)
                  </p>
                  <span style={quoteAttributionStyle}>P004 &middot; Working parent, searches free community groups for children&rsquo;s items.</span>
                </div>
                <p style={evidenceCaptionStyle}>Recorded Participant interviews</p>
              </div>
              {/* Screenshots inner card */}
              <div style={evidenceInnerCardStyle}>
                <img
                  src="/images/myvillage/still-available.png"
                  alt="Buy Nothing screenshots showing unanswered interest expressions and delayed responses"
                  style={{ width: '100%', borderRadius: '4px' }}
                />
                <p style={evidenceCaptionStyle}>Observed on Buy Nothing / OfferUp screenshots</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Finding 3 — Competitive landscape ── */}
        <div>
          <h2 style={findingHeadingStyle}>
            #3 — Across 11 competitors, every platform handles listing. None handle matching by child age, claim status, or post-listing coordination.
          </h2>

          {/* Evidence card — full width, single inner card */}
          <div style={evidenceCardStyle}>
            <span style={evidenceLabelStyle}>Evidence</span>
            <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-3)' }}>
              <img
                src="/images/myvillage/competitive-landscape.png"
                alt="Competitive analysis grid showing gaps across 11 platforms in child-specific matching, receiver agency, and bulk giving"
                style={{ width: '100%', borderRadius: '4px' }}
              />
              <p style={evidenceCaptionStyle}>
                Strategic Synthesis Gaps from{' '}
                <a
                  href="https://www.figma.com/design/RFgYvBGozrmEGnjns4kXiY/Portfolio---Fid--CR--Mis?node-id=2140-4376"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  Competitor Analysis
                </a>
                {' '}&mdash; No child specific matching, Receivers have no agency, Bulk giving doesn&rsquo;t exist.
              </p>
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      {/* ════════════════════════════════════════ */}
      {/* DESIGN DECISIONS                        */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="design-decisions" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Concepts</span>

        {/* ── Decision 1: Bulk Give Away ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={h2Style}>Concept 1: Bulk Give Away</h2>
          <p style={pStyle}>
            Giver-side supply was the riskiest assumption because if they don&rsquo;t post, nothing else works. So reducing posting effort was critical.
          </p>

          <div style={evidenceCardStyle}>
            <span style={{ ...evidenceLabelStyle, color: findingOchre }}>
              From bundle to listings: AI scans the photo, identifies distinct categories, and creates a listing for each.
            </span>
            <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-2)' }}>
              <VideoPlayer
                src="/images/myvillage/Bundle-to-listings.mp4"
                alt="Bundle to listings flow — AI scans a bundle photo and creates individual listings by category and size"
              />
            </div>
            <span style={{ ...evidenceLabelStyle, marginTop: 'var(--space-4)', marginBottom: 'var(--space-3)' }}>
              Alternatives explored but not built
            </span>
            <div className="cs-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
              <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-3)' }}>
                <MediaPlaceholder label="Voice listing" aspectRatio="4 / 3" />
                <p style={{ ...evidenceCaptionStyle, margin: 'var(--space-2) 0 0' }}>
                  Voice-first listing &mdash; narrate what&rsquo;s in the bundle instead of typing descriptions for each item.
                </p>
              </div>
              <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-3)' }}>
                <MediaPlaceholder label="Size by child profile" aspectRatio="4 / 3" />
                <p style={{ ...evidenceCaptionStyle, margin: 'var(--space-2) 0 0' }}>
                  Link items to a child&rsquo;s profile &mdash; skip entering sizes every time by associating listings with a kid&rsquo;s name and age.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Decision 2: Claim Status and Closure ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={h2Style}>Concept 2: Claim Status and Closure</h2>

          <div style={evidenceCardStyle}>
            <span style={{ ...evidenceLabelStyle, color: findingOchre }}>
              Receivers see whether an item is available, claimed, or gone.
            </span>
            <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-2)' }}>
              <VideoPlayer
                src="/images/myvillage/closure-receiver.mp4"
                alt="Claim status and closure flow — receivers see item availability and claim status"
              />
            </div>
          </div>
        </div>

        {/* ── Decision 3: Lifecycle Matching ── */}
        <div style={{ marginBottom: 'var(--space-16)' }}>
          <h2 style={h2Style}>Concept 3: Lifecycle Matching (deferred)</h2>

          <div style={evidenceCardStyle}>
            <span style={{ ...evidenceLabelStyle, color: findingOchre }}>
              Match items to children by age and size (We scoped the MVP to prove givers will post first; matching is the next layer if they do.)
            </span>
            <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-2)' }}>
              <VideoPlayer
                src="/images/myvillage/Matching-lifestyles.mp4"
                alt="Lifecycle matching flow — matching items to children by age and size"
              />
            </div>
          </div>
        </div>

        {/* ── Decisions ── */}
        <Block
          eyebrow="Decisions"
          header="Key Product Design Decisions."
        >
          {[
            {
              title: 'Decision 1: No messaging until a request is accepted.',
              desc: "Receivers express interest through a request. Messaging opens only after the giver accepts their request. To avoid the noise that's usually created on marketplace inboxes.",
              placeholder: 'Request → accept → chat flow',
            },
            {
              title: "Decision 2: Accepting one person's request closes the other interested persons' request.",
              desc: 'When a giver accepts one request, every other requester is automatically notified the item is reserved for someone else.',
              placeholder: 'Accept one → close others flow',
            },
            {
              title: "Decision 3: Search over browse — find by need, not by feed.",
              desc: "Receivers find items by what their child needs — age, size, category — not by scrolling a general feed.",
              video: '/images/myvillage/search-flow.mp4',
            },
          ].map((d, i) => (
            <div
              key={d.title}
              className="cs-grid-2"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-6)',
                alignItems: 'end',
                marginBottom: i < 2 ? 'var(--space-16)' : 0,
              }}
            >
              <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-3)', aspectRatio: '4 / 3' }}>
                {'video' in d && d.video
                  ? <VideoPlayer src={d.video} alt={d.title} />
                  : <MediaPlaceholder label={(d as { placeholder: string }).placeholder} aspectRatio="auto" />}
              </div>
              <div>
                <h3 style={h3Style}>
                  {d.title}
                </h3>
                <p style={{ ...pStyle, color: 'var(--color-text-secondary)', margin: 0 }}>
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </Block>
      </section>
      </Reveal>

      {/* ════════════════════════════════════════ */}
      {/* ENGINEERING × DESIGN                    */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="engineering-design" style={sectionStyle}>
        <Block
          eyebrow="Engineering × Design"
          header="Build shared language for co-development."
        >
          <div className="cs-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            {[
              { title: 'Wireframes', desc: 'Ground truth for every screen built.', video: '/images/myvillage/wireframes.mp4' },
              { title: 'Design System', desc: 'Tokens, components, spacing, colors and typography.', video: '/images/myvillage/design-system.mp4' },
            ].map(card => (
              <div
                key={card.title}
                style={{
                  position: 'relative',
                  borderRadius: 0,
                  overflow: 'hidden',
                  padding: 'var(--space-3)',
                  minHeight: '180px',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundImage: 'url(/images/myvillage/hypothesis-bg.png)',
                  backgroundSize: 'cover',
                }}
              >
                <iframe
                  src="https://backgrounds.supply/gradient-lab/embed#s=eyJtIjoic21va2UiLCJjIjpbIiNmZmJmM2EiLCIjZmZjOTQyIiwiI2ZmY2U0NSIsIiNmZmQzNDciLCIjMDAwMDAwIiwiIzAwMDAwMCIsIiMwMDAwMDAiLCIjMDAwMDAwIl0sIm8iOltbLTAuMjM4LDAuMTAyXSxbMC4zNDcsMC4wMV0sWzAuMzA0LC0wLjI4N10sWzAuMjA1LC0wLjI3NF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF1dLCJuIjo0LCJiIjoxLjA1LCJrIjoxLjAyLCJzIjoxLjA1LCJnIjowLjAyNCwicCI6eyJ1X2RlbnNpdHkiOjIuNjUsInVfb2N0YXZlcyI6NSwidV9jb250cmFzdDIiOjEuNCwidV9zcGVlZCI6MC4xMiwidV9zd2lybCI6MC41OH0sInYiOjIsInBsIjp7InMiOiJva2xhYiIsInQiOlswLDAuNDU5LDAuNzU0LDFdfX0"
                  title="Card gradient"
                  loading="lazy"
                  allow="fullscreen"
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    flex: 1,
                    background: '#fff',
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='4' ry='4' stroke='%23D4C9B8' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
                    borderRadius: 'var(--radius-sm)',
                    padding: 'var(--space-3)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)',
                  }}
                >
                  <VideoPlayer src={card.video} alt={card.title} />
                  <div>
                    <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 4px' }}>
                      {card.title}
                    </p>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-meta)', margin: 0, lineHeight: 1.4 }}>
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full-width card */}
          <div
            style={{
              position: 'relative',
              borderRadius: 0,
              overflow: 'hidden',
              padding: 'var(--space-3)',
              minHeight: '180px',
              display: 'flex',
              flexDirection: 'column',
              marginTop: 'var(--space-4)',
              backgroundImage: 'url(/images/myvillage/hypothesis-bg.png)',
              backgroundSize: 'cover',
            }}
          >
            <iframe
              src="https://backgrounds.supply/gradient-lab/embed#s=eyJtIjoic21va2UiLCJjIjpbIiNmZmJmM2EiLCIjZmZjOTQyIiwiI2ZmY2U0NSIsIiNmZmQzNDciLCIjMDAwMDAwIiwiIzAwMDAwMCIsIiMwMDAwMDAiLCIjMDAwMDAwIl0sIm8iOltbLTAuMjM4LDAuMTAyXSxbMC4zNDcsMC4wMV0sWzAuMzA0LC0wLjI4N10sWzAuMjA1LC0wLjI3NF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF1dLCJuIjo0LCJiIjoxLjA1LCJrIjoxLjAyLCJzIjoxLjA1LCJnIjowLjAyNCwicCI6eyJ1X2RlbnNpdHkiOjIuNjUsInVfb2N0YXZlcyI6NSwidV9jb250cmFzdDIiOjEuNCwidV9zcGVlZCI6MC4xMiwidV9zd2lybCI6MC41OH0sInYiOjIsInBsIjp7InMiOiJva2xhYiIsInQiOlswLDAuNDU5LDAuNzU0LDFdfX0"
              title="Card gradient"
              loading="lazy"
              allow="fullscreen"
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 0,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'relative',
                flex: 1,
                background: '#fff',
                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='4' ry='4' stroke='%23D4C9B8' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
                borderRadius: 'var(--radius-sm)',
                padding: 'var(--space-4)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-title)', margin: 0 }}>
                Iterating in real code
              </p>
            </div>
          </div>
        </Block>
      </section>
      </Reveal>

      {/* ════════════════════════════════════════ */}
      {/* REFLECTION                              */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="reflection" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Reflection</span>
        <div className="cs-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
          <div>
            <h3 style={h3Style}>
              Scoping to the riskiest assumption first
            </h3>
            <p style={{ ...pStyle, margin: 0 }}>
              Start with the side of the market that has to move before anything else works, and ship that first.
            </p>
          </div>
          <div>
            <h3 style={h3Style}>
              Designing and iterating in real code
            </h3>
            <p style={{ ...pStyle, margin: 0 }}>
              Use production code as the design environment to test interactions and edge cases.
            </p>
          </div>
        </div>
      </section>
      </Reveal>

      {/* ════════════════════════════════════════ */}
      {/* NOW                                      */}
      {/* ════════════════════════════════════════ */}
      <Reveal>
      <section id="now" style={sectionStyle}>
        <Block
          eyebrow="Now"
          header="Where it stands now."
        >
          <div className="cs-grid-3" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--space-4)' }}>
            {[
              { title: 'Testing early concept', desc: '' },
              { title: 'Scaling this as open-source project with Tech Fleet', desc: '' },
              { title: 'Sustainability model — exploring the governance, maintenance and many other unknowns.', desc: '' },
            ].map(card => (
              <div
                key={card.title}
                style={{
                  position: 'relative',
                  borderRadius: 0,
                  overflow: 'hidden',
                  padding: 'var(--space-3)',
                  minHeight: '180px',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundImage: 'url(/images/myvillage/hypothesis-bg.png)',
                  backgroundSize: 'cover',
                }}
              >
                <iframe
                  src="https://backgrounds.supply/gradient-lab/embed#s=eyJtIjoic21va2UiLCJjIjpbIiM0N2FlNWMiLCIjOGNlYzZhIiwiI2JhZmY0NSIsIiNmZmZmZmYiLCIjMDAwMDAwIiwiIzAwMDAwMCIsIiMwMDAwMDAiLCIjMDAwMDAwIl0sIm8iOltbLTAuMjM4LDAuMTAyXSxbMC4zNDcsMC4wMV0sWzAuMzA0LC0wLjI4N10sWzAuMjA1LC0wLjI3NF0sWzAsMF0sWzAsMF0sWzAsMF0sWzAsMF1dLCJuIjo0LCJiIjowLjcyLCJrIjowLjgsInMiOjEuNDQsImciOjAuMDgyLCJwIjp7InVfZGVuc2l0eSI6MS42LCJ1X29jdGF2ZXMiOjMsInVfY29udHJhc3QyIjoxLjQsInVfc3BlZWQiOjAuMTIsInVfc3dpcmwiOjAuNX0sInYiOjIsInBsIjp7InMiOiJva2xhYiIsInQiOlswLDAuNDU5LDAuNzU0LDFdLCJoIjowLjJ9fQ"
                  title="Now card gradient"
                  loading="lazy"
                  allow="fullscreen"
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', flex: 1, gap: 'var(--space-3)' }}>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: '#fff', margin: 0 }}>
                    {card.title}
                  </p>
                  <div
                    style={{
                      flex: 1,
                      background: '#fff',
                      backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='4' ry='4' stroke='%23D4C9B8' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
                      borderRadius: 'var(--radius-sm)',
                      padding: 'var(--space-4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-faint)', fontStyle: 'italic' }}>Coming soon</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Block>
      </section>
      </Reveal>

    </CaseStudyShell>
  )
}
