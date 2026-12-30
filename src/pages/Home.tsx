import { useState, type ReactNode } from 'react'
import TopBar from '../components/layout/TopBar'
import Modal from '../components/ui/Modal'
import MediaCard from '../components/ui/MediaCard'
import Footer from '../components/ui/Footer'
import { eyebrowStyle, pStyle, h2Style, Carousel } from '../components/case-study'

const hydroportSlides = Array.from({ length: 8 }, (_, i) => ({
  src: `/Hydroport/h-${i + 1}.png`,
  alt: `HydroPort concept visual ${i + 1}`,
}))

interface Project {
  tags: string[]
  title: string
  desc: string
  imgAlt: string
  img: string | null
  /** Optional looping video used as the default thumbnail (replaces `img` at rest).
   *  Fills the card the same way `imgHover` does; used together with `imgHover`
   *  to crossfade from a looping video to a still on hover. */
  imgVideo?: string
  /** Optional second thumbnail — corner-tile variant crossfades from `img`/`imgVideo`
   *  to `imgHover` on hover (Figma-style smart animate between two frames). */
  imgHover?: string
  href: string
  comingSoon?: boolean
  /** Fill-variant only: pad and object-fit: contain instead of cover — for icons/diagrams that shouldn't bleed to the edges. Ignored by the corner-tile variant. */
  imgContained?: boolean
  /** When present, clicking the card opens a modal with this content instead of navigating — for projects with no dedicated case-study page yet. */
  modalContent?: ReactNode
}

const projects: Project[] = [
  {
    tags: ['B2B', 'SaaS', 'Shipped • 2023'],
    title: 'Vehicle Service Management Tool',
    desc: 'Dashboard and workshop floor visualisation tool for Service Managers to manage vehicle service operations efficiently.',
    img: '/hmc/thumbnail/hmc-thumbnail-default.png',
    imgVideo: '/hmc/thumbnail/hmc-thumbnail.mp4',
    imgAlt: 'Service manager dashboard on tablet and mobile',
    href: '#/hmc',
  },
  {
    tags: ['Enterprise', 'Compliance','Shipped • 2024'],
    title: 'Incident Supervision Workbench',
    desc: 'Redesigned how managers at Fidelity Investments find the associate responsible for a compliance incident and file a supervision report.',
    img: '/fidelity/thumbnail.png',
    imgVideo: '/fidelity/fid-thumbnail.mp4',
    imgAlt: 'Fidelity compliance system redesign — dashboard overview',
    href: '#/fidelity',
  },
  {
    tags: ['Product Strategy', 'B2B2C', 'Shipped • 2025'],
    title: 'Marketplace Onboarding & Activation',
    desc: 'Redesigned onboarding around early value delivery, reducing signup drop-off from 71.6% to 34%',
    img: '/marketplace/tbm.png',
    imgVideo: '/marketplace/tbm-thumbnail.mp4',
    imgAlt: 'Marketplace supplier activation flow',
    href: '#/marketplace',
  },
  /* MyVillage — hidden until ready to publish. Route still accessible at /myvillage. */
  // {
  //   tags: [‘Product Strategy’, ‘Design’, ‘Shipped · 2026’],
  //   title: ‘MyVillage’,
  //   desc: ‘A free, open-source neighborhood app for giving away and finding outgrown children\’s items. Research, design, build, and ship in under 40 hours.’,
  //   img: null,
  //   imgAlt: ‘MyVillage — bundle-to-listings app for outgrown children\’s items’,
  //   href: ‘#/myvillage’,
  // },
  /* Hidden for now — restore by un-commenting. */
  // {
  //   tags: ['Enterprise - SaaS', 'Shipped • 2023'],
  //   title: 'Multi-Stakeholder Workflows Integration',
  //   desc: 'Removed manual dependencies between Service Manager, Technician and Security Guard at vehicle service centres.',
  //   img: '/workflow-thumbnail.png',
  //   imgAlt: 'Multi-stakeholder service workflow across mobile screens',
  //   href: '#/multi-stakeholder',
  //   comingSoon: true,
  // },
]

/** School projects and self-directed concepts — shown in their own section below Work, using the same ProjectCard as the main grid.
 *  Temporarily hidden from render; kept here so restoring the section is a comment-flip rather than a re-write. */
const conceptProjects: Project[] = [
  {
    tags: ['Service Design', ' B2B Innovation Strategy'],
    title: 'HydroPort - Electrolyser Rental Service Model',
    desc: 'Moving a new alloy to market by innovating how green hydrogen plants get built and paid for.',
    img: '/Hydroport/Electrolyser-thumbnail.jpg',
    imgAlt: 'HydroPort — modular electrolyser rental model concept',
    href: '#',
    modalContent: (
      <>
        <h1
          style={{
            fontSize: 'var(--text-xl)',
            lineHeight: 1.1,
            fontWeight: 600,
            letterSpacing: '-0.025em',
            color: 'var(--color-text-title)',
            margin: '0 0 32px',
            transition: 'var(--transition-theme)',
          }}
        >
          HydroPort — Electrolyser Rental Service Model
        </h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-10)', marginBottom: 'var(--space-8)' }}>
          <div>
            <span style={eyebrowStyle}>Status</span>
            <p style={{ ...pStyle, margin: 0 }}>Proposal • Capstone with ATI • 2025</p>
          </div>
          <div>
            <span style={eyebrowStyle}>Team</span>
            <p style={{ ...pStyle, margin: 0 }}>Irene, Roy, Manasi, Jenny, Linda and Me</p>
          </div>
          <div>
            <span style={eyebrowStyle}>Skills</span>
            <p style={{ ...pStyle, margin: 0 }}>User Research, PESTLE Analysis, Value Opportunity Analysis, Competitor Research</p>
          </div>
        </div>
        <div style={{ margin: '24px 0' }}>
          <Carousel slides={hydroportSlides} autoPlayMs={4000} />
        </div>
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <span style={eyebrowStyle}>Problem overview</span>
          <h3 style={{ ...h2Style, fontSize: 'var(--text-sm)', margin: '0 0 8px' }}>
            ATI developed a novel nickel alloy and needed a route to market
          </h3>
          <p style={{ ...pStyle, margin: '0 0 20px' }}>
            ATI is a materials science company selling specialty alloys into aerospace, defense, energy, and medical markets. They developed a nickel alloy that replaces Ni-201 in green hydrogen electrolysis at 20% lower cost and half the lead time. The brief was to commercialise it.
          </p>
          <h3 style={{ ...h2Style, fontSize: 'var(--text-sm)', margin: '0 0 8px' }}>
            Plant economics hold back green hydrogen production
          </h3>
          <p style={{ ...pStyle, margin: 0 }}>
            The alloy sells in volume only if green hydrogen production grows. We interviewed the U.S. Department of Energy to find out what constrains that growth. A green hydrogen plant costs millions to build, takes years to construct, and runs at fixed capacity once it exists, so a buyer who wants to try green hydrogen has to commit capital to a permanent plant before producing anything.
          </p>
        </div>
        <div>
          <span style={eyebrowStyle}>Solution</span>
          <h3 style={{ ...h2Style, fontSize: 'var(--text-sm)', margin: '0 0 8px' }}>
            HydroPort rents a trailer-mounted electrolyser by the month
          </h3>
          <p style={{ ...pStyle, margin: '0 0 20px' }}>
            We worked with ATI as a team of designers and engineers to change what a buyer commits to. HydroPort puts a 1 MW electrolyser on a trailer, delivers it to the buyer's site, and rents it at $8,600 per month. Buyers add capacity by renting more units and stop without stranding capital. ATI does not build electrolysers, so the model runs through a venture with electrolyser manufacturers: ATI supplies the alloy, manufacturers build the units, and the venture rents them.
          </p>
          <h3 style={{ ...h2Style, fontSize: 'var(--text-sm)', margin: '0 0 8px' }}>
            Replacing the plates every three years turns a one-time alloy sale into recurring demand
          </h3>
          <p style={{ ...pStyle, margin: 0 }}>
            We modeled the unit economics to check the model held. The rental price clears a 25% margin over operating cost, and the largest cost line is plate replacement, which is where ATI's alloy goes. That cycle is the reason the model works for ATI specifically.
          </p>
        </div>
      </>
    ),
  },
]

interface CardProps {
  project: Project
  dimmed: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onOpenModal: (project: Project) => void
  /** 'corner' = bottom-right anchored tile that scales on hover (Work grid).
      'fill' = image fills the top band, centered, with a subtle CSS hover zoom (Other Projects & Concepts). */
  thumbVariant?: 'corner' | 'fill'
}

function ProjectCard({ project, dimmed, onMouseEnter, onMouseLeave, onOpenModal, thumbVariant = 'corner' }: CardProps) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, fromRight: false, fromBottom: false })

  const hasModal = !!project.modalContent
  const isClickable = hasModal || (!project.comingSoon && project.href !== '#')
  const activate = () => {
    if (hasModal) onOpenModal(project)
    else if (isClickable) window.location.hash = project.href.replace('#', '')
  }

  return (
    <div
      className="project-card"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        /* 8px gap between the MediaCard (thumbnail) and the text region below,
           matching the annotated spec shared with LabCard. */
        gap: 'var(--space-4)',
        cursor: isClickable ? 'pointer' : 'default',
        opacity: dimmed ? 0.45 : 1,
        transition: 'opacity 0.3s ease-out',
      }}
      onClick={activate}
      role={isClickable ? (hasModal ? 'button' : 'link') : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={e => { if (isClickable && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); activate() } }}
      aria-label={hasModal ? `View project: ${project.title}` : project.comingSoon ? `${project.title} — coming soon` : `View case study: ${project.title}`}
      onMouseEnter={() => { setIsHovered(true); onMouseEnter() }}
      onMouseLeave={() => { setIsHovered(false); onMouseLeave() }}
      onMouseMove={e => {
        if (!project.comingSoon && !isClickable) return
        const rect = e.currentTarget.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        setCursorPos({ x, y, fromRight: x > rect.width / 2, fromBottom: y > rect.height / 2 })
      }}
    >
      {isHovered && (project.comingSoon || isClickable) && (
        <span
          aria-hidden
          style={{
            position: 'absolute',
            left: cursorPos.x,
            top: cursorPos.y,
            transform: `translate(${cursorPos.fromRight ? 'calc(-100% - 14px)' : '14px'}, ${cursorPos.fromBottom ? 'calc(-100% - 14px)' : '14px'})`,
            zIndex: 2,
            pointerEvents: 'none',
            background: project.comingSoon ? 'var(--color-text-title)' : 'var(--color-accent)',
            color: project.comingSoon ? 'var(--color-surface-page)' : '#fff',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.01em',
            padding: '6px 10px',
            borderRadius: 'var(--radius-full)',
            whiteSpace: 'nowrap',
          }}
        >
          {project.comingSoon ? 'Coming soon' : 'View case study'}
        </span>
      )}
      {/* MediaCard shell + thumbnail. The MediaCard renders the outer 4px frame
          + 12px radius + hair border; the inner surface hosts the thumbnail
          with its own aspect-ratio and overflow clipping. */}
      <MediaCard innerStyle={{ position: 'relative', aspectRatio: '16 / 10' }}>
        <div
          className="card-thumb-wrap"
          style={{
            position: 'absolute',
            inset: 0,
            transition: 'var(--transition-theme)',
          }}
          role="img"
          aria-label={project.imgAlt || undefined}
        >
          {!project.img && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  letterSpacing: '.14em',
                  textTransform: 'uppercase' as const,
                  color: 'var(--color-text-eyebrow)',
                  transition: 'var(--transition-theme)',
                }}
              >
                {project.comingSoon ? 'Coming soon' : 'Case study'}
              </span>
            </div>
          )}

          {project.img && thumbVariant === 'corner' && !project.imgHover && !project.imgVideo && (
            /* Corner-tile pattern: image is pinned flush to the bottom-right of the inner
               surface and scales up from its bottom-right origin on hover — growth extends
               toward the top-left while the anchor stays pinned inside the wrap, so the
               tile never appears to detach from the card edge. */
            <img
              src={project.img}
              alt={project.imgAlt}
              className="card-thumb"
              onLoad={() => setImgLoaded(true)}
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: '62%',
                height: '82%',
                objectFit: 'cover',
                objectPosition: 'top left',
                opacity: imgLoaded ? 1 : 0,
                transform: isHovered ? 'scale(1.2)' : 'scale(1)',
                transformOrigin: 'bottom right',
                transition: 'opacity 0.5s ease-out, transform 0.6s var(--ease-standard)',
              }}
            />
          )}

          {thumbVariant === 'corner' && (project.imgHover || project.imgVideo) && (
            /* Smart-animate variant: default (image or looping video) fills the inner
               surface; hover crossfades to `imgHover` still. Video keeps looping in
               the background regardless of hover state. */
            <>
              {project.imgVideo ? (
                <video
                  src={project.imgVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  onLoadedData={() => setImgLoaded(true)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    opacity: imgLoaded ? (project.imgHover && isHovered ? 0 : 1) : 0,
                    transition: 'opacity 0.35s ease-out',
                  }}
                />
              ) : (
                project.img && (
                  <img
                    src={project.img}
                    alt={project.imgAlt}
                    className="card-thumb"
                    onLoad={() => setImgLoaded(true)}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      opacity: imgLoaded ? (isHovered ? 0 : 1) : 0,
                      transition: 'opacity 0.35s ease-out',
                    }}
                  />
                )
              )}
              {project.imgHover && (
                <img
                  src={project.imgHover}
                  alt=""
                  aria-hidden
                  className="card-thumb"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    opacity: isHovered ? 1 : 0,
                    transition: 'opacity 0.35s ease-out',
                  }}
                />
              )}
            </>
          )}

          {project.img && thumbVariant === 'fill' && (
            /* Fill pattern: image fills the inner surface (or sits contained with padding for
               icon-style thumbs). Hover zoom is handled by the shared .card-thumb CSS rule. */
            <img
              src={project.img}
              alt={project.imgAlt}
              className="card-thumb"
              onLoad={() => setImgLoaded(true)}
              style={{
                position: 'absolute',
                inset: project.imgContained ? 'var(--space-5)' : 0,
                width: project.imgContained ? 'calc(100% - 2 * var(--space-5))' : '100%',
                height: project.imgContained ? 'calc(100% - 2 * var(--space-5))' : '100%',
                objectFit: project.imgContained ? 'contain' : 'cover',
                opacity: imgLoaded ? 1 : 0,
                transition: 'opacity 0.5s ease-out, transform 0.55s var(--ease-standard)',
              }}
            />
          )}
        </div>
      </MediaCard>

      {/* Text region below the card. 2-column grid on desktop: title + tags on the left,
          description on the right; 40px column gap per the annotated spec. On mobile
          (≤768px) collapses to a single column so title → tags → description stack
          vertically — see .project-card-text in index.css. 8px inline padding on the
          row matches the LabCard treatment. */}
      <div
        className="project-card-text"
        style={{
          display: 'grid',
          gridTemplateColumns: '0.8fr 1.2fr',
          columnGap: 'var(--space-5)',
          padding: '0 var(--space-2)',
          /* Baseline alignment so the title's first line and the description's
             first line share a baseline across the two columns, regardless of
             their different font-size / line-height. The left column is a
             flex-column with space-between (title top, tags bottom); since the
             description is typically taller than the title + tags stack, the
             row height matches the description and the tags' bottom edge lines
             up with the description's bottom edge as well. */
          alignItems: 'baseline',
        }}
      >
        {/* Title (22.4px line-box via 16 × 1.4) sits directly above the tag row
            (22.4px line-box via 12 × 1.87). With zero gap between them and grid
            `align-items: baseline` handling the first-line baseline pairing,
            the tags land exactly one description-line-height below the title
            baseline — i.e. on the description's second-line baseline. */}
        <div>
          <h3 style={cardTitleStyle}>{project.title}</h3>
          {/* 1px nudge compensates for the font-metric baseline offset between
              the 16px title and the 12px tags at the same line-box height —
              small fonts sit ~1px higher within an equal line-box. Once
              `text-box-trim: trim-both cap alphabetic` (Chrome 133+, Safari 18.4+)
              is broadly supported, replace this nudge with that on all three
              text nodes. */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginTop: '2px' }}>
            {project.tags.map(tag => (
              <span
                key={tag}
                className="card-tag"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-text-eyebrow)',
                  lineHeight: 1.87,
                  fontWeight: 400,
                  letterSpacing: '.08em',
                  textTransform: 'uppercase' as const,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        {project.desc && (
          <p style={cardDescStyle}>{project.desc}</p>
        )}
      </div>
    </div>
  )
}

/* Shared text styles for the ProjectCard and LabCard text regions — 16px title
   and 14px light description per the card-redesign-brief spec. Kept inline
   here (not extracted to a component) since only two consumers exist. */
const cardTitleStyle: React.CSSProperties = {
  fontSize: 'var(--text-base)',
  fontWeight: 500,
  /* 16 × 1.4 = 22.4px line-box — matches description (14 × 1.6) and tags
     (12 × 1.87) so the three columns' text baselines line up on a shared
     grid when combined with `align-items: baseline` in .project-card-text. */
  lineHeight: 1.4,
  letterSpacing: 0,
  color: 'var(--color-text-title)',
  margin: 0,
  transition: 'var(--transition-theme)',
}

const cardDescStyle: React.CSSProperties = {
  fontSize: 'var(--text-sm)',
  fontWeight: 400,
  lineHeight: 1.6,
  color: 'var(--color-text-secondary)',
  margin: 0,
  transition: 'var(--transition-theme)',
}

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [conceptHoveredIndex, setConceptHoveredIndex] = useState<number | null>(null)
  const [modalProject, setModalProject] = useState<Project | null>(null)
  /* Concept-section state + data preserved for when the section is un-commented
     below. Referenced here so TS doesn't flag them as unused in the meantime. */
  void conceptProjects; void conceptHoveredIndex; void setConceptHoveredIndex;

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

        <header>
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
          Hi, I'm Sai Vidyasri Giridharan
          </h1>
        </header>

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
          I'm a data analyst turned Product designer.
        </p>
        <p
          style={{
            fontSize: 'var(--text-base)',
            lineHeight: 1.6,
            fontWeight: 400,
            color: 'var(--color-text-meta)',
            margin: 'var(--space-1) 0 0',
            transition: 'var(--transition-theme)',
          }}
        >
          I bring clarity to ambiguous, complex and data-dense problems.
        </p>

        <div className="project-card-grid project-card-grid--work" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 'var(--space-12)', marginTop: 'var(--space-16)' }}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              dimmed={hoveredIndex !== null && hoveredIndex !== i}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onOpenModal={setModalProject}
            />
          ))}
        </div>

        {/* "Other Projects & Concepts" section temporarily hidden — HydroPort is
            the only remaining card after moving AI Inference + Course Compass to
            Lab, and a single card in a 2-col grid reads sparse. Restore when a
            second concept card is ready. */}
        {/*
        <section style={{ marginTop: 'var(--space-16)' }}>
          <span
            style={{
              display: 'block',
              marginBottom: 'var(--space-6)',
              fontFamily: 'var(--font-eyebrow)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              letterSpacing: '.12em',
              textTransform: 'uppercase' as const,
              color: 'var(--color-text-eyebrow)',
              transition: 'var(--transition-theme)',
            }}
          >
            Other Projects & Concepts
          </span>
          <div className="project-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gridAutoRows: '1fr', gap: 'var(--space-6)' }}>
            {conceptProjects.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                dimmed={conceptHoveredIndex !== null && conceptHoveredIndex !== i}
                onMouseEnter={() => setConceptHoveredIndex(i)}
                onMouseLeave={() => setConceptHoveredIndex(null)}
                onOpenModal={setModalProject}
                thumbVariant="fill"
              />
            ))}
          </div>
        </section>
        */}
        <Footer />
      </div>

      <Modal open={!!modalProject} onClose={() => setModalProject(null)}>
        {modalProject?.modalContent}
      </Modal>
    </div>
  )
}
