import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  captionParts,
  isClickable,
  thumbnailSrc,
  type Project,
} from '../../content/projects'

/**
 * One project on the Work grid: thumbnail, then caption beneath it.
 *
 * Thumbnail — the media IS the card. There is no container behind it and no
 * gradient. 16:9, --radius-md, 1px hairline. See VISUAL-LANGUAGE-SPEC.md §3.
 *
 * Caption — ONE size, ONE weight, three colour steps:
 *   title (text-title) · separator (text-faint) · status + year (text-meta)
 * Do not bold the title or shrink the metadata; colour carries the whole
 * hierarchy, and that restraint is what keeps captions quiet under the work.
 *
 * A project whose listing is 'unlinked' renders identically but is not a
 * link — that's how in-flight work appears without faking a finished page.
 */

type Props = { project: Project }

const mediaStyle = (hovered: boolean) => ({
  display: 'block',
  width: '100%',
  aspectRatio: '16 / 9',
  objectFit: 'cover' as const,
  objectPosition: 'top left',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--color-border-hair)',
  background: 'var(--color-surface-card)',
  transition: `border-color var(--duration-hover) var(--ease-standard)`,
  borderColor: hovered
    ? 'var(--color-border-hair-hover)'
    : 'var(--color-border-hair)',
})

/**
 * Honours prefers-reduced-motion. Thumbnails autoplay by default, so this
 * is an accessibility requirement, not a nicety — some of the design orgs
 * this portfolio targets will check it. The poster frames exist anyway and
 * double as the fallback for slow connections and failed video loads.
 */
function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function Thumbnail({ project, hovered }: { project: Project; hovered: boolean }) {
  const src = thumbnailSrc(project)
  const reduced = useReducedMotion()
  const poster = `/${project.slug}/poster.webp`

  if (project.media === 'video') {
    // Reduced motion: show the poster as a still image, never load the video.
    if (reduced) {
      return (
        <img
          src={poster}
          alt={`${project.title} — interface`}
          loading="lazy"
          decoding="async"
          style={mediaStyle(hovered)}
        />
      )
    }

    return (
      <video
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={`${project.title} — interface preview`}
        style={mediaStyle(hovered)}
      />
    )
  }

  return (
    <img
      src={src}
      alt={`${project.title} — interface`}
      loading="lazy"
      decoding="async"
      style={mediaStyle(hovered)}
    />
  )
}

function Caption({ project, hovered }: { project: Project; hovered: boolean }) {
  const { title, separator, meta } = captionParts(project)

  return (
    <div
      style={{
        marginTop: 'var(--space-3)',
        fontSize: 'var(--text-sm)',
        fontWeight: 400,
        lineHeight: 'var(--leading-flat)',
        letterSpacing: 'var(--tracking-small)',
      }}
    >
      <span
        style={{
          color: hovered ? 'var(--color-accent)' : 'var(--color-text-title)',
          transition: `color var(--duration-hover) var(--ease-standard)`,
        }}
      >
        {title}
      </span>{' '}
      <span style={{ color: 'var(--color-text-faint)' }}>{separator}</span>{' '}
      <span style={{ color: 'var(--color-text-meta)' }}>{meta}</span>
    </div>
  )
}

export default function ProjectCard({ project }: Props) {
  const [hovered, setHovered] = useState(false)

  const body = (
    <>
      <Thumbnail project={project} hovered={hovered} />
      <Caption project={project} hovered={hovered} />
    </>
  )

  if (!isClickable(project)) {
    return <div>{body}</div>
  }

  return (
    <Link
      to={`/${project.slug}`}
      style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {body}
    </Link>
  )
}
