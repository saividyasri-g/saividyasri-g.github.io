# Visual Language Specification

> **Status:** All discovery decisions locked. Gates implementation.
> **Date:** 2026-12-17

---

## 1. Layout Architecture

### Homepage Structure

```
┌──────────────────────────────────────────────────┐
│  Work  |  Lab  |  About  |  Resume       [◐/◑]  │  ← Top nav, full width
├──────────┬───────────────────────────────────────┤
│          │                                       │
│  Logo    │   ┌─────────┐   ┌─────────┐          │
│          │   │ Project │   │ Project │          │
│  Name    │   │  Card   │   │  Card   │          │
│          │   │         │   │         │          │
│  One-    │   └─────────┘   └─────────┘          │
│  liner   │                                       │
│          │   ┌─────────┐   ┌─────────┐          │
│          │   │ Project │   │ Project │          │
│          │   │  Card   │   │  Card   │          │
│          │   │         │   │         │          │
│          │   └─────────┘   └─────────┘          │
│          │                                       │
├──────────┴───────────────────────────────────────┤
│                     [pinned]                     │
└──────────────────────────────────────────────────┘
```

- **Nav:** Work | Lab | About | Resume — top, full-width, edge-to-edge
- **Intro column:** Pinned left. Contains: logo, name, one-line positioning statement. Nothing else — no bio paragraph, no social links, no decorative elements. The logo is the personality-giver.

  **One type size throughout — LOCKED 2026-12-17.** The name is set at **body size (15px)**, not enlarged. The entire intro column runs at one size and one weight; the only distinction between the name and the positioning line is colour (`--color-text-title` vs `--color-text-meta`). Matches Rachel Chen, whose name sits at nav size rather than above it. Confirmed by prototype: shrinking the name makes the left column recede and the cards dominate, which is "projects shine more than anything" working rather than asserted. The logo is the only element in the column with visual size.
- **Project grid:** 2-column grid for case studies (Work). 3-column grid for Lab.

### Two width regimes — **LOCKED 2026-12-17**

The site runs two different width systems, chosen by page type. This is deliberate, not an inconsistency.

| Page type | Regime | Rationale |
|---|---|---|
| **Index pages** (Work, Lab) | Full-width, edge-to-edge | Thumbnails are scanned, not read. Width lets the work show. |
| **Content pages** (case study, About, Resume) | Centered, measure-bound | Running a sentence across 1800px is a bad reading experience. Prose needs a measure. |

**Index geometry (locked):**

```
Edge inset:         24px, symmetric L/R
Intro column:       280px
Gap intro → grid:   64px
Gutter:             24px
Max content width:  1800px (centered above this)
Row alignment:      ALIGNED rows — not masonry
→ Card width @1440px: 512px
→ Card width @1280px: 432px
```

**Why aligned rather than masonry.** Masonry earns its keep with many items and irregular content — Rachel Chen has ten projects. With four or five, the benefit doesn't apply. Aligned reads systematic and precise, consistent with the radius stance and the overall positioning. Masonry with auto-playing video at varying sizes is also materially harder to keep balanced. Aligned rows require a uniform aspect ratio, which simplifies §3.

**Why edge-to-edge rather than Rachel Chen's max-width container.** Her trailing space works because her nav lives *inside* the left column — name, four nav items, tagline — which is heavy enough to anchor the left and balance the void on the right. This site puts nav on top, leaving the left column holding only logo, name, and one line. A light left column paired with a heavy right void sags toward the middle: it inherits her asymmetry without the weight that makes it work.

**Content-page geometry (carries forward unchanged from `tokens.css`):**

```
--content-width-prose:            80ch
--content-width-media-min:        840px
--content-width-media-preferred:  60vw
--content-width-media-max:        920px
--content-width-outline:          200px
```

These tokens already encode the measure discipline described above. No change needed — the new decision is that *index* pages diverge from them, not that they were wrong.

### Responsive Behavior (following Emmi Wu's model)

- **Desktop (≥1280px):** Intro pinned left + 2-col project grid
- **Tablet (~768–1279px):** Intro collapses above the project grid. Grid may shift to 1-col at narrower tablet widths.
- **Mobile (<768px):** Intro stacks above. Single-column project cards. Nav may collapse to hamburger or simplified bar.

---

## 2. Compositing Rule — Motion Hierarchy

**Core principle: Never two layers of motion in the same card.**

| Thumbnail content         | Background treatment                       |
|---------------------------|-------------------------------------------|
| Static screen / mockup    | Animated gradient video loop (subtle)      |
| Animated interaction demo | Static background (solid or frozen frame)  |

This prevents visual competition between background and content. The project work is always the focal point. Background motion is atmospheric, never attention-grabbing.

---

## 3. Thumbnail System

### Geometry — **LOCKED 2026-12-17**

```
Card aspect:    16:10  (1.60)
Media aspect:   16:9   (native desktop capture)
Media inset:    ~36px at 512px card width (7% of card width, symmetric)
→ @1440px: 512 × 320 card holding a 440 × 247 media frame
```

**This ratio is derived, not chosen.** The gradient background decision (below) requires the media to be inset — full-bleed media leaves no gradient visible. Symmetric inset of 16:9 media forces the card into the 1.50–1.66 band:

| Inset | Card ratio |
|---|---|
| 24px | 1.66 |
| **36px** | **1.60 — 16:10** |
| 48px | 1.55 |
| 60px | 1.50 — 3:2 |

16:10 is the clean ratio in that band, and ~36px is the inset that registers the gradient as atmosphere rather than as the subject. 3:2 would require a 60px frame, which makes the gradient the event — contradicting the "subtle color wash" decision.

**First-screen consequence.** At 1440×900, nav plus two full rows land at ~828px — above the fold. With four or five projects, essentially the whole portfolio is visible without scrolling, with any third row sitting just below as a scroll signal.

**Accepted tradeoff: thumbnails are not legible.** At 440px wide, a full desktop screenshot's UI text cannot be read. This is correct and deliberate — at thumbnail scale the job is to communicate *character* ("dense, data-heavy, multi-paned tool"), not content. Legibility belongs to the case study page. The rejected alternative was cropped detail views, which buy legibility at the cost of looking fragmentary and break the uniform aspect ratio that aligned rows require.

### Content

Each project card shows a preview of the actual project — real screens, real interactions.

- **Auto-play:** All thumbnails auto-play. No hover-to-start gating.
- **Animated previews:** Where the project has interaction worth showing (transitions, state changes, workflows), show it as a looping video/animation of the real project UI.
- **Static previews:** Where the project's story is better told as a composed static screen (before/after, a key dashboard view), use a still image.

### Media treatment — **LOCKED 2026-12-17**

| Element | Treatment |
|---|---|
| **Card** (outer) | Hairline border, `--radius-md` (4px) |
| **Media** (inner) | **No border.** Bare screen on the gradient, `--radius-sm` (2px) |

Identical for both states of the compositing rule — a looping video preview gets the same treatment as a still, so the two states stay visually interchangeable.

**Rejected, with reasons:**

- **Browser chrome** — misrepresents the work. These products are not uniformly web apps: Fidelity was Microsoft PowerApps (an internal tool), Hero was responsive for tablet and mobile on a workshop floor. A browser bar asserts something untrue about both. It is also the most template-looking option and steals vertical space from the UI.
- **Device frames** — dated, and break uniformity: a tablet bezel is accurate for Hero and wrong for Fidelity, so it either misrepresents a project or abandons the uniform treatment aligned rows require.
- **Drop shadow** — fights the least-rounded, border-led system, and renders muddy over a moving gradient where both the shadow edge and the gradient shift.

**Consequence — the gradient now has a functional job.** With no border on the media, the gradient is the only thing separating the screen from the card. It is no longer purely atmospheric. This sets a **floor on gradient contrast**: a gradient too pale behind a near-white enterprise screenshot will let the media edge dissolve.

*Constraint for asset creation:* every gradient preset must hold a visible value/saturation delta against near-white. Check each export against the actual project screenshot before accepting it, not against a neutral swatch.

**Demonstrated in prototype, 2026-12-17.** Both halves of this were confirmed by building the card with real Fidelity media:

- A pale amber gradient behind bare near-white UI left the media edge genuinely soft — the predicted failure, reproduced.
- Deepening the gradient roughly one value step (mid-tones from ~`#f4d9a8` to ~`#eec786`) resolved it completely. **Contrast alone is sufficient; the media does not need a border.**

The contrast floor is therefore a real acceptance criterion for every gradient export, not a cautionary note.

### Media must be cropped to bare UI — **LOCKED 2026-12-17**

**The existing thumbnail assets do not satisfy this spec and must be re-cropped.** Discovered in prototype:

| Asset | Problem |
|---|---|
| `casestudy-thumbnail.png` | UI sits inside a **MacBook device-frame render** — a treatment §3 explicitly rejects |
| `fid-thumbnail.mp4` | UI floats on its **own baked-in orange gradient**, which muddles against the card gradient. Two competing backgrounds; the media edge becomes unfindable. Adding a border does *not* fix it — the problem is two backgrounds, not a missing edge. |

**Rule: thumbnail media is the interface and nothing else.** No device frames, no browser chrome, no baked-in background, no drop shadow — the card's gradient is the only background in the composition.

**This does not require re-authoring.** Cropping the existing assets to their screen content removes both problems and costs nothing:

```bash
# PNG — crop to the screen area inside the bezel, trimmed to exactly 16:9
#   source 6144×4096 → crop box (624, 511, 5520, 3265) = 4896×2754 → scale to 880w

# MP4 — crop to the UI panel, trimming the empty right column to reach 16:9
ffmpeg -i source.mp4 -vf "crop=1324:745:139:164,scale=880:-2" \
       -c:v libx264 -crf 26 -preset slow -an -movflags +faststart out.mp4
```

Crop boxes are per-asset and must be found by eye; the values above are Fidelity's.

### Asset sizing — measured, 2026-12-17

Right-sizing to display dimensions (880px wide = 2× the 440px render) against the originals:

| Asset | Before | After | Reduction |
|---|---|---|---|
| Thumbnail image | 3,069 KB PNG (6144×4096) | **28 KB** WebP | 99% |
| Preview video | 1,810 KB MP4 (1728×1080) | **68 KB** MP4 | 96% |

The source image was a 25-megapixel file rendering at 440px — a 14× oversample. Extrapolated across five projects this is roughly **24 MB → 500 KB** on the index page, which resolves the performance-budget concern in `ARCHITECTURE-DECISIONS.md` §A3 through encoding discipline alone. This is the strongest argument for the fixed `ffmpeg` script that A3 calls for.

### Caption / Title Treatment (modeled on Rachel Chen)

**Observed pattern on rachelchen.tech:**

```
┌─────────────────────────────┐
│                             │
│      [ thumbnail media ]    │
│                             │
└─────────────────────────────┘
OpenAI x Hardware / Concept 2025
└─ title ──────┘ └sep┘ └ status + year ┘
   near-black    faint    mid-grey
```

**Rules:**

- Caption sits **below** the media, **outside** the frame. Never overlaid on the thumbnail.
- Left-aligned to the card's left edge.
- **One line. One font size (~15px). One font weight.** No size or weight contrast anywhere in the caption.
- **Hierarchy is created by color alone** — three steps:

  | Part          | Token                      | Role                    |
  |---------------|----------------------------|-------------------------|
  | Project title | `--color-text-title`       | Primary, near-black     |
  | `/` separator | `--color-text-faint`       | Lightest step           |
  | Status + year | `--color-text-meta`        | Mid-grey                |

  This is the whole trick, and it's why the captions read as quiet and uniform rather than competing with the thumbnails. Resist the urge to bold the title or shrink the metadata.

- **Format:** `{Project Name} / {Status} {Year}`

**Status vocabulary.** Rachel Chen uses `Concept` / `Shipped` / `Shipping` / `Contract`. This does double duty: it signals the *nature* of the engagement and the recency in four characters of reading effort. It also happens to enforce honesty, which matches the project's writing standards — a concept can't be mistaken for shipped work.

Proposed vocabulary for this portfolio (confirm):

| Project                  | Caption                              |
|--------------------------|--------------------------------------|
| Fidelity Investments     | `Fidelity Investments / Shipped 20XX`|
| Hero MotoCorp (mgr tools)| `Hero MotoCorp / Shipped 20XX`       |
| Hero MotoCorp (workflow) | `Hero MotoCorp / Shipped 20XX`       |
| Builder Market           | `Builder Market / Shipped 20XX`      |
| Stealth health-tech      | `Health tech / In progress 2026`     |

**Unlinked card pattern.** One of Rachel Chen's cards (Ramp, `Shipping 2026`) renders as a card with a caption but **no link** — it's visible but not clickable. This is how she shows in-progress or NDA work without faking a case study. Directly applicable to the stealth health-tech project: show the card, state the status, don't link it.

### Backgrounds

- **Source:** Gradient Lab (backgrounds.supply/gradient-lab) — exported as MP4/WebM video loops
- **Integration:** Standard `<video autoplay loop muted playsinline>` element, positioned behind the thumbnail content via CSS. No iframes. No custom WebGL. This guarantees cross-browser compatibility and fast load times.
- **Intensity:** Subtle color wash — slow animation, desaturated or muted palette. The gradient sets an atmosphere, not a spectacle. Think "tinted, gently shifting fog" not "holographic light show."
- **Per-project color identity:** Each project gets its own gradient preset, tuned to its color world:
  - **Fidelity:** Gold / warm amber tones
  - **Hero MotoCorp:** Warm / deep reds
  - **Builder Market:** Teal / cool greens
  - Future projects: assign on creation
- **Dark mode:** Gradient videos should be exported in variants for both light and dark themes (darker, more saturated for dark mode; lighter, more washed for light mode), or a single version that reads well on both via card surface opacity.
- **Fallback:** For browsers or devices where `<video>` background performs poorly (rare, but possible on very old mobile), fall back to a static PNG frame exported from the same Gradient Lab preset.

---

## 4. Color System

### Architecture

Two-layer token system (already in place in `tokens.css`):
- **Primitives:** Raw ramp, theme-agnostic (`--primitive-light-*`, `--primitive-dark-*`)
- **Semantics:** Meaning-mapped, consumed by components, swapped via `[data-theme]`

### Accent

- **Light mode:** `#6366f1` (indigo) — WCAG AA passes on `#f5f6f7` at ~5.2:1
- **Dark mode:** `#818cf8` (lighter indigo) — WCAG AA at ~4.5:1 on `#0c0f16`. May need a nudge lighter for small text. Test during build.
- **Logo:** Rendered in a shade of the accent indigo. Same color family, may be exact match or a tint/shade for context.

### Surfaces

Carry forward from `tokens.css`:
- Light page: `#f5f6f7` / Dark page: `#0c0f16`
- Light card: `#fcfcfc` / Dark card: `#1a2030`
- Full palette as defined in primitives layer

### Project Color Worlds

Per-project accent/mood colors (used for gradient backgrounds and potentially section accents within case study pages):

| Project        | Color world            | Gradient mood                    |
|----------------|------------------------|----------------------------------|
| Fidelity       | Gold / amber           | Warm, financial, authoritative   |
| Hero MotoCorp  | Deep red / warm        | Industrial, energetic, grounded  |
| Builder Market | Teal / cool green      | Fresh, marketplace, growth       |

These are NOT semantic tokens consumed by components — they're editorial color decisions for gradient video export and case study page theming.

---

## 5. Typography — **LOCKED 2026-12-17**

### Families — two, no serif

- **Sans:** Hanken Grotesk — all text and headings, index and content pages alike
- **Mono:** IBM Plex Mono — labels and data only (`Metric`, `BeforeAfter`, `Outline`, `Iteration`, `IterationTabs`, `IterationDiagram`)

**No serif.** Rachel Chen sets case study headings in a serif against sans body, which gives her case studies an editorial texture. Deliberately not adopted — an editorial register is not the intended voice, and a third family is a third thing to maintain.

### Weights — 400 / 500 / 600

<cite index="3-1">Hanken Grotesk is a variable font with a wght axis spanning 100–900</cite>, and <cite index="11-1">the Google Fonts v2 API fully supports variable fonts and axis ranges</cite>, so weight count carries no loading cost.

**Change the font request** from four static instances to a range:

```diff
- family=Hanken+Grotesk:wght@400;500;600;700
+ family=Hanken+Grotesk:wght@400..600
```

**700 is dropped** — redundant against 600, and inconsistent with the restraint applied elsewhere.

**Index pages run at 400 almost exclusively.** Measured evidence: neither reference uses a weight ladder on its index. Rachel Chen's nav active state and her entire caption are one weight with color-only hierarchy; Emmi Wu gets hierarchy from typeface and case (sans title over mono uppercase metadata). The weight ladder is a **case-study-page tool** — headings, emphasis, titles. Reaching for 500 on the index is a signal that the color hierarchy isn't working.

### Scale

Carried forward, plus one display step for case study titles:

```
--text-xs:   12px
--text-sm:   14px
--text-base: 16px
--text-md:   18px
--text-lg:   20px
--text-xl:   24px
--text-2xl:  32px
--text-3xl:  36px
--text-4xl:  40px
--text-5xl:  48px   ← NEW (--primitive-size-48), case study titles only
```

The 40px ceiling was briefly flagged as "timid for a full-width site." That was wrong, and the sequencing caught it: the index page has no full-bleed headline — the intro is a 280px column whose largest element is a 23-character name, which lands naturally at 24–32px. Both references confirm this is the genre norm (Rachel Chen has no large type on her index; Emmi Wu's `h1` is visually hidden). Display type belongs to case study pages, where ~48px on a centred column is right.

### Tracking — **NEW, nothing existed before**

```
--tracking-display:  -0.03em   /* 40px+ */
--tracking-heading:  -0.02em   /* 24–36px */
--tracking-body:      0        /* 16–20px */
--tracking-small:     0.01em   /* 12–15px */
--tracking-label:     0.09em   /* uppercase — ALREADY EXISTS */
```

### Leading — **NEW, nothing existed before**

```
--leading-display:   1.05
--leading-heading:   1.2
--leading-body:      1.5
--leading-small:     1.45
--leading-flat:      1        /* nav, single-line captions */
```

**Evidence for each value** (optical measurement from screenshots, ±15% on derived font sizes):

| Token | Basis |
|---|---|
| `--leading-body: 1.5` | Rachel Chen's case study body measures ~14px / ~21px line-height = **1.5**, at a measure of ~96 characters. Her measure is *wider* than this site's 80ch, and leading compensates for measure — so 80ch needs no more than she uses. An earlier proposal of 1.6 was revised down on this evidence. |
| `--leading-heading: 1.2` | Her section headings measure 1.15–1.3. Validates. |
| `--leading-small: 1.45` | Emmi Wu's sidebar bio measures ~1.4. Validates. |
| `--leading-display: 1.05` | **Not validated** — neither reference has multi-line display type to measure. Standard practice; nothing contradicts it. |
| `--leading-flat: 1` | Single-line by definition. |

---

## 6. Spacing & Radius

### Spacing (4/8px grid — carry forward)

`--space-1`(4) through `--space-20`(80) — no changes.

### Radius — **minimal. Replaces the existing scale.**

**Stance:** least-rounded. Corners read as square or near-square throughout. Rounding is a softening of rasterization, not a shape.

**Why 2px and not 0px.** True `0` is the browser default for an unstyled element, so on the web it carries genuine ambiguity — it only reads as *deliberate* when every other craft signal (tracking, alignment, type confidence) is already impeccable. `2px` reads as a choice rather than an absence, delivers effectively the same visual stance, and carries none of that risk. Given that visual polish is the active work item on this rebuild, `2px` is the correct call. `0` becomes available later once the rest is dialed in; it is a one-token change.

**Secondary benefit:** at radii this low, the concentric-nesting rule (inner radius = outer radius − padding) becomes irrelevant. An entire class of optical-alignment error disappears.

#### New scale — 3 values, replacing 12 primitives / 13 aliases

```
--primitive-radius-0:    0px
--primitive-radius-2:    2px
--primitive-radius-4:    4px
--primitive-radius-full: 999px
```

```
--radius-none: var(--primitive-radius-0)     /* full-bleed surfaces that meet an edge */
--radius-sm:   var(--primitive-radius-2)     /* DEFAULT — tags, buttons, inputs, highlights, focus rings, inset media */
--radius-md:   var(--primitive-radius-4)     /* cards, thumbnails, large surfaces */
--radius-full: var(--primitive-radius-full)  /* toggle ONLY — see exception */
```

**Why two steps rather than a flat 2px.** Perceived roundness scales with the corner arc relative to the element's edge length. 2px on a 20px tag is visible; 2px on a 600px card is not. The two-step keeps small and large elements reading as equally-softened. A flat `2px` everywhere is also defensible and simpler — it just means large cards read as fully square while small elements read slightly soft. Either is coherent; `2/4` is the recommendation.

#### The one legitimate exception

| Element | Radius | Reason |
|---|---|---|
| Theme toggle (track + knob) | `--radius-full` | A switch is physically a pill. Squaring it makes it read as a checkbox — a different control with different affordances. Semantics beat consistency here. |

#### Decisions this forces — confirm each

- **Tags / status badges → `2px`, not pill.** Pill-shaped tags are near-universal; dropping them is a visible, deliberate stance. Consistent with least-rounded, but it is a stance, not a default.
- **Buttons: `11px` → `2px`.** This is the most visible single change in the system. Current buttons are noticeably soft; they will become crisp.
- **Project card: `14px` → `4px`.**
- **Media card: `12px` → `4px`.**

#### Note on the old scale

The scale being replaced contained `10, 11, 12, 14` — four steps inside a 4px span that no viewer can distinguish. This is the same override disease already documented for type (`--pc-tag-size: 12px`, `--pc-body-size: 15px`): when a brief's value didn't land on the scale, a one-off token was added instead of the value being snapped. Collapsing to three values removes the surface area for it to recur. Stylelint should additionally ban raw radius values in component styles, matching the existing hex/px bans.

---

### Elevation & borders — **LOCKED 2026-12-17**

**The governing rule, applied everywhere:**

> Media is always bare. When media sits in a container, the container carries the border.

| Context | Container? | Treatment |
|---|---|---|
| Index project thumbnail | **No card** — media is the thumbnail | Hairline border, `--radius-md` (4px) |
| Lab card, About identity card | Yes | Hairline border, `--radius-md` (4px) |
| Media inside case study prose | No | Bare. No border, no container. |

**Superseded 2026-12-18.** The index card and its gradient are dropped. The media *is* the thumbnail: a cropped screenshot at 16:9, sitting directly on the page, with a 1px hairline border and 4px radius. Consequences: no gradient video assets exist, so §2's compositing rule no longer applies on the index; the 16:10 derivation is void (it existed only to hold an inset on a gradient); and the earlier rule "media is bare, the container carries the border" has no container to apply to, so the border moves onto the media itself.

Reason for the border: these thumbnails are near-white enterprise UI on a `#f5f6f7` page, so without a line the top and left edges fade into the surface. The effect is subtle — the UI's own dark header does most of the work — and this is a preference call rather than a correctness one. Reversible in one declaration.

**No shadows anywhere.** Elevation is expressed by border and surface, never by depth. A shadow would fight the least-rounded, flat system and renders muddy over a moving gradient.

**Why a card exists here at all.** Neither reference uses one — Rachel Chen and Emmi Wu both place bare media directly on the page with a caption beneath. This site departs from that *because of the gradient*: a gradient needs a bounded area to live in. The card is the gradient's container, not decoration. If the gradient were ever dropped, the card should go with it.

**Surface.** On an index project card the gradient *is* the surface, so `--color-surface-card` does not apply there — the surface shift against the page is the gradient itself, which is emphatic rather than subtle. `--color-surface-card` (`#fcfcfc` against `#f5f6f7`) continues to serve the non-gradient card types.

**Hover.** All values already exist in `tokens.css`:

```
border:  --color-border-hair (#e6e8eb) → --color-border-hair-hover (#d0d5da)
caption: title → --color-accent
timing:  --duration-hover (0.55s), --ease-standard
```

No scale, no lift, no shadow — consistent with the flat system. Note that hover cannot mean "start the preview," because thumbnails auto-play; it only needs to signal that the card is a link.

Moving the caption title to accent on hover also gives the indigo a job on the index page, where it would otherwise appear only in the nav active state. That keeps accent presence sparse and purposeful rather than absent.

---

## 7. Interactions

### Confirmed interaction layers

- **Page transitions:** Animate between routes (Work → Case Study, etc.). Likely a subtle fade or slide — exact easing TBD during build, using existing motion tokens.
- **Hover states:** Cards respond to hover with surface/elevation change. Using existing `--color-surface-card-hover` and `--duration-hover: 0.55s`.
- **Selection states:** Active/current nav item, focused elements.
- **Micro-interactions:** Small feedback moments — button press, toggle switch, link underline animation. Keep functional, not decorative.

### Motion tokens (carry forward)

```
--ease-standard:  cubic-bezier(0.2, 0.7, 0.2, 1)
--duration-fast:   0.3s
--duration-toggle: 0.5s
--duration-theme:  0.45s
--duration-hover:  0.55s
```

---

## 8. Dark Mode — **scoped to content pages only, 2026-12-17**

| Page type | Themes |
|---|---|
| **Index pages** (Work, Lab) | **Light only** |
| **Content pages** (case study, About, Resume) | Light + dark |

Mechanism is unchanged: `[data-theme]` switching over the two-layer token architecture. Index pages simply always resolve light.

**Why index is light-only.** Enterprise tool screenshots are overwhelmingly light-themed and cannot be re-themed — a Fidelity PowerApps capture is what it is. On a dark index page, every thumbnail becomes a bright panel on dark ground. Light index avoids the issue entirely and is the intended presentation.

### Consequences

**1. Gradient assets halve.** Gradients now only ever appear on a light surface, so each project needs **one** gradient export tuned for light, not a light/dark pair. This supersedes the earlier recommendation to find a single export that works on both themes — the problem no longer exists. Directly relieves the asset-weight concern in `ARCHITECTURE-DECISIONS.md` §A3.

**2. Theme toggle placement — needs confirmation.** A toggle visible on a page that cannot change theme reads as broken. Recommended resolution: **the toggle appears only on content pages.** This is defensible rather than awkward — a theme toggle is a *reading* control, and reading happens on case studies, not while scanning thumbnails. The preference persists across navigation; index simply renders light regardless of the stored value.

**3. Watch for "unfinished" perception.** A site where some pages carry a toggle and others don't can read as incomplete rather than deliberate. The contextual-control framing above is what makes it read as intentional; if that fails in practice, the fallback is dropping dark mode site-wide rather than forcing it onto index.

---

## 9. Technical Stack (carry forward)

- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind v4 (CSS-first, `@theme` block) driven by CSS custom-property tokens
- **Token enforcement:** Stylelint bans raw hex and raw px in component styles
- **Git:** Husky + lint-staged pre-commit
- **CI:** GitHub Actions — Playwright visual regression + a11y checks
- **Deploy:** GitHub Pages from `main`, working branch `adding-positioning`
- **Content model:** Freeform MDX composition, not a fixed page schema

---

## 10. OPEN — decisions still needed before build

These are gaps in the spec. Each one changes what gets built. A recommendation is attached to each; confirming or redirecting is enough.

### Tier 1 — these determine whether the site reads as modern

**10.1 Type is specified as a size scale only. That is not typography.**
Missing: weights loaded, letter-spacing per step, line-height per step.
The clearest visual difference between a 2019 site and a 2026 one is display type set with **tight negative tracking** (−0.02 to −0.04em) and **tight leading** (0.95–1.05). A size ramp alone won't produce it.
Also: the scale **tops out at 40px**. For a full-width, edge-to-edge site that is timid — a modern full-bleed headline typically runs 56–96px+.
*Needs:* (a) add a display tier above 40px, and how loud; (b) which Hanken Grotesk weights to load; (c) confirm tracking/leading approach.

**10.2 Grid geometry is unspecified.** "2-column" is a column count, not a grid.
Missing: viewport edge inset, gutter width, max container width (or none), equal vs. asymmetric columns.
The edge inset does more to set the site's character than almost any other number. Rachel Chen sits at roughly **16px** from the viewport edge — very tight, reads confident and contemporary. 64–80px reads calm and classical.
*Needs:* edge inset, gutter, whether any max-width cap exists at very large viewports.

**10.3 Thumbnail aspect ratio is not specified anywhere.** It determines the entire grid rhythm.

*Corrected 2026-12-17.* An earlier draft of this spec stated Rachel Chen uses uniform 16:9. That was measured at a narrow viewport where her layout had already collapsed to one column, and it is wrong. Measured at 1440px:

- **Rachel Chen:** aspect ratio **varies per card** (16:9, 4:3 and 3:2 observed on three adjacent cards), in a **masonry** layout — the two columns are independent streams that desync as card heights differ.
- **Emmi Wu:** **uniform ~1:1**, aligned 4-column grid.

*Needs:* ratio, and whether it's uniform (aligned rows) or varies (masonry). This is two decisions, not one — see §10.2.

**10.4 Media treatment inside the thumbnail — the biggest omission in this spec.**
Do project screens sit bare on the gradient? In browser chrome? A device frame? With a hairline border? Cropped to bleed off the card edge?
This is the single most visible decision on a portfolio thumbnail and the one that most reliably separates crafted from clip-arty.
*Needs:* a decision, probably per-project given the static/animated split in §2.

**10.5 Elevation and border philosophy is undeclared.**
Is a card defined by a border, by a surface-color shift, or by a shadow? Current enterprise/product design has largely moved to **border + surface shift**, away from drop shadows. The token file already carries `--color-border-hair`, which implies border-led, but it was never stated as a principle.
*Needs:* confirm border-led, and the hairline weight.

### Tier 2 — needed, defaults proposable

**10.6 Motion choreography, not just duration tokens.**
`--duration-*` values exist; the behavior they drive does not. Missing: scroll-reveal (do cards rise/fade in, staggered?), easing personality (snappy/spring vs. smooth/cubic), whether the intro column is `position: sticky` through scroll or merely laid out left, and what "page transition" actually means (fade / slide / shared-element morph).

**10.7 Grain / texture layer.**
Rachel Chen runs a subtle grain overlay across the entire page — visible in the captured screenshot. Gradient Lab has grain built in (Classic / Film, amount slider). Grain serves two real purposes here: it prevents banding on large gradients, and it adds tactility that keeps flat color from looking cheap.
*Recommend:* yes, low amount, applied globally rather than per-card.

**10.8 Focus states.**
Enterprise hiring managers at accessibility-conscious companies do tab through portfolios. Needs: ring color (accent), offset, radius.

**10.9 Density stance — a real strategic tension, not a styling choice.**
The positioning claims "I design data-heavy, workflow-heavy tools." Portfolio convention is airy and spacious. A very airy portfolio quietly undercuts the claim; a dense one is hard to read.
*Option worth considering:* keep the home grid airy, and let the case-study pages run denser — tighter tables, more information per screen — as a deliberate demonstration rather than a confession.

### Tier 3 — fashion, not structure

Custom cursors, scroll-jacking, magnetic buttons, text-scramble effects. These read as current today and dated within about eighteen months. Recommend skipping nearly all of them; this site needs to still hold up at the next job search. The one cheap exception is a cursor change over interactive media, which reads as polish rather than trend.

### Still deferred (build-time, no decision needed now)

- Exact Gradient Lab presets per project (chosen during asset creation)
- Case study page internal layout (covered by existing components: Overview, Metric, BeforeAfter, etc.)
- Lab card design — blocked on defining what Lab content actually *is*
- About / Resume page layout
- Nav mobile behavior, footer, 404
- Favicon, OG image, scroll-progress indicator on case studies
