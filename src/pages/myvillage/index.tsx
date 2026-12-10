import { useRef, useState } from 'react'

import {
  CaseStudyShell,
  CaseStudyNav,
  sectionStyle,
  h2Style,
  pStyle,
  eyebrowStyle,
  Block,
  SectionDivider,
} from '../../components/case-study'

const outlineItems = [
  { id: 'brief',              num: '', label: 'The Brief' },
  { id: 'problem',            num: '', label: 'Problem' },
  { id: 'solution',           num: '', label: 'Solution' },
  { id: 'research',           num: '', label: 'Research & Findings' },
  { id: 'design-decisions',   num: '', label: 'Concepts' },
  { id: 'product-flow',       num: '', label: 'Product Flow' },
  { id: 'design-system',      num: '', label: 'Design System' },
  { id: 'development',        num: '', label: 'Development' },
  { id: 'reflection',         num: '', label: 'Reflection' },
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

const captionStyle: React.CSSProperties = {
  ...pStyle,
  fontSize: 'var(--text-sm)',
  fontStyle: 'italic',
  color: 'var(--color-text-meta)',
  margin: 'var(--space-2) 0 0',
}

const cardEyebrow: React.CSSProperties = {
  display: 'block',
  marginBottom: 'var(--space-2)',
  fontFamily: 'var(--font-eyebrow)',
  fontSize: 'var(--text-xs)',
  fontWeight: 500,
  letterSpacing: 'var(--tracking-badge-label)',
  textTransform: 'uppercase',
  color: 'var(--color-text-eyebrow)',
  transition: 'var(--transition-theme)',
}

/* ── Video player ────────────────────────────────────── */

function VideoPlayer({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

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
      <button
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
        style={{
          position: 'absolute',
          top: 'var(--space-3)',
          right: 'var(--space-3)',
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
        }}
      >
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
    </div>
  )
}

/* ── Finding card styles ─────────────────────────────── */

const findingOchre = '#C07800'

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
  borderLeft: `3px solid ${findingOchre}`,
  paddingLeft: 'var(--space-4)',
}

const quoteTextStyle: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  lineHeight: 1.5,
  fontStyle: 'italic',
  color: 'var(--color-text-secondary)',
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

/* ── Page ─────────────────────────────────────────────── */

export default function MyVillage() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="MyVillage"
      tags={['0 → 1', 'Non-profit Hackathon', 'Shipped · 2026']}
      description="A free, open-source neighborhood app for giving away and finding outgrown children's items."
      topMedia={
        <MediaPlaceholder label="MyVillage — hero image (giver + receiver flow)" />
      }
      meta={[
        { label: 'Role', value: 'Product Strategy & Design' },
        {
          label: 'Team',
          value: (
            <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <a href="https://www.linkedin.com/in/heunaiseri/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Heuna Iseri</a>
              <a href="https://www.linkedin.com/in/sopeketiku/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Sope Ketiku</a>
            </span>
          ),
        },
        { label: 'Timeline', value: '40 hours' },
        {
          label: 'Product links',
          value: (
            <>
              <a href="https://fall-2026-shipathon-team-1.vercel.app" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Vercel
              </a>
              {' · '}
              <a href="https://github.com/techfleetworks/fall-2026-shipathon-team-1" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                GitHub
              </a>
            </>
          ),
        },
      ]}
    >

      {/* ════════════════════════════════════════ */}
      {/* THE BRIEF                               */}
      {/* ════════════════════════════════════════ */}
      <section id="brief" style={sectionStyle}>
        <Block
          eyebrow="The Brief"
          header="Research, design, build and ship a mission-driven product."
        >
          <p style={pStyle}>
            <a href="https://techfleetworks.notion.site" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>TechFleet's Fall 2026 Shipathon</a> asked teams to identify and solve a real problem for underserved audiences. The rubric scored:
          </p>
          <div style={{ background: '#fff', borderRadius: '12px', padding: '8px', display: 'flex', gap: '8px' }}>
            {[
              { n: '#1', title: 'Impactful', desc: 'Solve meaningful problems for underserved and underrepresented audiences.' },
              { n: '#2', title: 'Rooted in lived experience', desc: 'Address root causes of real problems, not theory.' },
              { n: '#3', title: 'Sustainable', desc: 'Driven by more than just money.' },
            ].map(c => (
              <div
                key={c.n}
                style={{
                  flex: '1 0 0',
                  background: 'rgba(217,217,217,0.2)',
                  border: '0.4px solid #e7e8eb',
                  borderRadius: '12px',
                  padding: 'var(--space-4)',
                  transition: 'var(--transition-theme)',
                }}
              >
                <span style={cardEyebrow}>{c.n}</span>
                <p style={{ ...pStyle, fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 4px', maxWidth: 'none' }}>{c.title}</p>
                <p style={{ ...pStyle, fontSize: 'var(--text-xs)', margin: 0, maxWidth: 'none' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* CONTEXT                                  */}
      {/* ════════════════════════════════════════ */}
      <section id="problem" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Problem</span>
        <h2 style={h2Style}>
          Reusable children&rsquo;s items go unlisted because giving them away is too much work..
        </h2>
        <p style={pStyle}>
          Young children outgrow clothes, shoes, and toys quickly &mdash; and they pile up fast. Parents and caregivers who want to give them away face platforms that require listing each item individually with photos, descriptions, and coordination &mdash; so most items never get posted at all.
        </p>
        <h2 style={h2Style}>
          ..and families who need them can&rsquo;t reliably find what&rsquo;s available.
        </h2>
        <p style={pStyle}>
          On the other side, resource-stretched families looking for specific children&rsquo;s items have no reliable way to find what&rsquo;s available. They&rsquo;re left monitoring feeds, posting requests with no guarantee they&rsquo;ll be seen, and relying on chance to access what they need, when they need it.
        </p>

        {/* Hypothesis callout */}
        <div
          style={{
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            padding: 'var(--space-4)',
            marginTop: 'var(--space-16)',
            minHeight: '215px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/images/myvillage/hypothesis-bg.png"
            alt=""
            aria-hidden
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'relative',
              background: 'rgba(255,255,255,0.85)',
              borderRadius: '8px',
              padding: 'var(--space-5)',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '10px',
                fontWeight: 400,
                color: '#612700',
                letterSpacing: '0.2px',
              }}
            >
              <img src="/images/myvillage/hypothesis-icon.svg" alt="" width={16} height={16} aria-hidden />
              Hypothesis
            </span>
            <p
              style={{
                fontSize: '18px',
                lineHeight: 1.2,
                fontWeight: 400,
                color: '#111316',
                margin: 0,
              }}
            >
              If posting were effortless, more parents would give. If searching were structured, more families would find what they need.
            </p>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* SOLUTION                                */}
      {/* ════════════════════════════════════════ */}
      <section id="solution" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Solution</span>

        {/* Solution video */}
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 9',
            background: 'var(--color-surface-card)',
            borderRadius: 'var(--radius-card)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            overflow: 'hidden',
            marginBottom: 'var(--space-5)',
            transition: 'var(--transition-theme)',
          }}
        >
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-label="Play video">
            <circle cx="24" cy="24" r="24" fill="var(--color-text-title)" fillOpacity="0.08" />
            <path d="M19 15l14 9-14 9V15z" fill="var(--color-text-meta)" />
          </svg>
        </div>

        <h2 style={{ ...h2Style, marginBottom: 'var(--space-16)' }}>
          MyVillage &mdash; A free, open-source neighborhood app for giving away and finding outgrown children&rsquo;s items.
        </h2>

        {/* Feature rows */}
        {[
          {
            headline: 'Give away a bundle in one action',
            description: 'One photo creates multiple listings, so a pile of outgrown items gets posted in minutes, not hours.',
            placeholder: 'Giver flow recording',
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
            className="solution-feature-row"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-10)',
              alignItems: 'center',
              marginBottom: i < 2 ? 'var(--space-16)' : 0,
            }}
          >
            {/* Phone mockup placeholder */}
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

      {/* ════════════════════════════════════════ */}
      {/* DEEP DIVE — RESEARCH & FINDINGS          */}
      {/* ════════════════════════════════════════ */}
      <section id="research" style={sectionStyle}>
        <SectionDivider label="Deep Dive" />

        {/* ── Starting point ── */}
        <Block
          eyebrow="Starting point"
          header="We hypothesized that giving-away effort leads to reusable children's items being discarded."
        >
          <p style={{ ...pStyle, margin: 0 }}>
            But we didn&rsquo;t yet understand what the barriers actually were.
          </p>
        </Block>

        {/* ── Research ── */}
        <Block
          eyebrow="Research"
          header="To find out, we interviewed 4 parents and surveyed 26."
        >
          <MediaPlaceholder label="Research at a glance" />
        </Block>

        {/* ── Findings intro ── */}
        <p style={{ ...pStyle, marginTop: 'var(--space-10)' }}>
          Three findings shaped our product decisions.
        </p>

        {/* ── Finding 1 — Giver-side ── */}
        <div style={{ marginBottom: 'var(--space-10)' }}>
          <span style={{ ...evidenceLabelStyle, marginBottom: 'var(--space-2)' }}>#1</span>
          <h2 style={findingHeadingStyle}>
            The per-item listing cost is high enough that{' '}
            givers quit platforms or reduce bundles to one photo and a vague description.
          </h2>

          {/* Evidence card */}
          <div style={evidenceCardStyle}>
            <span style={evidenceLabelStyle}>Evidence</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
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
        <div style={{ marginBottom: 'var(--space-10)' }}>
          <span style={{ ...evidenceLabelStyle, marginBottom: 'var(--space-2)' }}>#2</span>
          <h2 style={findingHeadingStyle}>
            Receivers have no way to know whether a listed item is still available.
          </h2>

          {/* Evidence card */}
          <div style={evidenceCardStyle}>
            <span style={evidenceLabelStyle}>Evidence</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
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
          <span style={{ ...evidenceLabelStyle, marginBottom: 'var(--space-2)' }}>#3</span>
          <h2 style={findingHeadingStyle}>
            Across 11 competitors, every platform handles listing. None handle matching by child age, claim status, or post-listing coordination.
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
                Competitive analysis: strategic synthesis gaps: &ldquo;No child-specific matching,&rdquo; &ldquo;Receivers have zero agency,&rdquo; &ldquo;Bulk giving doesn&rsquo;t exist.&rdquo;{' '}
                <a
                  href="https://www.figma.com/design/RFgYvBGozrmEGnjns4kXiY/Portfolio---Fid--CR--Mis?node-id=2140-4376"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  Detail view
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DESIGN DECISIONS                        */}
      {/* ════════════════════════════════════════ */}
      <section id="design-decisions" style={sectionStyle}>
        <span className="case-study-eyebrow" style={eyebrowStyle}>Concepts</span>

        {/* ── Decision 1: Bulk Give Away ── */}
        <div style={{ marginBottom: 'var(--space-10)' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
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
        <div style={{ marginBottom: 'var(--space-10)' }}>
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
        <div style={{ marginBottom: 'var(--space-10)' }}>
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

        {/* ── Product Principles ── */}
        <Block
          eyebrow="Product Principles"
          header="As the product vision owner, I set three principles that defined what we'd build — and what we wouldn't."
        >
          <div style={{ background: '#fff', borderRadius: '12px', padding: '8px', display: 'flex', gap: '8px' }}>
            {[
              { n: '#1', title: 'Free always', desc: 'Parents never pay to give or receive.' },
              { n: '#2', title: 'Transparency over hope', desc: 'Receivers always know where they stand.' },
              { n: '#3', title: 'Search over browse', desc: 'Find by need, not by feed.' },
            ].map(c => (
              <div
                key={c.n}
                style={{
                  flex: '1 0 0',
                  background: 'rgba(217,217,217,0.2)',
                  border: '0.4px solid #e7e8eb',
                  borderRadius: '12px',
                  padding: 'var(--space-4)',
                  transition: 'var(--transition-theme)',
                }}
              >
                <span style={cardEyebrow}>{c.n}</span>
                <p style={{ ...pStyle, fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 4px', maxWidth: 'none' }}>{c.title}</p>
                <p style={{ ...pStyle, fontSize: 'var(--text-xs)', margin: 0, maxWidth: 'none' }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </Block>

        {/* ── Decisions ── */}
        <Block
          eyebrow="Decisions"
          header="Key design decisions."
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
          ].map((d, i) => (
            <div
              key={d.title}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-6)',
                alignItems: 'end',
                marginBottom: i < 1 ? 'var(--space-10)' : 0,
              }}
            >
              <div style={{ ...evidenceInnerCardStyle, padding: 'var(--space-3)', aspectRatio: '4 / 3' }}>
                <MediaPlaceholder label={d.placeholder} aspectRatio="auto" />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: 'var(--text-base)',
                    lineHeight: 1.4,
                    fontWeight: 500,
                    color: 'var(--color-text-title)',
                    margin: '0 0 var(--space-2)',
                    transition: 'var(--transition-theme)',
                  }}
                >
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

      {/* ════════════════════════════════════════ */}
      {/* PRODUCT FLOW                            */}
      {/* ════════════════════════════════════════ */}
      <section id="product-flow" style={sectionStyle}>
        <Block
          eyebrow="Product Flow"
          header="Two user flows, one exchange loop."
        >
          <p style={pStyle}>
            The information architecture follows the exchange: givers create supply, receivers find and express interest, and the system tracks status through acceptance and pickup. I mapped both flows in Figma before designing any screens.
          </p>
          <MediaPlaceholder label="User flows — giver and receiver journeys" />
          <p style={captionStyle}>Giver: photo &rarr; AI suggestions &rarr; review &rarr; details &rarr; publish. Receiver: search &rarr; results &rarr; interest &rarr; status &rarr; pickup.</p>
        </Block>

        <Block
          header="Information architecture."
        >
          <MediaPlaceholder label="Information architecture — app structure and navigation" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DESIGN SYSTEM                           */}
      {/* ════════════════════════════════════════ */}
      <section id="design-system" style={sectionStyle}>
        <Block
          eyebrow="Design System & Branding"
          header="Color, type, spacing tokens — built for a three-person team shipping fast."
        >
          <p style={pStyle}>
            I designed the full component library and design system in Figma: color tokens, typography scale, spacing, and every reusable component. No AI-generated layouts &mdash; the design work was done by hand. The system was built to be small enough to ship in four weeks and consistent enough that anyone on the team could implement a screen without ambiguity.
          </p>
          <MediaPlaceholder label="Design system — tokens, components, and screens" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DEVELOPMENT                             */}
      {/* ════════════════════════════════════════ */}
      <section id="development" style={sectionStyle}>
        <Block
          eyebrow="Development"
          header="Figma to working app — design-led, AI-assisted."
        >
          <p style={pStyle}>
            The workflow was design-led: I designed in Figma, wrote a Design.md and design-system.md to document every token and component spec, then used AI to help implement to spec &mdash; iterating when the output deviated from design intent. Sope led the engineering architecture, deployment, and integration work. No handoffs &mdash; with three people, everyone wore multiple hats.
          </p>
          <p style={pStyle}>
            The app shipped on Vercel as a working interactive prototype: posting, search, interest, acceptance, and chat connected end to end. Next.js, TypeScript, Tailwind CSS, Supabase.
          </p>
          <MediaPlaceholder label="Design-to-code — Figma specs, Design.md, deployed app" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* REFLECTION                              */}
      {/* ════════════════════════════════════════ */}
      <section id="reflection" style={sectionStyle}>
        <SectionDivider label="Reflection" />
        <h2 style={h2Style}>From an open-ended problem to a testable product.</h2>
        <p style={pStyle}>
          This project started with someone else's lived experience and a team that lost five of its eight members in the first week. What remained was ambiguity: an underserved audience, no budget, no existing product to improve, and a problem space where the obvious solutions already existed but weren't working.
        </p>
        <p style={pStyle}>
          The hardest part wasn't the design or the code &mdash; it was navigating the messy middle where the first hypothesis fails and you have to decide what to do next. We hypothesized that receiver awareness was the root cause. The interviews killed that. The pivot wasn't recorded as an explicit decision at the time &mdash; project notes still listed &ldquo;awareness&rdquo; as the root cause after the evidence had already moved us past it. That gap taught me something about research rigor: the rejection of a hypothesis needs to be documented as clearly as the hypothesis itself.
        </p>
        <p style={pStyle}>
          Honest gaps: our sample skewed toward people with existing community networks. Only one participant was a clear receiver who had completed a secondhand exchange &mdash; weak support for a receiver-equity thesis. And we never tested whether givers respond to claims, an untested dependency for the entire receiver-side value proposition.
        </p>
        <p style={{ ...pStyle, margin: 0 }}>
          What I took from it: the ability to move from an open-ended problem to a defined, testable product &mdash; scoping the audience, killing a hypothesis, making the viability decisions, designing the system, and shipping working software &mdash; is the same skill whether the context is a hackathon or a product team. The constraint wasn't time or resources. It was knowing what to decide first and what to leave for later.
        </p>
      </section>

      <CaseStudyNav next={{ title: 'Vehicle Service Management Tool', href: '#/hmc' }} />

    </CaseStudyShell>
  )
}
