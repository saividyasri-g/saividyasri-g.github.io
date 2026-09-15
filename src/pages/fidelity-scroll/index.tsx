import {
  Outline,
  CaseStudyNav,
  sectionStyle,
  pStyle,
  eyebrowStyle,
  Block,
  SectionDivider,
  ZoomableImage,
} from '../../components/case-study'

const outlineItems = [
  { id: 'context',              num: '', label: 'Context' },
  { id: 'research',     num: '', label: 'Research' },
  { id: 'problem-discovery',    num: '', label: 'Problem discovery' },
  { id: 'solution-exploration', num: '', label: 'Solution exploration' },
  { id: 'constraints-pivots',   num: '', label: 'Constraints and pivots' },
  { id: 'final-solution',       num: '', label: 'Final solution' },
  { id: 'testing',    num: '', label: 'Testing & Impact' },
  { id: 'reflection',           num: '', label: 'Learnings' },
]

/* ── Inline helpers ───────────────────────────────────── */

/** Dashed-outline placeholder for images/videos that aren't wired yet.
 *  Same dashed SVG treatment used by the metric/learning cards. */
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

const findingCardEyebrow: React.CSSProperties = {
  display: 'block',
  marginBottom: 'var(--space-2)',
  fontFamily: 'var(--font-eyebrow)',
  fontSize: 'var(--text-xs)',
  fontWeight: 600,
  letterSpacing: 'var(--tracking-badge-label)',
  textTransform: 'uppercase',
  color: 'var(--color-text-eyebrow)',
  transition: 'var(--transition-theme)',
}

const findingCardHeader: React.CSSProperties = {
  margin: '0 0 8px',
  fontSize: 'var(--text-base)',
  fontWeight: 400,
  lineHeight: 1.35,
  color: 'var(--color-text-body)',
  transition: 'var(--transition-theme)',
}

const findingCardDesc: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  fontWeight: 300,
  lineHeight: 1.55,
  color: 'var(--color-text-secondary)',
  margin: 0,
  transition: 'var(--transition-theme)',
}

/* ── Page ─────────────────────────────────────────────── */

export default function FidelityScroll() {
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

      {/* ── Hero (laptop mockup + eyebrow + title) ── */}
      <section style={{ paddingTop: 'var(--space-10)' }}>
        <div className="layout-header-pad" style={{ padding: '0 var(--space-12)' }}>
          <div
            style={{
              background: 'var(--color-surface-card)',
              borderRadius: 'var(--radius-card)',
              padding: 'var(--space-8)',
              transition: 'var(--transition-theme)',
            }}
          >
            <img
              src="/fidelity/casestudy-thumbnail.png"
              alt="Incident Supervisor Tool — dashboard overview"
              style={{ width: '50%', display: 'block', borderRadius: 'var(--radius-sm)', margin: '0 auto' }}
            />
          </div>
        </div>
      </section>

      {/* ── Sidebar + body grid ── */}
      <div className="layout-grid-body">
        <Outline items={outlineItems} />

        <main style={{ background: 'var(--color-surface-main)', minWidth: 0, transition: 'var(--transition-theme)' }}>
          <div className="layout-main-pad" style={{ padding: 'var(--space-10) var(--space-12) 60px' }}>
            <div className="layout-content layout-content--centered layout-content--prose">

              {/* Page title + eyebrow (above the first section, not itself a scroll target) */}
              <div style={{ padding: 'var(--space-10) 0 var(--space-4)' }}>
                <span className="case-study-eyebrow" style={eyebrowStyle}>Supervisory Workstation</span>
                <h1
                  style={{
                    fontSize: 'var(--text-2xl)',
                    lineHeight: 1.1,
                    fontWeight: 600,
                    letterSpacing: '-0.025em',
                    color: 'var(--color-text-title)',
                    margin: 0,
                    transition: 'var(--transition-theme)',
                  }}
                >
                  Incident Supervision Workbench
                </h1>
              </div>

              {/* ════════════════════════════════════════ */}
              {/* 1. CONTEXT                              */}
              {/* ════════════════════════════════════════ */}
              <section id="context" style={sectionStyle}>
                <Block
                  eyebrow="Context"
                  header="A legacy vendor tool, used by managers to review incidents flagged against their associates, was moving to a new platform."
                >
                  <div className="media-card">
                    <ZoomableImage
                      src="/fidelity/vendor-tool.png"
                      alt="Supervisory Workstation on the legacy vendor platform"
                      style={{ display: 'block', width: '100%' }}
                    />
                  </div>
                  <p style={captionStyle}>
                    This dated workbench tool is used by 4,000+ employees daily as a compliance task.
                  </p>
                  <p style={{ ...pStyle, marginTop: 'var(--space-5)', fontWeight: 500, color: 'var(--color-text-title)' }}>
                    …It was being rebuilt on a low-code platform with lighter front-end engineering.
                  </p>
                  <p style={pStyle}>
                    The redesign was limited to 1. design layout 2. data presentation within big structures 3. no new analysis.
                  </p>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 2. RESEARCH                             */}
              {/* ════════════════════════════════════════ */}
              <section id="research" style={sectionStyle}>
                <Block
                  eyebrow="Research methods"
                  header="I worked through the database and query layer to understand what the workbench's interface structure would allow."
                >
                  {/* 2-column layout matching Figma: body left, methods grid right. */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--space-6)', alignItems: 'start' }}>
                    <p style={{ ...pStyle, margin: 0 }}>
                      I led stakeholder interviews and walkthroughs to observe and understand how users used the tool. I looked into query layers in the database, to learn what each data point meant.
                    </p>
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
                          { label: 'observational walkthroughs', highlight: true, col: '1', row: '1' },
                          { label: 'querying dbs, tool materials, PDs', highlight: true, col: '1', row: '2' },
                          { label: 'stakeholder interviews', highlight: false, col: '2', row: '1 / span 2' },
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
                        Hover to see process notes — I can't share the process artefacts.
                      </p>
                    </div>
                  </div>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 3. PROBLEM DISCOVERY                    */}
              {/* ════════════════════════════════════════ */}
              <section id="problem-discovery" style={sectionStyle}>
                <Block
                  eyebrow="Problem discovery"
                  header="Supervision had levels of hierarchy and that impacted the user experience."
                >
                  <p style={pStyle}>
                    Users with deeper supervision hierarchy navigated through increasing # of screens of no value to reach the associate who caused the incident. Investigating an incident back to an associate (in the process of monitoring) was tedious.
                  </p>
                  <MediaPlaceholder label="Video — click-through pain across supervision levels" />
                  <p style={captionStyle}>
                    Some users took about 7 clicks, time increasing with the loading time on each screen.
                  </p>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 4. SOLUTION EXPLORATION                 */}
              {/* ════════════════════════════════════════ */}
              <section id="solution-exploration" style={sectionStyle}>
                <Block
                  eyebrow="Solution exploration"
                  header="I proposed a prototype where the incident to an associate is direct with no click."
                >
                  <p style={pStyle}>
                    Selecting an incident would surface the responsible associate immediately, without stepping through the managers in between.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
                    <div>
                      <MediaPlaceholder label="Instead of this — image" />
                      <p style={captionStyle}>Instead of this.</p>
                    </div>
                    <div>
                      <div className="media-card">
                        <video
                          src="/fidelity/exploration.mp4"
                          autoPlay
                          loop
                          muted
                          playsInline
                          style={{ display: 'block', width: '100%', borderRadius: 'var(--radius-sm)' }}
                        />
                      </div>
                      <p style={captionStyle}>Two-panel tables on the left show details on the right.</p>
                    </div>
                  </div>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 5. CONSTRAINTS AND PIVOTS               */}
              {/* ════════════════════════════════════════ */}
              <section id="constraints-pivots" style={sectionStyle}>
                <Block
                  eyebrow="Constraints and pivots"
                  header="The PM and dev team flagged two constraints: technical feasibility and compliance."
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
                    {[
                      {
                        n: '#1',
                        header: "PowerApps couldn't handle a load of 100s–200s associates on the table.",
                        caption: "A Supervisory Principal's first click would return 100s of associate records, which would increase the page loading time.",
                      },
                      {
                        n: '#2',
                        header: 'The manager who owns the incident has to be included for compliance audit.',
                        caption: 'Removing the owning manager and reporting manager from the audit would violate the compliance requirement.',
                      },
                    ].map(c => (
                      <div
                        key={c.n}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                          gap: 'var(--space-6)',
                          alignItems: 'start',
                        }}
                      >
                        <div style={{ paddingTop: 'var(--space-2)' }}>
                          <span style={findingCardEyebrow}>{c.n}</span>
                          <p style={{ ...findingCardHeader, margin: 0 }}>{c.header}</p>
                        </div>
                        <div>
                          <MediaPlaceholder label={`Constraint ${c.n} — supporting image`} aspectRatio="4 / 3" />
                          <p style={captionStyle}>{c.caption}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 6. FINAL SOLUTION                       */}
              {/* ════════════════════════════════════════ */}
              <section id="final-solution" style={sectionStyle}>
                <Block
                  eyebrow="Final solution"
                  header="I pivoted to a solution that shows the incident and its owning manager together with no click, leaving the associate one click away."
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', marginTop: 'var(--space-2)' }}>
                    {[
                      'Showing the owning manager satisfies the compliance audit.',
                      'Selecting the manager opens the associate incidents on a new page.',
                      "Filters let the user move to another manager's incidents without going back and forth. Loading the new page on Filter → Apply keeps the row count within what PowerApps can carry.",
                    ].map((caption, i) => (
                      <div key={i}>
                        <MediaPlaceholder label={`Final solution — step ${i + 1}`} />
                        <p style={captionStyle}>{caption}</p>
                      </div>
                    ))}
                  </div>
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 7. TESTING & IMPACT                     */}
              {/* ════════════════════════════════════════ */}
              <section id="testing" style={sectionStyle}>
                <Block
                  eyebrow="Testing & Impact"
                  header="Discovering the new interaction was a hiccup."
                >
                  <p style={pStyle}>
                    I ran concept testing with five managers from different levels of the supervision chain, to test usability, to check how readily the new interaction was understood, and to measure against the baseline.
                  </p>
                  <div className="media-card" style={{ marginTop: 'var(--space-5)' }}>
                    <ZoomableImage src="/fidelity/concept-testing.png" alt="Concept testing" style={{ display: 'block', width: '100%' }} />
                  </div>
                  <div className="annotation-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-5)', marginTop: 'var(--space-8)' }}>
                    {[
                      { title: '7 to 3 clicks', description: 'clicks to file one supervision report (task) on an associate' },
                      { title: '5-7 min → ~2 min', description: 'task completion time, tested across levels of the chain' },
                      { title: '5/5 task success', description: 'all participants completed the task' },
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
                </Block>
              </section>

              {/* ════════════════════════════════════════ */}
              {/* 9. REFLECTION (retained, renamed)       */}
              {/* ════════════════════════════════════════ */}
              <section id="reflection" style={sectionStyle}>
                <SectionDivider label="Learnings" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                  {[
                    {
                      title: 'Questioning the unquestioned revealed more insights',
                      description: 'I proposed removing the intermediate managers. Checking that against the data model and the platform is what surfaced both the compliance requirement and the load cost. Neither would have come up if I had designed around the existing structure.',
                    },
                    {
                      title: 'Learning the data model empowered my design choices',
                      description: 'Learning that surfacing associate - reporting manager - owning manager was possible was the breakthrough moment.',
                    },
                    {
                      title: 'Being new to the domain cut both ways',
                      description: 'Having no compliance background is why I questioned how the data was presented. It is also why I did not know the compliance requirement in supervision record.',
                    },
                  ].map((learning, i) => (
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
                      <p style={findingCardHeader}>{learning.title}</p>
                      <div style={findingCardDesc}>{learning.description}</div>
                    </div>
                  ))}
                </div>
              </section>

              <CaseStudyNav next={{ title: 'Marketplace Onboarding & Activation', href: '#/marketplace' }} />

            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
