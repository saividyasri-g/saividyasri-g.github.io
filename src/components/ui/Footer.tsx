export default function Footer() {
  return (
    <footer
      style={{
        position: 'fixed',
        inset: 'auto 0 0 0',
        zIndex: 0,
        height: 'var(--footer-height)',
        padding: '0 var(--page-inset)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-6)',
        background: 'var(--color-surface-page)',
        transition: 'var(--transition-theme)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-meta)',
          letterSpacing: '0.02em',
          transition: 'var(--transition-theme)',
        }}
      >
        Last updated: {__LAST_UPDATED__}
      </span>
      <span
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-meta)',
          letterSpacing: '0.02em',
          transition: 'var(--transition-theme)',
        }}
      >
        © Sai Vidyasri Giridharan
      </span>
    </footer>
  )
}
