import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'

/*
 * Shared media card shell — the visual language used across ProjectCard on
 * Home, LabCard on Lab, and the identity card on About. Outer shell has a
 * 12px radius, small 4px padding, and --color-surface-card background. The
 * hair border sits on the INNER surface (not the outer), so the frame reads
 * as a thin ring around a bordered inner rectangle. Inner surface uses
 * --color-surface-main and matching radius.
 *
 * Purpose is layout consistency only — the caller controls what fills the
 * inner surface and what sits above/below/inside relative to it. See
 * notes/card-redesign-brief.md for the visual spec + annotated wireframes.
 */

interface MediaCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Content that fills the inner (bordered) surface — image, avatar, placeholder. */
  children: ReactNode
  /**
   * Optional content that renders after the inner surface, still inside the outer shell.
   * Sits on the outer's --color-surface-card background and shares the shell's 8px
   * padding on all sides. Used by the About identity card to place name row + social
   * links below the avatar without adding another bordered inner surface.
   */
  contentAfter?: ReactNode
  /** Additional style overrides for the outer shell (e.g. flex layout when the card is a grid item). */
  style?: CSSProperties
  /** Additional style overrides for the inner surface (e.g. aspect-ratio, min-height for the thumbnail slot). */
  innerStyle?: CSSProperties
  /** Extra class names on the outer shell. */
  className?: string
}

const OUTER_PADDING = '8px'

export default function MediaCard({ children, contentAfter, style, innerStyle, className, ...props }: MediaCardProps) {
  return (
    <div
      {...props}
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        /* 8px gap between inner surface and contentAfter (only visible when
           contentAfter is set — otherwise the inner takes the full outer). */
        gap: 'var(--space-2)',
        background: 'var(--color-surface-card)',
        borderRadius: 'var(--radius-media-card)',
        padding: OUTER_PADDING,
        transition: 'var(--transition-theme)',
        ...style,
      }}
    >
      <div
        style={{
          flex: contentAfter ? 'none' : 1,
          background: 'var(--color-surface-main)',
          border: '0.6px solid var(--color-border-hair)',
          borderRadius: 'var(--radius-media-card)',
          overflow: 'hidden',
          transition: 'var(--transition-theme)',
          ...innerStyle,
        }}
      >
        {children}
      </div>
      {contentAfter}
    </div>
  )
}
