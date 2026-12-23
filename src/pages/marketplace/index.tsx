import type { ReactNode } from 'react'
import {
  CaseStudyShell,
  ProblemCostAnnotations,
  sectionStyle,
  pStyle,
  Block,
  ScenarioGroup,
  SectionDivider,
  ZoomableImage,
} from '../../components/case-study'
import Reveal from '../../components/motion/Reveal'

const outlineItems = [
  { id: 'context',           label: 'Context' },
  { id: 'problem-discovery', label: 'Problem discovery' },
  { id: 'reframe',           label: 'Reframe' },
  { id: 'solution',          label: 'Solution' },
  { id: 'impact',            label: 'Impact' },
  { id: 'post-launch-review', label: 'Post-launch Review' },
  { id: 'learnings',         label: 'Learnings' },
]


/*
 * Plain finding card styles — dashed-border card, header + description only
 * (no cost box). Mirrors the page-local pattern in hmc/index.tsx
 * (Solution2AFindings); kept page-local here too since it isn't logged as
 * a shared component yet.
 */
const findingCardEyebrow: React.CSSProperties = {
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

const findingCardHeader: React.CSSProperties = {
  margin: '0 0 8px',
  fontSize: 'var(--text-base)',
  fontWeight: 400,
  lineHeight: 1.2,
  color: 'var(--color-text-body)',
  transition: 'var(--transition-theme)',
}

const findingCardDesc: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  fontWeight: 300,
  lineHeight: 1.6,
  color: 'var(--color-text-secondary)',
  margin: 0,
  transition: 'var(--transition-theme)',
}

/** Numbered finding cards with no cost box — used in Post-launch Review to lay out the three production-recording findings. */
function FindingCards({ findings }: { findings: { header: string; description: string }[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', margin: '20px 0' }}>
      {findings.map((item, i) => (
        <div
          key={i}
          style={{
            background: 'var(--color-surface-card)',
            borderRadius: 'var(--radius-card)',
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='10' ry='10' stroke='%23BEC1C3' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
            padding: 'var(--space-5)',
            transition: 'var(--transition-theme)',
          }}
        >
          <span style={findingCardEyebrow}>#{i + 1}</span>
          <p style={findingCardHeader}>{item.header}</p>
          <p style={findingCardDesc}>{item.description}</p>
        </div>
      ))}
    </div>
  )
}

/** Real (non-draft) inline note — left-border callout, mirrors the "Specification Note" pattern in hmc/index.tsx. Distinct from TbdCallout, which is reserved for draft/placeholder content. */
function Note({ label = 'Note', children }: { label?: string; children: ReactNode }) {
  return (
    <div
      style={{
        borderLeft: '3px solid var(--color-border-hair-hover)',
        borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
        padding: '8px 16px',
        margin: 'var(--space-5) 0',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-eyebrow)',
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          letterSpacing: 'var(--tracking-badge-label)',
          textTransform: 'uppercase',
          color: 'var(--color-text-eyebrow)',
          display: 'block',
          marginBottom: '4px',
          transition: 'var(--transition-theme)',
        }}
      >
        {label}
      </span>
      <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>{children}</p>
    </div>
  )
}

/** Metric cards for the Impact section — dashed-card pattern matching hmc/fidelity's impact cards. */
function ImpactCards({ cards }: { cards: { title: string; description: string }[] }) {
  return (
    <div className="annotation-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)', marginTop: 'var(--space-8)' }}>
      {cards.map((card, i) => (
        <div
          key={i}
          style={{
            borderRadius: 'var(--radius-card)',
            background: 'var(--color-surface-card)',
            backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='10' ry='10' stroke='%23BEC1C3' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
            padding: '20px 24px',
            transition: 'var(--transition-theme)',
          }}
        >
          <h4
            style={{
              margin: '0 0 10px',
              fontSize: 'var(--text-lg)',
              fontWeight: 600,
              lineHeight: 1.3,
              color: 'var(--color-text-title)',
              transition: 'var(--transition-theme)',
            }}
          >
            {card.title}
          </h4>
          <p style={{ ...pStyle, margin: 0 }}>{card.description}</p>
        </div>
      ))}
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────── */

export default function Marketplace() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="Home Service Marketplace Onboarding & Activation"
      tags={['Product Strategy', 'B2B2C', 'Shipped • 2025']}
      overview="Builder Market is an early-stage two-sided marketplace connecting homeowners with home service professionals. The business had asked me to redesign the professional onboarding flow because 71.6% of professionals were dropping off. On investigation, the deeper problem was that the flow required professionals to invest 7–8 minutes completing a full business listing before the platform delivered any value."
      impact="I proposed and aligned the team on a reframe: surface value first, then ask for commitment. I designed the abbreviated signup flow, the routing to a dashboard, and the flow professionals used to claim their first free suggested leads. Signup bounce dropped from 71.6% to 34% in the two weeks after launch."
      topMedia={
        <video
          src="/marketplace/tbm-thumbnail.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      }
      meta={[
        { label: 'Duration', value: '9 weeks (2025)' },
        { label: 'My Role', value: 'UX Design Intern' },
        { label: 'Team', value: '3 UX designers, 2 Visual Designers, CTO, CEO' },
        { label: 'Tools', value: 'Web analytics, session recordings, heuristic evaluation, competitor analysis, wireframing, prototyping' },
      ]}
    >
            {/* ════════════════════════════════════════ */}
            {/* CONTEXT                                 */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="context" style={sectionStyle}>
              <Block
                eyebrow="Context"
                header="Builder Market connected homeowners with home service professionals"
              >
                <p style={{ ...pStyle, margin: 0 }}>
                  Builder Market was an early-stage startup that connected homeowners looking for home services with professionals who provide those services. On the homeowner side, the platform let people find and hire trusted professionals for their projects. On the professional side, it let professionals list their business and receive leads through the platform.
                </p>
              </Block>

              <Block
                header="The product roadmap invested in tools for professionals already active on the platform"
              >
                <p style={{ ...pStyle, margin: 0 }}>
                  Lead management, website creation, financial tools, calendars, messaging, and a LinkedIn-style networking layer for professionals who were already using the platform actively.
                </p>
              </Block>

              <Block
                header="Business listing creation was the activation moment, and pros weren't getting there"
              >
                <p style={{ ...pStyle, margin: 0 }}>
                  Despite monthly visitors, few pros created a business listing. Pros created listings within the platform's onboarding flow.
                </p>
              </Block>
            </section>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* PROBLEM DISCOVERY                       */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="problem-discovery" style={sectionStyle}>
              <Block
                eyebrow="Problem Discovery"
                header="Web analytics showed a 71.6% drop-off in the onboarding flow"
              >
                <p style={{ ...pStyle, margin: '0 0 var(--space-5)' }}>
                  When I joined as an intern, I was tasked with redesigning the onboarding flow because of this drop-off rate. I investigated by analyzing Hotjar analytics, reviewing session recordings, and benchmarking against competing marketplaces.
                </p>
                <ProblemCostAnnotations columns={[
                  {
                    problem: 'Business listing creation triggered the drop-off in the onboarding flow',
                    description: 'Web analytics showed the drop-off concentrated in business listing creation. Completing a listing took 8 minutes (timed the flow in UX audit).',
                    cost: 'Longest path to value · High drop-off before payoff',
                  },
                  {
                    problem: "Onboarding described the platform's value instead of letting pros experience it",
                    description: 'Session recordings showed rage clicks on the marketing modals. Pros trying to move past the pitch to reach the value.',
                    cost: 'No first-hand value · Friction before payoff',
                    media: <video src="/marketplace/modals.mp4" autoPlay loop muted playsInline style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-sm)' }} />,
                  },
                  {
                    problem: "Even after completing a business listing, pros didn't reach the value",
                    description: 'Pros who finished listing creation landed on the marketing homepage, not on any product surface. Competitors landed pros on a dashboard, letting them experience the platform.',
                    cost: 'No reason to return · Acquisition spend wasted',
                  },
                ]} />
              </Block>
            </section>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* REFRAME                                 */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="reframe" style={sectionStyle}>
              <Block
                eyebrow="Reframe"
                header={`I reframed the problem from "reduce onboarding drop-off" to "get pros to value early" and redefined success as the value became clearer`}
              >
                <p style={pStyle}>
                  The findings pointed that pros were asked to commit before the platform showed them anything. I redefined success from listing completion to time to reach value on a dashboard.
                </p>
                <p style={{ ...pStyle, margin: '20px 0 0' }}>
                  Part-way through, the business surfaced that they were sourcing leads externally and the first few would be free (new value unlocked!). I redefined success again around claiming that free lead. This moved listing creation, betting that a pro who has seen a real lead completes the listing more readily than one asked upfront.
                </p>
                <div style={{ background: 'var(--color-surface-card)', border: '1px solid var(--color-border-hair)', borderRadius: 'var(--radius-card)', padding: 'var(--space-6)', margin: '18px 0 0', transition: 'var(--transition-theme)' }}>
                  <ZoomableImage src="/marketplace/reframe.png" alt="Reframed success metric — listing creation moved after first free lead" style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-sm)' }} />
                </div>
              </Block>
            </section>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* SOLUTION                                 */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <ScenarioGroup id="solution" label="Solution">
              <Block header="I redesigned onboarding to collect only what lead-matching needs: business name, service type, service area">
                <p style={pStyle}>
                  Pros now pick one service through search instead of scrolling categories; additional services are optional. The business name field matches against the existing directory as they type, so they can claim an existing listing instead of creating a duplicate.
                </p>
                <div className="media-card">
                  <video src="/marketplace/solution.mp4" autoPlay loop muted playsInline style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-sm)' }} />
                </div>
              </Block>
            </ScenarioGroup>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* IMPACT                                  */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="impact" style={sectionStyle}>
              <SectionDivider label="Impact" />
              <ImpactCards cards={[
                {
                  title: '71.6% → 34%',
                  description: 'Bounce rate measured two weeks post-launch against the baseline month before I started. ',
                },
                {
                  title: '8 min → under 2 min',
                  description: 'Timed the prototype of redesigned flow. Excludes production latency.',
                },
              ]} />
              <Note>
                Both these metrics measure the flow I owned: how fast pros reached value. Whether more pros went on to complete a full business listing depended on the listing form and dashboard, owned by the other designers.
              </Note>
            </section>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* POST-LAUNCH REVIEW                       */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="post-launch-review" style={sectionStyle}>
              <Block
                eyebrow="Post-launch Review"
                header="I reviewed production session recordings and found three interaction problems in the redesign"
              >
                <p style={{ ...pStyle, margin: 0 }}>
                  The structural changes reduced the major friction, but watching the production build surfaced three problems.
                </p>
                <div className="media-card" style={{ marginTop: 'var(--space-5)' }}>
                  <video src="/marketplace/review.mp4" autoPlay loop muted playsInline style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-sm)' }} />
                  <FindingCards findings={[
                    {
                      header: 'The service dropdown closed after every selection.',
                      description: 'Pros adding more than one service had to reopen it each time. Recordings showed hesitation and rapid re-clicks.',
                    },
                    {
                      header: "Search wasn't discoverable.",
                      description: 'Some pros defaulted to scrolling instead of typing, the behavior the redesign was meant to replace.',
                    },
                    {
                      header: 'The clear icon sat next to the dropdown toggle.',
                      description: 'The two were easy to confuse, and recordings showed mis-clicks between them.',
                    },
                  ]} />
                </div>
              </Block>
            </section>
            </Reveal>

            {/* ════════════════════════════════════════ */}
            {/* LEARNINGS                               */}
            {/* ════════════════════════════════════════ */}
            <Reveal>
            <section id="learnings" style={sectionStyle}>
              <SectionDivider label="Learnings" />
              <FindingCards findings={[
                {
                  header: "I kept asking what pros get out of the platform, and why they'd come back",
                  description: 'The ask was listing completion. I kept putting the value question back to the team. Each answer moved what success meant, from completing a listing, to reaching the dashboard, to claiming a free lead.',
                },
                {
                  header: 'I proposed a structure before the internship started',
                  description: "I came in with a proposal doc setting out what I wanted to own and what I needed from the team. That's what carved out the four weeks I spent on onboarding, activation, and the lead-claim flow.",
                },
              ]} />
            </section>
            </Reveal>

    </CaseStudyShell>
  )
}
