import { Fragment, useEffect, useRef, useState } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion'

/* ── 7-click walkthrough ──────────────────────────────── */

/** `at` is the second in before-flow.mp4 where the click lands. */
const OLD_PATH = [
  { at: 1.1, label: 'Open the incident' },
  { at: 3.0, label: 'Open the manager' },
  { at: 4.3, label: 'Copy the associate ID' },
  { at: 7.3, label: 'Close the modal' },
  { at: 8.7, label: 'Click into search, paste the ID' },
  { at: 11.0, label: 'Click Go' },
  { at: 12.9, label: 'Click Start review' },
]

const NEW_PATH = ['Select the incident', 'Select the manager', 'Click Start Review']

/** The recording of the old tool with its seven clicks listed beside it. The
 *  list is complete without playback; the video only moves the highlight. */
export function ClickWalkthrough() {
  const reduced = useReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const userPaused = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (reduced) {
      video.pause()
      return
    }
    if (typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) void video.play()?.catch(() => undefined)
        else video.pause()
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [reduced])

  function onTimeUpdate() {
    const t = videoRef.current?.currentTime ?? 0
    setStep(OLD_PATH.reduce((current, s, i) => (t >= s.at ? i : current), -1))
  }

  function toggle() {
    const video = videoRef.current
    if (!video) return
    userPaused.current = !video.paused
    if (video.paused) void video.play()?.catch(() => undefined)
    else video.pause()
  }

  function jumpTo(index: number) {
    const video = videoRef.current
    if (!video) return
    video.currentTime = OLD_PATH[index].at
    setStep(index)
  }

  return (
    <figure className="fid-walk">
      <div className="fid-walk__media">
        <video
          ref={videoRef}
          src="/fidelity/before-flow.mp4"
          poster="/fidelity/before-flow-poster.webp"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Recreation of the old tool: seven clicks from a flagged incident to the Start review button"
          onTimeUpdate={onTimeUpdate}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button type="button" className="fid-walk__toggle" onClick={toggle}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <ol className="fid-walk__steps">
        {OLD_PATH.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              className={`fid-walk__step${i <= step ? ' fid-walk__step--done' : ''}`}
              aria-current={i === step ? 'step' : undefined}
              onClick={() => jumpTo(i)}
            >
              <span className="fid-dot" aria-hidden="true">{i + 1}</span>
              {s.label}
            </button>
          </li>
        ))}
      </ol>
    </figure>
  )
}

/* ── Screens grow with levels ─────────────────────────── */

const LEVELS = [1, 2, 3]

export function LevelGrowth() {
  return (
    <ul className="fid-levels">
      {LEVELS.map(n => (
        <li key={n} className="fid-levels__item">
          <div className="fid-levels__stage" aria-hidden="true">
            <div className="fid-window" />
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className={`fid-modal fid-modal--${i + 1}`} />
            ))}
          </div>
          <p className="fid-levels__count">{n} {n === 1 ? 'modal' : 'modals'}</p>
          <p className="fid-caption">
            {n} {n === 1 ? 'manager' : 'managers'} between the user and the associate
          </p>
        </li>
      ))}
    </ul>
  )
}

/* ── How incidents were linked ────────────────────────── */

export function LinkDiagram() {
  return (
    <div className="fid-links">
      <LinkRow label="What users needed" nodes={['Incident', 'Associate']} />
      <LinkRow label="What the tool gave them" nodes={['Incident', 'Manager', 'Next manager', 'Associate']} />
    </div>
  )
}

function LinkRow({ label, nodes }: { label: string; nodes: string[] }) {
  return (
    <div className="fid-links__row">
      <p className="fid-links__label">{label}</p>
      <ol className="fid-links__nodes">
        {nodes.map((node, i) => {
          const isEnd = i === 0 || i === nodes.length - 1
          return (
            <Fragment key={node}>
              {i > 0 && <li className="fid-links__arrow" aria-hidden="true">→</li>}
              <li className={`fid-node${isEnd ? '' : ' fid-node--extra'}`}>{node}</li>
            </Fragment>
          )
        })}
      </ol>
    </div>
  )
}

/* ── Before and after paths ───────────────────────────── */

export function PathComparison() {
  return (
    <div className="fid-paths">
      <PathRow title="Before" count={OLD_PATH.length} steps={OLD_PATH.map(s => s.label)} />
      <PathRow title="After" count={NEW_PATH.length} steps={NEW_PATH} after />
    </div>
  )
}

interface PathRowProps {
  title: string
  count: number
  steps: string[]
  after?: boolean
}

function PathRow({ title, count, steps, after = false }: PathRowProps) {
  return (
    <div className={`fid-paths__row${after ? ' fid-paths__row--after' : ''}`}>
      <p className="fid-paths__count">
        <span className="fid-paths__title">{title}</span>
        {count} clicks
      </p>
      <ol className="fid-paths__steps">
        {steps.map((s, i) => (
          <li key={s}>
            <span className="fid-dot" aria-hidden="true">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/* ── Looping clip that honours reduced motion ─────────── */

export function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const reduced = useReducedMotion()
  return (
    <video
      key={reduced ? 'still' : 'loop'}
      className="fid-media"
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay={!reduced}
      controls
      loop
      muted
      playsInline
      preload="metadata"
    />
  )
}
