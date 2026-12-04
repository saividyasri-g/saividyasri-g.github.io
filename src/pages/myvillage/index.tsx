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
  { id: 'problem',            num: '', label: 'Problem & Hypothesis' },
  { id: 'solution',           num: '', label: 'Solution' },
  { id: 'research',           num: '', label: 'Research' },
  { id: 'redefining',         num: '', label: 'Redefining the Hypothesis' },
  { id: 'explorations',       num: '', label: 'Explorations' },
  { id: 'vision-scope',       num: '', label: 'Vision & Scope' },
  { id: 'design-decisions',   num: '', label: 'Design Decisions' },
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

/* ── Page ─────────────────────────────────────────────── */

export default function MyVillage() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="MyVillage"
      tags={['0 → 1', 'Non-profit Hackathon', 'Shipped · 2026']}
      overview="A free, open-source neighborhood app for giving away and finding outgrown children's items — built and shipped in under 40 hours during TechFleet's Fall 2026 Shipathon."
      impact="Led product strategy, research synthesis, design, and co-development. Three-person team, four weeks of weekday evenings, from an open-ended problem to a working deployed product."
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
          header="Build a mission-driven product and ship it in four weeks."
        >
          <p style={pStyle}>
            TechFleet's Fall 2026 Shipathon asked teams to identify and solve a real problem for underserved audiences &mdash; not build to a spec, but go from zero to a shipped product. The rubric scored impact, root-cause thinking, and sustainability: solutions that address why a problem exists, not just what it looks like.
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
          <p style={{ ...pStyle, margin: 0 }}>
            Our team started with eight people and lost five in the first week. What remained: three of us, an underserved audience we hadn't identified yet, and a problem space we hadn't validated. This case study is the story of how we navigated that ambiguity &mdash; the hypotheses we formed, the ones we killed, and the decisions that shaped what we shipped.
          </p>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* PROBLEM & HYPOTHESIS                    */}
      {/* ════════════════════════════════════════ */}
      <section id="problem" style={sectionStyle}>
        <Block
          eyebrow="Context"
          header="Problem: Outgrown children's items come in bundles &mdash; but every platform requires listing them one at a time."
        >
          <p style={pStyle}>
            Young children outgrow clothes, shoes, and toys every 6&ndash;12 months, and the items pile up fast. Parents who want to pass them on face a choice: list each item individually on a marketplace &mdash; photos, descriptions, fielding questions &mdash; or bag everything up and donate it. Most choose the bag. And parents looking for specific items scroll through chronological feeds of everything, with no way to filter by what matters, no way to know what's actually available, and no indication of whether a request was seen.
          </p>
          <p style={{ ...pStyle, margin: 0 }}>
            The channels exist. Buy Nothing groups, Facebook Marketplace, Freecycle &mdash; people know about them. The problem isn't awareness. It's that the tools require too much from givers and offer too little to receivers.
          </p>
        </Block>

        <Block
          eyebrow="Hypothesis"
          header="If giving a bundle were one action and finding an item were one search, more items would reach the families who need them."
        >
          <p style={pStyle}>
            Our MVP hypothesis: reduce listing effort for givers and improve findability for receivers, and the outgrown items sitting in bags across neighborhoods will actually reach families looking for them. This was an experiment with compromises &mdash; a proof of concept, not a finished product &mdash; built to test the assumptions that carried the highest risk.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 'var(--space-4)' }}>
            {[
              { title: 'For givers', desc: 'Will parents actually use a bundle-posting flow — photograph a pile of outgrown items and publish multiple listings in one session?' },
              { title: 'For receivers', desc: 'Does structured search (by category, size, neighborhood) make it meaningfully easier to find what you need versus scrolling a feed?' },
              { title: 'For both', desc: 'Does visible request status — knowing whether a request was seen and where it stands — add enough value to change behavior?' },
            ].map(c => (
              <div
                key={c.title}
                style={{
                  background: 'var(--color-surface-card)',
                  borderRadius: 'var(--radius-card)',
                  padding: 'var(--space-4)',
                  transition: 'var(--transition-theme)',
                }}
              >
                <span style={cardEyebrow}>{c.title}</span>
                <p style={{ ...pStyle, fontSize: 'var(--text-sm)', margin: 0, maxWidth: 'none' }}>{c.desc}</p>
              </div>
            ))}
          </div>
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
            MyVillage is a free, open-source neighborhood app where givers photograph a bundle of outgrown children's items and publish multiple listings in one session, and receivers search by category, size, and neighborhood with visible request status from interest to pickup.
          </p>
          <p style={pStyle}>
            While this was the MVP we built to test our hypothesis, the{' '}
            <a href="#vision-scope" style={{ color: 'var(--color-text-body)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              product vision
            </a>{' '}
            was the most exciting part &mdash; this was a piece of an experiment, designed to validate the assumptions that mattered most before building further.
          </p>
          <MediaPlaceholder label="Pitch video" aspectRatio="16 / 9" />
        </Block>

        <Block
          eyebrow="What we shipped"
          header="For givers: one photo, multiple listings"
        >
          <p style={pStyle}>
            Photograph a bundle &rarr; review AI-suggested categories &rarr; confirm size and condition &rarr; publish individual listings in one session. The AI is a starting point; the giver always confirms what another family will see.
          </p>
          <MediaPlaceholder label="Screen captures: giver flow" />
        </Block>

        <Block
          header="For receivers: search by what you need, see where it stands"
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
          header="Two caregivers on the team had lived both sides of this problem."
        >
          <p style={{ ...pStyle, margin: 0 }}>
            Heuna and Sope are parents. They'd experienced outgrown items piling up with no easy way to pass them on, and they'd scrolled apps like Buy Nothing looking for specific items and coming up empty. That instinct gave us a starting direction &mdash; but instinct isn't evidence. We needed to understand what the barriers actually were and what people were doing instead.
          </p>
        </Block>

        <Block
          header="4 interviews, 28 survey responses, 11 competitors."
        >
          <p style={{ ...pStyle, margin: '0 0 var(--space-4)' }}>
            We ran research from two directions.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--space-6)', alignItems: 'start' }}>
            <div>
              <p style={{ ...pStyle, margin: '0 0 var(--space-4)' }}>
                <strong style={{ color: 'var(--color-text-title)' }}>Users.</strong> Heuna and Sope conducted 4 moderated generative interviews and gathered 28 survey responses &mdash; talking to parents and caregivers about how they actually obtained and passed on children's items. Our sample skewed toward people who already had community networks for giving: church groups, neighborhood communities, existing connections. Even the most connected givers and receivers described consistent friction &mdash; per-item listing effort, difficulty judging suitability, and no visibility into whether a request was seen.
              </p>
              <p style={{ ...pStyle, margin: 0 }}>
                <strong style={{ color: 'var(--color-text-title)' }}>Market.</strong> I mapped the competitive landscape across US, UK, EU, and Asia-Pacific &mdash; 11 competitors across free-economy and low-cost resale. Gaps: no bulk-giving mechanism, no child-specific matching, no way to meet urgent needs quickly. The largest free-exchange platforms (Buy Nothing, Freecycle) handle all item types. None is purpose-built for children's items, where outgrowing is predictable and suitability depends on specific details: size, age range, condition.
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
                  { label: '11 competitors across free-economy and low-cost resale', highlight: false, col: '2', row: '1 / span 2' },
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
                Research confirmed the instinct but sharpened it: the problem isn't that families don't share. It's that the tools don't match how outgrowing actually works.
              </p>
            </div>
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* REDEFINING THE HYPOTHESIS               */}
      {/* ════════════════════════════════════════ */}
      <section id="redefining" style={sectionStyle}>
        <Block
          eyebrow="Redefining the Hypothesis"
          header="We assumed receivers didn't know free channels existed. The interviews proved us wrong."
        >
          <p style={pStyle}>
            Our initial riskiest assumption: receiver families are unaware that free channels like Buy Nothing and Facebook free listings exist. If that were true, the solution could be as simple as better discovery. Four interviews and 26 survey responses showed otherwise &mdash; everyone knew the channels. The barriers were effort and opaque availability, not awareness.
          </p>
        </Block>

        <Block
          header="The evidence that killed the awareness hypothesis."
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            {[
              {
                who: 'P002 (giver-leaning)',
                finding: 'Knew Facebook Marketplace well. Stopped using it because photographing, describing, posting, and answering questions for each item was too much work. Now bags up outgrown clothes and gives them to church friends in bulk — no descriptions, no photos. The friends keep what they want and pass the rest on, forming an informal ecosystem.',
              },
              {
                who: 'P004 (receiver)',
                finding: 'Active in Buy Nothing groups. Missed items because givers post during work hours and want fast claims. Had to try multiple keyword variations to search. After commenting on a post, didn\'t know whether the request was seen or whether to keep looking.',
              },
              {
                who: 'P001 (both)',
                finding: 'Parent of multiple children. Chose a retail store over Marketplace for bulk shopping — needed shoes for several occasions and wanted everything in one trip. For single items like a bike, would consider secondhand. Barriers to secondhand: incomplete sizing info and insufficient photos.',
              },
              {
                who: 'Teammate',
                finding: 'Already gets free toys through Buy Nothing. The channels were known from the start.',
              },
            ].map((e, i) => (
              <div key={i} style={{ borderLeft: '3px solid var(--color-border-hair-hover)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', padding: '8px 16px' }}>
                <span style={{ ...cardEyebrow, marginBottom: '4px' }}>{e.who}</span>
                <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>{e.finding}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block
          header="What replaced it: listing effort on the giver side, opaque availability on the receiver side."
        >
          <p style={pStyle}>
            People with alternatives give away &mdash; they know the channels and use them when it's easy enough. P002's church ecosystem works because there are no listings, no descriptions, no per-item effort. But people without those personal networks are stuck with platforms that demand exactly the effort P002 abandoned.
          </p>
          <p style={pStyle}>
            On the receiver side, the problem isn't finding listings &mdash; it's knowing what's actually available. P004 commented on items and heard nothing back. Survey respondents reported seeing items after they were claimed, delayed communication, and no response from givers. Availability is opaque, and there's no closure.
          </p>
          <p style={{ ...pStyle, margin: 0 }}>
            This reframed our hypothesis from awareness to two concrete barriers: listing effort prevents givers from putting items into circulation, and receivers can't tell what's available or whether their request was seen.
          </p>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* EXPLORATIONS                            */}
      {/* ════════════════════════════════════════ */}
      <section id="explorations" style={sectionStyle}>
        <Block
          eyebrow="Explorations"
          header="For givers: how do you go from a pile of items to multiple listings in one action?"
        >
          <p style={pStyle}>
            The giver-side hypothesis was specific: if parents could photograph a bundle and get multiple listings out of one session, the per-item effort that stopped P002 from using Marketplace would disappear. I explored three directions:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', marginTop: 'var(--space-2)' }}>
            {[
              {
                label: 'AI image analysis.',
                text: 'Photograph a pile of items → AI identifies individual items and suggests categories, sizes, and descriptions → giver reviews and confirms. The AI is a starting point, not the final answer.',
              },
              {
                label: 'Voice-first listing.',
                text: '"I have a bag of 3T boy clothes, mostly winter stuff, some shoes." Narrate what\'s in the bundle instead of typing descriptions for each item.',
              },
              {
                label: 'One-click defaults.',
                text: 'Skip the description entirely. Category + size + condition + photo. The minimum viable listing — good enough for a gift economy where the giver isn\'t selling.',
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
        </Block>

        <Block
          header="For receivers: simple search over algorithmic matching."
        >
          <p style={{ ...pStyle, margin: 0 }}>
            P004's experience clarified the receiver problem: she had to try multiple keyword variations because listings use different wording, couldn't filter by what mattered (size, age range, proximity), and didn't know if commenting meant she'd actually get the item. The exploration was straightforward &mdash; structured search by category, size, and neighborhood. Not a smarter feed algorithm, just basic findability.
          </p>
        </Block>

        <Block
          header="Technical feasibility: could AI identify items from a bundle photo?"
        >
          <p style={pStyle}>
            The bundle-to-listings flow was the product bet. If AI vision couldn't identify individual children's items from a bundle photo, the giver-side hypothesis had no mechanism. Before designing any screens, I ran a feasibility spike in Google Colab with open vision models and real bundle images.
          </p>
          <p style={{ ...pStyle, margin: 0 }}>
            The results were promising enough to proceed &mdash; with a critical design decision: the MVP simulates the AI suggestions, and the giver always reviews and confirms. Human review is the checkpoint, not the workaround.
          </p>
          <div style={{ marginTop: 'var(--space-4)' }}>
            <MediaPlaceholder label="AI feasibility spike — Colab results on bundle photos" />
            <p style={captionStyle}>Feasibility spike confirmed AI vision could identify items from bundle photos with enough accuracy to be useful as suggestions.</p>
          </div>
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* VISION & SCOPE                          */}
      {/* ════════════════════════════════════════ */}
      <section id="vision-scope" style={sectionStyle}>
        <Block
          eyebrow="Vision & Scope"
          header="We picked what to build based on what carried the highest risk."
        >
          <p style={pStyle}>
            Two HMWs survived the research and became our build targets:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-5)' }}>
            {[
              { n: 'HMW 1', desc: 'Help receivers understand an item\'s availability and claim status — so they know whether to keep waiting or move on.' },
              { n: 'HMW 2', desc: 'Cut the effort of giving away many items — so preparation stops being the reason parents don\'t pass things on.' },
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
                <p style={{ ...pStyle, fontSize: 'var(--text-sm)', margin: 0, maxWidth: 'none' }}>{c.desc}</p>
              </div>
            ))}
          </div>
          <p style={{ ...pStyle, margin: 0 }}>
            There was a tension to resolve. We made the problem receiver-centric &mdash; resource-stretched families need reliable access to free items. But the product had to be giver-first &mdash; supply must exist before anyone can trust availability. Receivers are who we serve; givers are who we must win first.
          </p>
        </Block>

        <Block
          header="A proof of concept, not a finished product."
        >
          <p style={pStyle}>
            Our mentor reframed the deliverable: core flow only, no onboarding. With three people and four weeks, I had to decide what ships and what waits.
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
                Bundle-to-listings giver flow, structured receiver search, interest expression with visible status, acceptance, and in-app chat for pickup coordination. The full exchange loop &mdash; not just listing.
              </p>
            </div>
            <div style={{
              background: 'var(--color-surface-card)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-5)',
              transition: 'var(--transition-theme)',
            }}>
              <span style={eyebrowStyle} className="case-study-eyebrow">What we scoped out</span>
              <p style={{ ...pStyle, margin: 0, maxWidth: 'none' }}>
                Production-ready AI detection (simulated in MVP), pickup scheduling, community gating, the &ldquo;no ghosting&rdquo; auto-resolution guarantee, onboarding, and the donation fallback for unclaimed items. Each was named, documented, and deferred.
              </p>
            </div>
          </div>
          <MediaPlaceholder label="Product vision — MVP vs. MMP scope" />
        </Block>
      </section>

      {/* ════════════════════════════════════════ */}
      {/* DESIGN DECISIONS                        */}
      {/* ════════════════════════════════════════ */}
      <section id="design-decisions" style={sectionStyle}>
        <Block
          eyebrow="Design Decisions"
          header="Free, search-driven, human-centered."
        >
          <p style={pStyle}>
            Every design decision traced back to the research or the product values:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
            {[
              {
                label: 'Free from day one.',
                text: "No subscription, no premium tier. A paywall on a tool for financially stretched families contradicts the mission. The viability question isn't revenue — it's how you fund and sustain something that's free. I researched paths: civic innovation grants, fiscal sponsorship for 501(c)(3) status, and an open-source operating model inspired by Loomio.",
              },
              {
                label: '"I\'m interested" — not "I want this."',
                text: 'The request language frames receiving as expressing interest in a gift economy, not claiming a transaction. The giver retains agency to choose who receives.',
              },
              {
                label: 'Search over browse.',
                text: "The receiver experience is search-first. A chronological feed serves casual browsers. MyVillage's audience is parents looking for something specific — a 4T winter coat, toddler shoes. P004 had to try multiple keyword variations because listings use different wording. Structured search by category, size, and neighborhood solves that.",
              },
              {
                label: 'Visible status — derived by the system, not by givers.',
                text: "From the moment a receiver shows interest, both parties see where things stand. HMW 1 and HMW 2 pull against each other: low-effort listing means givers won't update status by hand. So claim status must be inferred by the system, not maintained by givers.",
              },
              {
                label: 'No allocation algorithm.',
                text: "The giver decides who receives, not the system. I explored queue-based and need-based allocation but chose to keep the human relationship in the exchange.",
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
