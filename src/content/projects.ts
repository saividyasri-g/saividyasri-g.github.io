/**
 * PROJECT INDEX — single source of truth for the Work grid.
 *
 * The grid, captions, ordering and routes all read from here. Media paths
 * derive from `slug`, so they are never hand-written:
 *   video → /<slug>/preview.mp4
 *   image → /<slug>/thumb.webp
 *
 * Produce those with ./scripts/encode-media.sh — see BUILD-STEPS.md Phase 1.
 */

/** Caption text. Appears as `{title} / {status} {year}`. */
export type ProjectStatus =
  | 'Shipped'
  | 'Shipping'
  | 'Concept'
  | 'Contract'
  | 'In progress';

/**
 * How the project appears on the Work grid. One field, three states —
 * not two booleans, which would allow a meaningless "hidden and unlinked".
 *
 *   linked    card renders, is clickable — case study is written
 *   unlinked  card renders with its caption, is NOT clickable — work is
 *             real but the case study isn't written. Shows the work exists
 *             without faking a finished page.
 *   hidden    absent from the grid entirely
 *
 * Promotion path: hidden → unlinked → linked. Changing this one value is
 * the only edit needed; grid, caption and routing all derive from it.
 */
export type Listing = 'linked' | 'unlinked' | 'hidden';

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  year: number;
  /** Decides whether the thumbnail renders as <video> or <img>. */
  media: 'video' | 'image';
  listing: Listing;
  order: number;
};

export const projects: Project[] = [
  {
    slug: 'fidelity',
    title: 'Fidelity Investments',
    status: 'Shipped',
    year: 2024,
    media: 'video',
    listing: 'linked',
    order: 1,
  },
  {
    slug: 'marketplace',
    title: 'Builder Market',
    status: 'Shipped',
    year: 2025,
    media: 'video',
    listing: 'linked',
    order: 2,
  },
  {
    slug: 'hmc',
    title: 'Hero MotoCorp',
    status: 'Shipped',
    year: 2023,
    media: 'video',
    listing: 'linked',
    order: 3,
  },
  {
    // Hidden until the case study is written. To show it before then, set
    // listing to 'unlinked' — but it also needs public/myvillage/preview.mp4,
    // which doesn't exist in the repo yet.
    slug: 'myvillage',
    title: 'MyVillage',
    status: 'In progress',
    year: 2026,
    media: 'video',
    listing: 'hidden',
    order: 4,
  },
  {
    slug: 'multi-stakeholder',
    title: 'Hero MotoCorp',
    status: 'Shipped',
    year: 2023,
    media: 'video',
    listing: 'hidden',
    order: 5,
  },
];

/** Everything the public Work grid renders, in order. */
export const gridProjects = projects
  .filter((p) => p.listing !== 'hidden')
  .sort((a, b) => a.order - b.order);

export const isClickable = (p: Project): boolean => p.listing === 'linked';

export const thumbnailSrc = (p: Project): string =>
  p.media === 'video' ? `/${p.slug}/preview.mp4` : `/${p.slug}/thumb.webp`;

export const captionParts = (p: Project) => ({
  title: p.title,
  separator: '/',
  meta: `${p.status} ${p.year}`,
});
