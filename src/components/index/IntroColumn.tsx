import type { ReactNode } from 'react'

const DEFAULT_TITLE = 'Sai Vidyasri Giridharan'

const DEFAULT_DESCRIPTION: string =
  'Product designer transforming data-heavy tools to be easy to act on ' +
  'and structure complex workflows for efficiency.'

interface IntroColumnProps {
  title?: string
  description?: ReactNode
}

export default function IntroColumn({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}: IntroColumnProps = {}) {
  return (
    <div
      style={{
        fontSize: 'var(--text-sm)',
        lineHeight: 'var(--leading-small)',
        letterSpacing: 'var(--tracking-small)',
      }}
    >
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
        {title}
      </h1>

      <div
        style={{
          margin: 0,
          color: 'var(--color-text-meta)',
          transition: 'var(--transition-theme)',
        }}
      >
        {description}
      </div>
    </div>
  )
}
