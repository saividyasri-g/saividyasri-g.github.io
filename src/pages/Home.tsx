import Footer from '../components/ui/Footer'
import TopBar from '../components/layout/TopBar'
import IntroColumn from '../components/index/IntroColumn'
import ProjectCard from '../components/index/ProjectCard'
import PageEntry from '../components/motion/PageEntry'
import Reveal from '../components/motion/Reveal'
import { gridProjects } from '../content/projects'

/**
 * Work index.
 *
 * Full-width, edge-to-edge — this page and Lab are the only two that are.
 * Content pages (case studies, About) stay measure-bound; running prose
 * across 1800px is a bad read. See VISUAL-LANGUAGE-SPEC.md §1.
 *
 * Geometry, all locked:
 *   edge inset 24 · intro column 280 · gap 64 · gutter 24 · row gap 40
 *   max width 1800, centred above that · ALIGNED rows, not masonry
 *
 * Below ~1000px the intro stacks above the grid and the grid goes to one
 * column. Breakpoint styles live in index.css — inline styles can't carry
 * media queries.
 */

export default function Home() {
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
        <div
          style={{
            maxWidth: '1800px',
            margin: '0 auto',
            padding: '0 var(--page-inset) var(--page-inset)',
          }}
        >
          <div className="index-layout">
            <div className="index-intro">
              <PageEntry>
                <h1 className="sr-only">Sai Vidyasri Giridharan {'—'} Product Designer</h1>
                <IntroColumn />
              </PageEntry>
            </div>

            <div className="index-grid">
              {gridProjects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.07}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
