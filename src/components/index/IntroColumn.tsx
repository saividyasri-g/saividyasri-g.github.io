export default function IntroColumn() {
  return (
    <div
      style={{
        fontSize: 'var(--text-base)',
        lineHeight: 'var(--leading-body)',
        letterSpacing: 'var(--tracking-body)',
      }}
    >
      <p
        style={{
          margin: 0,
          color: 'var(--color-text-meta)',
          transition: 'var(--transition-theme)',
        }}
      >
        I&rsquo;m{' '}
        <span
          style={{
            color: 'var(--color-text-title)',
            transition: 'var(--transition-theme)',
          }}
        >
          Sai Vidyasri Giridharan
        </span>
        , a data analyst turned product designer. I bring clarity to complex,
        data-dense problems.
        <br />
        Based in the San Francisco Bay Area.
      </p>

      <nav
        aria-label="Get in touch"
        className="intro-links"
        style={{
          color: 'var(--color-text-meta)',
          transition: 'var(--transition-theme)',
        }}
      >
        <span>Get in touch:</span>
        <a
          href="https://www.linkedin.com/in/sai-vidyasri-giridharan-a98270146/"
          target="_blank"
          rel="noopener noreferrer"
          className="intro-link"
        >
          LinkedIn
        </a>
        <a href="mailto:vidya1997@gmail.com" className="intro-link">
          Email
        </a>
        <a
          href="https://github.com/saividyasri-g"
          target="_blank"
          rel="noopener noreferrer"
          className="intro-link"
        >
          GitHub
        </a>
        <a
          href="https://www.instagram.com/imafartisttoo/"
          target="_blank"
          rel="noopener noreferrer"
          className="intro-link"
        >
          Instagram
        </a>
      </nav>
    </div>
  )
}
