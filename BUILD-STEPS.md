# Redesign — build steps

Work top to bottom. Each phase is shippable on its own.
Spec: `VISUAL-LANGUAGE-SPEC.md`. Open decisions: `ARCHITECTURE-DECISIONS.md`.

**Branch naming.** One branch per phase, prefixed `redesign/`:
`redesign/tokens` · `redesign/assets` · `redesign/index-page` · `redesign/routes`

---

## Phase 0 — Commit the foundation  ·  ~10 min

Already done, delivered as `portfolio-redesign.patch`. Apply on `redesign/tokens`:
radius collapsed to 3 values, tracking + leading tokens added, `--text-5xl`,
font request switched to the `400..600` variable range, 3 components moved off weight 700.

- [ ] `npx stylelint "src/**/*.css" && npx tsc --noEmit -p tsconfig.app.json && npx vitest run`
- [ ] Commit
- [ ] Open a PR against `main` (don't merge yet — nothing visible changes until Phase 3)

---

## Phase 1 — Assets  ·  ~1 hr

Nothing else can be judged until the grid has real thumbnails.

- [ ] For each project, find the crop box that removes device mockups and baked-in
      backgrounds. Open the source, note `x,y,w,h` in source pixels.
- [ ] Run the script per asset:
      ```
      ./scripts/encode-media.sh image <src> <slug> x,y,w,h
      ./scripts/encode-media.sh video <src> <slug> x,y,w,h
      ```
      Outputs `public/<slug>/thumb.webp` and `public/<slug>/preview.mp4` at 880px wide.
- [ ] Fidelity is done — use it as the reference for how tight to crop.
- [ ] Remaining: `hmc`, `multi-stakeholder`, `marketplace`.
- [ ] **Check:** every thumbnail is bare interface. No bezels, no baked gradients, no drop shadows.

Sizes to expect: ~30 KB images, ~70 KB video. Anything over 200 KB means the crop or the source is wrong.

---

## Phase 2 — Content model  ·  ~30 min

One file so the grid, captions and ordering all read from one place.

- [ ] Create `src/content/projects.ts`:
      ```ts
      export type Project = {
        slug: string
        title: string          // caption title
        status: 'Shipped' | 'Shipping' | 'Concept' | 'Contract' | 'In progress'
        year: number
        media: { kind: 'video' | 'image' }
        linked: boolean        // false = card renders, but isn't clickable
        order: number
        published: boolean
      }
      ```
- [ ] One entry per project. Media paths derive from `slug` — don't hand-write them.
- [ ] **Years are still unconfirmed.** Fill them in here; they appear in every caption.

---

## Phase 3 — Index page  ·  ~half day

The visible change. Build these four, then rewrite `Home.tsx`.

- [ ] `src/components/index/TopNav.tsx` — Work / Lab / About / Resume, horizontal, 15px,
      active state is **colour only** (`--color-accent`). No pill, no underline.
- [ ] `src/components/index/IntroColumn.tsx` — logo, name, one-line positioning.
      Everything 15px. Name is `--color-text-title`, positioning line is `--color-text-meta`.
- [ ] `src/components/index/Thumbnail.tsx` — `<video autoplay loop muted playsinline>`
      or `<img>` by `media.kind`. 16:9, `--radius-md`, 1px `--color-border-hair`.
- [ ] `src/components/index/Caption.tsx` — one line, one size, one weight:
      `{title}` · `/` · `{status} {year}` in title / faint / meta.
- [ ] Rewrite `src/pages/Home.tsx` (currently 583 lines) using the grid from the spec:
      edge 24 · intro 280 · gap 64 · gutter 24 · row gap 40 · max 1800 · aligned rows.
- [ ] **Check in a browser at 1440 before going further.** Reference: the prototype artifact.

Retire once Home no longer imports them: `FloatingNav`, `NavPill`, `LandingSidebar`,
`TopBar`, `Header`. Delete in a separate commit so it's easy to revert.

---

## Phase 4 — States  ·  ~1 hr

- [ ] Hover: caption title → `--color-accent`, `--duration-hover`, `--ease-standard`.
- [ ] `:focus-visible` on every card — accent ring, 2px offset. Tab through the page.
- [ ] `prefers-reduced-motion: reduce` → video shows its poster frame, no autoplay.
      **This is required, not optional.** Generate posters with `ffmpeg -ss 0 -frames:v 1`.
- [ ] Lazy-load everything below the fold.
- [ ] Breakpoints: below ~1000px the intro stacks above the grid and the grid goes single column.

---

## Phase 5 — Routes  ·  ~30 min

- [ ] Move case studies to `/work/<slug>`.
- [ ] Keep the old paths as redirects — `/fidelity`, `/hmc`, `/marketplace`,
      `/multi-stakeholder` are live and may be in applications you've already sent.
- [ ] Note: you're on `HashRouter`, so these are `/#/work/<slug>`.

---

## Phase 6 — Ship the index  ·  ~1 hr

- [ ] Merge to `main`. Pages deploys from `main` root — confirm the Vite build output lands there.
- [ ] Check the live site on a phone.
- [ ] **Stop here and leave case studies on the old template.** The index is what gets
      seen in a 2-minute screen. Shipping it beats a complete rebuild that isn't live.

---

## Phase 7 — Case studies  ·  later

- [ ] Apply the two width regimes: content pages are measure-bound, not full width.
- [ ] Theme toggle appears on content pages only — index is light-only.
- [ ] Per-project colour: decide token scope vs one-off values **before** the first page,
      or you'll retrofit every one. (`ARCHITECTURE-DECISIONS.md` §A7)
- [ ] Add the ESLint rule banning raw px/hex in inline `style={{}}` objects — as you write
      the new components, with legacy files warning rather than failing.

---

## Still unresolved

These don't block the build but surface in it:

- **Project years** — needed for every caption (Phase 2).
- **Three flagged claims** in `src/content/claims.ts`: the `$5M` figure, "turnaround to zero",
  and "eliminating documentation errors". Case-study copy, not index. Resolve before Phase 7.
- **Lab page** — 3-column grid is specced, but what Lab *contains* isn't defined.
