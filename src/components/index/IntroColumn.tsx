/**
 * Pinned left column: logo, name, one-line positioning. Nothing else.
 *
 * ONE TYPE SIZE THROUGHOUT. The name is set at body size, not enlarged —
 * the only difference between it and the positioning line is colour.
 * See VISUAL-LANGUAGE-SPEC.md §1. Shrinking the name is what makes the
 * left column recede so the thumbnails dominate; don't scale it back up.
 *
 * The logo is the only element in this column with visual size.
 */

const NAME = 'Sai Vidyasri Giridharan'

const POSITIONING =
  'Product designer transforming data-heavy tools to be easy to act on ' +
  'and structure complex workflows for efficiency.'

export default function IntroColumn() {
  return (
    <div
      style={{
        fontSize: 'var(--text-sm)',
        lineHeight: 'var(--leading-small)',
        letterSpacing: 'var(--tracking-small)',
      }}
    >
      <img
        src="/logo.svg"
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
        style={{ display: 'block', marginBottom: 'var(--space-5)' }}
      />

      <h1
        style={{
          margin: '0 0 var(--space-2)',
          fontSize: 'inherit',
          fontWeight: 400,
          lineHeight: 'inherit',
          color: 'var(--color-text-title)',
          transition: 'var(--transition-theme)',
        }}
      >
        {NAME}
      </h1>

      <p
        style={{
          margin: 0,
          color: 'var(--color-text-meta)',
          transition: 'var(--transition-theme)',
        }}
      >
        {POSITIONING}
      </p>
    </div>
  )
}
