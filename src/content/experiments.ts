export type Experiment = {
  slug: string
  title: string
  subtitle: string
  media:
    | { kind: 'image' | 'video'; src: string }
    | { kind: 'component'; component: string }
  href: string
}

export const experiments: Experiment[] = [
  {
    slug: 'course-compass',
    title: 'Course Compass',
    subtitle: 'AI-assisted course discovery concept',
    media: { kind: 'video', src: '/lab/course-compass.mp4' },
    href: '',
  },
  {
    slug: 'hologram',
    title: 'CSS Hologram',
    subtitle: 'Interactive CSS-layered effect',
    media: { kind: 'component', component: 'HoloAvatar' },
    href: '/experiments/hologram/index.html',
  },
  {
    slug: 'screenprint',
    title: 'Screen Print Effect',
    subtitle: 'Image processing experiment',
    media: { kind: 'video', src: '/lab/screenprint.mp4' },
    href: '/experiments/screenprint/index.html',
  },
  {
    slug: 'job-scraper',
    title: 'Job Scraper Agent',
    subtitle: 'Terminal-triggered agent',
    media: { kind: 'video', src: '/lab/job-scraper.mp4' },
    href: 'https://github.com/saividyasri-g/job-scraper',
  },
  {
    slug: 'comics',
    title: 'Comics & Zines',
    subtitle: 'Illustrations from childhood doodles',
    media: { kind: 'image', src: '/comic.jpeg' },
    href: 'https://www.instagram.com/imafartisttoo/',
  },
  {
    slug: 'painting',
    title: 'Painting',
    subtitle: 'Acrylic & watercolour',
    media: { kind: 'image', src: '/painting/IMG_7703.jpeg' },
    href: '',
  },
]
