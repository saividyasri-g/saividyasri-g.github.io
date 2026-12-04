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
  { id: 'research',           num: '', label: 'Research' },
  { id: 'audience',           num: '', label: 'Audience & Scope' },
  { id: 'feasibility',        num: '', label: 'Technical Feasibility' },
  { id: 'design-decisions',   num: '', label: 'Design Decisions' },
  { id: 'implementation',     num: '', label: 'Implementation' },
  { id: 'viability',          num: '', label: 'Viability' },
  { id: 'next-steps',         num: '', label: "What's Next" },
  { id: 'reflection',         num: '', label: 'Reflection' },
]

/* ── Inline helpers (from earlier build) ──────────────── */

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

/* ── Page ─────────────────────────────────────────────── */

export default function MyVillage() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="MyVillage"
      tags={['0 → 1', 'Non-profit Hackathon', 'Shipped · 2026']}
      overview="Young children outgrow clothes, shoes, and toys fast — in bundles. But every existing platform requires givers to list each item individually, and offers receivers no way to search for what they need or know whether their request was seen."
      impact="A free, open-source app where givers photograph a bundle of outgrown items and publish multiple listings in one session, and receivers search by category, size, and neighborhood with visible request status. Research, product strategy, design, and development — shipped in under 40 hours."
      topMedia={
        <MediaPlaceholder label="MyVillage — hero image (giver + receiver flow)" />
      }
      meta={[
        { label: 'Role', value: 'Product Strategy & Design' },
        { label: 'Team', value: 'Heuna Iseri, Sope Ketiku' },
        { label: 'Timeline', value: '4 weeks (weekday evenings) · TechFleet Fall 2026 Shipathon' },
        {
          label: 'Live',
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
          header="Research, design, build, and launch a mission-driven product in 4 weeks."
        >
          <p style={pStyle}>
            TechFleet Fall 2026 Shipathon asked teams to build a truly mission-driven product and launch it &mdash; solving the biggest problems we face in the world, whatever the teams decide they should be.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
            {[
              { n: '#1', title: 'Impactful', desc: 'Solve meaningful problems for underserved and underrepresented audiences.' },
              { n: '#2', title: 'Rooted in lived experience', desc: 'Address root causes of real problems, not theory.' },
              { n: '#3', title: 'Sustainable', desc: 'Driven by more than just money.' },
            ].map(c => (
              <div
                key={c.n}
                style={{
                  background: 'var(--color-surface-card)',
                  borderRadius: 'var(--radius-card)',
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3e%3crect width='100%25' height='100%25' fill='none' rx='10' ry='10' stroke='%23BEC1C3' stroke-width='0.6' stroke-dasharray='2%2c2'/%3e%3c/svg%3e")`,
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
      {/* PROBLEM                                 */}
      {/* ════════════════════════════════════════ */}
      <section id="problem" style={sectionStyle}>
        <Block
          eyebrow="Problem"
          header="Outgrown children's items come in bundles &mdash; but every platform requires listing them one at a time."
        >
          <p style={pStyle}>
            Young children outgrow clothes, shoes, and toys fast &mdash; in bundles. But every existing platform requires givers to list each item individually, and offers receivers no way to search for what they need or know whether their request was seen.
          </p>
        </Block>

        <Block
          eyebrow="Hypothesis"
          header="If giving a bundle were one action and finding an item were one search, more items would reach the families who need them."
        >
          <p style={{ ...pStyle, margin: 0 }}>
            If givers could photograph a bundle and publish multiple listings in one session, and receivers could search by what they need and get closure on their requests &mdash; the items sitting in bags across neighborhoods would actually reach the families looking for them.
          </p>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* SOLUTION                                */}
      {/* ════════════════════════════════════════ */}
      <section id="solution" style={sectionStyle}>
        <Block
          eyebrow="Solution"
          header="Introducing MyVillage"
        >
          <p style={pStyle}>
            MyVillage is a free, open-source app where givers photograph a bundle of outgrown items and publish multiple listings in one session, and receivers search by category, size, and neighborhood with visible request status from interest to pickup. I defined the product vision, audience, and scope, led the design and go-to-market strategy, and co-developed the working app &mdash; shipped in under 40 hours.
          </p>

          <MediaPlaceholder label="Pitch video" aspectRatio="16 / 9" />
        </Block>

        <Block
          eyebrow="Feature walkthrough"
          header="For givers: one photo, multiple listings"
        >
          <p style={pStyle}>
            Photograph a bundle &rarr; review AI-suggested categories &rarr; confirm size and condition &rarr; publish individual listings in one session.
          </p>
          <MediaPlaceholder label="Screen captures: giver flow" />
        </Block>

        <Block
          header="For receivers: search by what you need, track what happens next"
        >
          <p style={pStyle}>
            Search by category, size, and neighborhood &rarr; see photos, condition, and distance &rarr; show interest with a note &rarr; visible request status from interest to pickup.
          </p>
          <MediaPlaceholder label="Screen captures: receiver flow" />
        </Block>

        <Block
          header="For both: acceptance and pickup in one place"
        >
          <p style={pStyle}>
            Giver reviews requests and accepts &rarr; receiver gets notified &rarr; both coordinate pickup in the item's chat.
          </p>
          <MediaPlaceholder label="Screen captures: acceptance and chat flow" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DEEP DIVE — RESEARCH                    */}
      {/* ════════════════════════════════════════ */}
      <section id="research" style={sectionStyle}>
        <SectionDivider label="Deep Dive" />

        <Block
          eyebrow="Research"
          header="Two caregivers on the team experienced both giving away and searching for items."
        >
          <p style={{ ...pStyle, margin: 0 }}>
            Two of our teammates had lived both sides of this problem as caregivers &mdash; outgrown items piling up with no easy way to pass them on, and searching apps like Buy Nothing for specific items and coming up empty. We hypothesized that the tools themselves created barriers, and wanted to understand what those barriers were and what people were doing instead.
          </p>
        </Block>

        <Block
          header="The tools require too much from givers and offer too little to receivers."
        >
          <p style={{ ...pStyle, margin: '0 0 var(--space-4)' }}>
            We tested that instinct against data, from two directions.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--space-6)', alignItems: 'start' }}>
            <div>
              <p style={{ ...pStyle, margin: '0 0 var(--space-4)' }}>
                <strong style={{ color: 'var(--color-text-title)' }}>Users.</strong> Heuna and Sope conducted 4 moderated generative interviews and gathered 28 survey responses &mdash; talking to parents and caregivers about how they actually obtained and passed on children's items. A caveat: our participants skewed toward people who already had community networks for giving &mdash; church groups, neighborhood communities, existing connections. These are people who already share. Even so, they described consistent friction: the per-item listing effort, difficulty judging suitability without clear details, and no visibility into whether a request was seen. If the tools create barriers for the most connected givers and receivers, the problem is worse for families without those networks.
              </p>
              <p style={{ ...pStyle, margin: 0 }}>
                <strong style={{ color: 'var(--color-text-title)' }}>Market.</strong> Separately, I mapped the competitive landscape across US, UK, EU, and Asia-Pacific &mdash; 10 market segments, split by free vs. paid exchange. Only ~30% of the categories we mapped operate on free exchange. The largest free-exchange platforms (Buy Nothing, Freecycle) handle all item types. None is purpose-built for children's items, where outgrowing happens in predictable waves and suitability depends on specific details: size, age range, condition. Our product opportunity lives in that gap &mdash; free exchange with better matching.
              </p>
            </div>
            <div>
              <div
                style={{
                  background: 'var(--color-surface-card)',
                  border: '0.4px solid var(--color-border-hair)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--space-1)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gridTemplateRows: 'repeat(2, minmax(0, 1fr))',
                  gap: 'var(--space-1)',
                  aspectRatio: '4 / 3',
                  transition: 'var(--transition-theme)',
                }}
              >
                {[
                  { label: '4 generative interviews', highlight: true, col: '1', row: '1' },
                  { label: '28 survey responses', highlight: true, col: '1', row: '2' },
                  { label: '10 market segments mapped (US, UK, EU, APAC)', highlight: false, col: '2', row: '1 / span 2' },
                ].map(m => (
                  <div
                    key={m.label}
                    style={{
                      gridColumn: m.col,
                      gridRow: m.row,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      padding: 'var(--space-2)',
                      borderRadius: 'var(--radius-card)',
                      background: m.highlight ? 'var(--color-highlight-bg)' : 'var(--color-surface-sidebar)',
                      color: 'var(--color-text-secondary)',
                      fontSize: 'var(--text-xs)',
                      lineHeight: 1.3,
                      transition: 'var(--transition-theme)',
                    }}
                  >
                    {m.label}
                  </div>
                ))}
              </div>
              <p style={captionStyle}>
                The research confirmed the instinct, but sharpened it: the problem isn't that families don't share. It's that the per-item listing model doesn't match how outgrowing actually works &mdash; in bundles, not one at a time.
              </p>
            </div>
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* AUDIENCE & SCOPE                        */}
      {/* ════════════════════════════════════════ */}
      <section id="audience" style={sectionStyle}>
        <Block
          eyebrow="Target Audience"
          header="Resource-stretched parents and caregivers of young children."
        >
          <p style={pStyle}>
            Families balancing children's needs with limited money, time, and access to local resources. 41% of U.S. households fall below the ALICE Threshold &mdash; earning less than the local cost of basic needs.
          </p>
          <p style={pStyle}>
            MyVillage focuses on one practical part of that pressure. It targets two roles: givers (parents with outgrown items to pass on) and receivers (parents who need the next size up). Not general secondhand exchange &mdash; specifically the pattern of children's items cycling through families as kids grow.
          </p>

          <div
            style={{
              borderLeft: '3px solid var(--color-border-hair-hover)',
              borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
              padding: '8px 16px',
              margin: 'var(--space-5) 0 0',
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
              Scoped out of v1
            </span>
            <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>
              Families without reliable transport to a pickup point. Our MVP assumes both parties can meet locally. Expanding access &mdash; through hub-based collection or community drop-off points &mdash; is a future problem, not a v1 problem. We named it, scoped it out, and moved on.
            </p>
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* TECHNICAL FEASIBILITY                   */}
      {/* ════════════════════════════════════════ */}
      <section id="feasibility" style={sectionStyle}>
        <Block
          eyebrow="Technical Feasibility"
          header="Can AI identify items from one bundle photo? Tested before building the product."
        >
          <p style={pStyle}>
            The bundle-to-listings flow is the product hypothesis. If a giver can photograph a pile of outgrown items and get searchable listings out of a single session, we unlock supply that existing platforms leave on the table. If that doesn't work, there's no product.
          </p>
          <p style={pStyle}>
            So before building any screens, I ran a feasibility spike: could AI vision models identify individual children's items from a bundle photo? I tested in Google Colab with open models and a set of real bundle images. The results were promising enough to proceed &mdash; with a critical design decision: the MVP simulates the AI suggestions, and the giver always reviews and confirms what gets listed. Human review is the checkpoint, not the workaround.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
            <div>
              <MediaPlaceholder label="AI feasibility spike — Colab results on bundle photos" />
              <p style={captionStyle}>Feasibility spike confirmed AI vision could identify items from bundle photos.</p>
            </div>
            <div>
              <MediaPlaceholder label="Early exploration — bundle-to-listings flow wireframes" />
              <p style={captionStyle}>One photo &rarr; AI-suggested categories &rarr; human review &rarr; multiple listings.</p>
            </div>
          </div>
        </Block>

        <Block
          eyebrow="Scoping"
          header="Full exchange loop in four weeks, not just the listing."
        >
          <p style={pStyle}>
            With three people and four weeks, I had to decide what ships and what waits. The MVP needed to demonstrate the full exchange loop &mdash; not just listing, but the journey from posting to pickup &mdash; to test whether the product concept holds.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-6)' }}>
            <div style={{
              background: 'var(--color-surface-card)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-5)',
              transition: 'var(--transition-theme)',
            }}>
              <span style={eyebrowStyle} className="case-study-eyebrow">What shipped</span>
              <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>
                The giver flow (photo &rarr; bundle suggestions &rarr; review &rarr; details &rarr; publish), the receiver flow (structured search &rarr; results &rarr; interest &rarr; status), acceptance, and in-app chat for coordinating pickup.
              </p>
            </div>
            <div style={{
              background: 'var(--color-surface-card)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-5)',
              transition: 'var(--transition-theme)',
            }}>
              <span style={eyebrowStyle} className="case-study-eyebrow">What I scoped out</span>
              <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>
                Production-ready AI image detection (simulated in MVP), hub-based collection points, community gating, and the "no ghosting" auto-resolution guarantee. Each was named, documented, and deferred &mdash; not forgotten.
              </p>
            </div>
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DESIGN DECISIONS                        */}
      {/* ════════════════════════════════════════ */}
      <section id="design-decisions" style={sectionStyle}>
        <Block
          eyebrow="Design Decisions"
          header="Search over browse, interest over claiming, humans over algorithms."
        >
          <p style={pStyle}>
            I created the design system, interaction flows, and all UI screens in Figma. No AI-generated layouts or components &mdash; the design work was done by hand.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
            {[
              {
                label: 'Search over browse.',
                text: "The receiver experience is search-first. A chronological feed of everything nearby serves casual browsers. MyVillage's audience is parents actively looking for something specific — a 4T winter coat, toddler shoes. Structured search by category, size, and neighborhood gets them there. It also means the receiver states their need upfront, which makes matching more effective.",
              },
              {
                label: '“I’m interested” not “I want this.”',
                text: 'The request language frames receiving as expressing interest in a gift economy, not claiming a transaction. The giver retains agency to choose.',
              },
              {
                label: 'Bundle-first giver flow.',
                text: 'One photo → AI-suggested categories → human review and confirmation → multiple listings. The AI is a starting point; the person confirms what another family will see.',
              },
              {
                label: 'Visible request status.',
                text: 'From the moment a receiver shows interest, both parties see where things stand. No one waits without knowing if their request was seen.',
              },
              {
                label: 'No allocation algorithm.',
                text: 'The giver decides who receives, not the system. I explored queue-based and need-based models but chose to keep the human relationship in the exchange.',
              },
            ].map((step, i) => (
              <div key={i}>
                <p style={{ ...pStyle, fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 var(--space-2)' }}>
                  {step.label}
                </p>
                <p style={{ ...pStyle, margin: 0 }}>{step.text}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-6)' }}>
            <MediaPlaceholder label="Figma screen flows — giver and receiver journeys" />
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* IMPLEMENTATION                          */}
      {/* ════════════════════════════════════════ */}
      <section id="implementation" style={sectionStyle}>
        <Block
          eyebrow="Implementation"
          header="Figma to working app &mdash; a team of three."
        >
          <p style={pStyle}>
            I designed the full app in Figma &mdash; design system (color, type, spacing tokens), component library, and every screen &mdash; then co-developed the working prototype with Sope. The workflow was design-led: I designed, used AI to help implement to spec, and iterated when the output deviated from the design intent. Sope led the engineering architecture, deployment, and integration work. We started as a team of eight and lost five members early, so there were no handoffs &mdash; everyone wore multiple hats.
          </p>
          <p style={pStyle}>
            The app shipped as a working interactive prototype on Vercel: posting, search, interest, acceptance, and chat connected end to end. Next.js, TypeScript, Tailwind CSS, Supabase.
          </p>
          <MediaPlaceholder label="Figma-to-live-app craft sequence — design system, components, screens" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* VIABILITY                               */}
      {/* ════════════════════════════════════════ */}
      <section id="viability" style={sectionStyle}>
        <Block
          eyebrow="Viability"
          header="Free from day one &mdash; viability without a paywall."
        >
          <p style={pStyle}>
            From day one, the product had to be free. No subscription, no premium tier &mdash; a paywall on a tool for financially stretched families contradicts the mission. That means the viability question isn't revenue. It's: how do you fund and sustain something that's free?
          </p>
          <p style={pStyle}>
            I researched paths: civic innovation grants (City of Bellevue's program offers $15K&ndash;$45K stipends for pilot projects), fiscal sponsorship through organizations like The Hack Foundation for 501(c)(3) status, and an open-source operating model inspired by Loomio &mdash; public code with a shared operator running the hosted network.
          </p>
        </Block>

        <Block
          header="Go-to-market follows the supply side."
        >
          <p style={pStyle}>
            Making it free attracts receivers, but the unlock is attracting givers &mdash; they're the supply side. My assumption: givers are reachable where they already give. Buy Nothing groups, school resource centers, libraries, community organizations. Not a cold launch &mdash; a presence in existing communities.
          </p>
          <p style={pStyle}>
            The app is open-source so any neighborhood can deploy it, with local stewards (schools, libraries, family resource centers) helping families discover it without gatekeeping who can receive.
          </p>
          <p style={{ ...pStyle, margin: 0 }}>
            Geographic density matters. A marketplace with no nearby listings is useless. So the rollout is local-first: seed one neighborhood with both givers and receivers, prove the exchange loop works, then expand as supply and community support grow.
          </p>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* WHAT'S NEXT                             */}
      {/* ════════════════════════════════════════ */}
      <section id="next-steps" style={sectionStyle}>
        <SectionDivider label="What's Next" />
        <Block
          eyebrow="Usability study"
          header="Two hypotheses, each with a testable question and a pass/fail threshold."
        >
          <p style={pStyle}>
            A moderated usability study with givers and receivers.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)', marginTop: 'var(--space-4)' }}>
            {[
              { title: 'Hypothesis 1', description: 'Can a giver publish listings from a bundle photo in under 5 minutes, unassisted?' },
              { title: 'Hypothesis 2', description: "Can a receiver find a specific item using the app's search faster than scrolling Facebook Marketplace?" },
            ].map((metric, i) => (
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
                  {metric.title}
                </h4>
                <p style={{ ...pStyle, margin: 0 }}>{metric.description}</p>
              </div>
            ))}
          </div>
          <MediaPlaceholder label="Usability study setup and results" />
          <div style={{ marginTop: 'var(--space-8)', borderTop: '0.4px solid var(--color-border-hair)', paddingTop: 'var(--space-6)' }}>
            <p style={{ ...pStyle, fontWeight: 500, color: 'var(--color-text-title)', margin: '0 0 var(--space-3)' }}>
              Beyond testing &mdash; what's next.
            </p>
            <p style={{ ...pStyle, margin: 0 }}>
              Production-ready AI image detection, the "no ghosting" closure guarantee, and a pilot with a local steward partner &mdash; proving the exchange loop works in one neighborhood before scaling.
            </p>
          </div>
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
        <p style={{ ...pStyle, margin: 0 }}>
          What I took from it: the ability to move from an open-ended problem to a defined, testable product &mdash; scoping the audience, making the viability decisions, designing the system, and shipping working software &mdash; is the same skill whether the context is a Shipathon or a product team. The constraint wasn't time or resources. It was knowing what to decide first and what to leave for later.
        </p>
      </section>

      <CaseStudyNav next={{ title: 'Vehicle Service Management Tool', href: '#/hmc' }} />

    </CaseStudyShell>
  )
}
