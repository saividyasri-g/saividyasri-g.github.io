import type { ReactNode } from 'react'
import { CaseStudyShell, sectionStyle, h2Style, eyebrowStyle, ZoomableImage } from '../../components/case-study'
import Reveal from '../../components/motion/Reveal'
import { ClickWalkthrough, Clip, LevelGrowth, LinkDiagram, PathComparison } from './visuals'
import './fidelity-scroll.css'

const outlineItems = [
  { id: 'problem', label: 'Problem' },
  { id: 'cost', label: 'Cost' },
  { id: 'cause', label: 'Cause' },
  { id: 'decisions', label: 'Decisions' },
  { id: 'testing', label: 'Testing' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
]

/* ── Layout helpers ───────────────────────────────────── */

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} style={sectionStyle}>
      <span className="case-study-eyebrow" style={eyebrowStyle}>{label}</span>
      {children}
    </section>
  )
}

/** One idea: a header that carries the point, a line or two, one visual. */
function Beat({ header, body, children }: { header: string; body?: string; children?: ReactNode }) {
  return (
    <Reveal className="fid-beat">
      <h2 style={h2Style}>{header}</h2>
      {body && <p className="fid-beat__body">{body}</p>}
      {children}
    </Reveal>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="fid-stat">
      <p className="fid-stat__value">{value}</p>
      <p className="fid-caption">{label}</p>
    </div>
  )
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="fid-note">
      <h3 className="fid-note__title">{title}</h3>
      <p className="fid-caption">{children}</p>
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────── */

export default function FidelityScroll() {
  return (
    <CaseStudyShell
      outline={outlineItems}
      title="Incident Supervision Workbench"
      tags={['Fidelity Investments']}
      description="I redesigned how managers at Fidelity get from a flagged incident to a supervision review, taking the path from 7 clicks to 3. Screens are simplified recreations; the original interfaces are confidential."
      topMedia={
        <img
          src="/fidelity/casestudy-thumbnail.png"
          alt="Redesigned Supervisory Workstation showing the incident overview"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      }
      meta={[
        { label: 'My Role', value: 'Sole UX Designer' },
        { label: 'Team', value: 'Product Manager, Business Analysts, Engineering' },
        { label: 'Duration', value: '6 weeks (2023)' },
      ]}
    >
      <Section id="problem" label="Problem">
        <Beat
          header="Starting one review took 7 clicks."
          body="When an incident is flagged, a manager finds the associate responsible and starts a supervision review. This is that path in the old tool, with one manager in between."
        >
          <ClickWalkthrough />
        </Beat>
      </Section>

      <Section id="cost" label="Cost">
        <Beat
          header="Reaching a review took 5 to 7 minutes, before the review began."
          body="The time went on opening screens, closing modals and scrolling to find a name."
        >
          <div className="fid-stats">
            <Stat value="5–7 min" label="to reach Start review, timed with analysts and internal testers" />
            <Stat value="~4,000" label="managers and Supervisory Principals using the tool" />
            <Stat value="4,000+ hours" label="a year spent reaching reviews, estimated" />
          </div>
          <p className="fid-caption">
            The number of users is approximate. The yearly figure assumes each of them starts one review a month.
          </p>
        </Beat>

        <Beat
          header="Every level of managers added another modal."
          body="The most senior people had the longest path. The tool was being rebuilt, and keeping this path would have carried it into the replacement."
        >
          <LevelGrowth />
        </Beat>
      </Section>

      <Section id="cause" label="Cause">
        <Beat
          header="The tool linked each incident to a manager, so users had to find the associate themselves."
          body="I watched managers, analysts and the product owner walk through the tool, then requested database access. Each screen matched one step in the data."
        >
          <LinkDiagram />
        </Beat>
      </Section>

      <Section id="decisions" label="Decisions">
        <Beat
          header="First, I proposed showing the associate as soon as an incident was selected."
        >
          <Clip
            src="/fidelity/exploration.mp4"
            poster="/fidelity/exploration-poster.webp"
            label="First concept: selecting an incident lists the associates responsible, each with a Start review button"
          />
          <div className="fid-notes fid-notes--two">
            <Note title="The report has to name the managers">
              The developer pointed out that a supervision report records who was accountable.
            </Note>
            <Note title="One click could load hundreds of rows">
              I realized a senior user&rsquo;s first click would slow PowerApps, the platform the tool was moving to.
            </Note>
          </div>
        </Beat>

        <Beat
          header="Then I put the associate, their managers and Start Review in one row."
          body="The chain of managers moved from the clicks into the query."
        >
          <ZoomableImage
            src="/fidelity/final-screen.webp"
            alt="Final design: a filtered table where each row shows severity, incident, associate, reporting manager, manager, monthly counts and a Start Review button"
            style={{ display: 'block', width: '100%' }}
          />
          <div className="fid-notes">
            <Note title="Managers are columns">The report keeps its record of who was accountable.</Note>
            <Note title="Start Review is in the row">Users no longer copy an ID and search for it.</Note>
            <Note title="Filters limit the rows">Users change manager or incident on the same page.</Note>
          </div>
        </Beat>
      </Section>

      <Section id="testing" label="Testing">
        <Beat
          header="3 of 5 participants didn't realize they could select another row."
          body="I replaced the preselected row with an instruction. It added one click, from 2 to 3, and avoided the development a tooltip needed."
        >
          <div className="fid-pair">
            <figure>
              <ZoomableImage
                src="/fidelity/testing-before.webp"
                alt="First version: the first incident is already selected and its details fill the right panel"
                style={{ display: 'block', width: '100%' }}
              />
              <figcaption>
                <p className="fid-note__title">First version</p>
                <p className="fid-caption">The first row was already selected.</p>
              </figcaption>
            </figure>
            <figure>
              <ZoomableImage
                src="/fidelity/testing-after.webp"
                alt="Revised version: no incident is selected and the right panel says to click on a table row to see details"
                style={{ display: 'block', width: '100%' }}
              />
              <figcaption>
                <p className="fid-note__title">Revised version</p>
                <p className="fid-caption">The panel says &ldquo;Click on a table row to see details.&rdquo; All 5 participants completed the task.</p>
              </figcaption>
            </figure>
          </div>
        </Beat>
      </Section>

      <Section id="outcome" label="Outcome">
        <Beat
          header="7 clicks became 3, and the path stays the same length at every level of supervision."
          body="In prototype testing, reaching a review took about 2 minutes. I measured up to Start Review because the review itself takes longer for some incidents than others."
        >
          <PathComparison />
        </Beat>
      </Section>

      <Section id="reflection" label="Reflection">
        <Beat
          header="I would measure the cost before designing."
          body="I chose this problem from walkthroughs, with little user data. I would now ask how often managers start a review, how long it takes them, and whether the path had ever caused a mistake."
        />
        <Beat
          header="Proposing to remove the managers is what surfaced the constraints."
          body="Checking that idea against the data and the platform revealed both the reporting requirement and the load cost. Neither would have come up if I had designed around the existing structure."
        />
      </Section>
    </CaseStudyShell>
  )
}
