import { useEffect, useRef, useState } from 'react'

interface OutlineItem {
  id: string
  label: string
}

interface OutlineProps {
  items: OutlineItem[]
}

export default function Outline({ items }: OutlineProps) {
  const [active, setActive] = useState(items[0]?.id ?? '')
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ids = items.map(i => i.id)
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    )
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  useEffect(() => {
    const el = document.getElementById(active)
    if (!el) return
    el.setAttribute('data-section-active', 'true')
    return () => el.removeAttribute('data-section-active')
  }, [active])

  return (
    <nav
      ref={navRef}
      className="outline-nav"
    >
      {items.map(item => {
        const on = active === item.id
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`outline-item${on ? ' outline-item--active' : ''}`}
            onClick={e => {
              e.preventDefault()
              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            {item.label}
          </a>
        )
      })}
    </nav>
  )
}
