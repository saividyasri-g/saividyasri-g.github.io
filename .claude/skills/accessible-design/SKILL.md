---
name: accessible-design
description: Apply WCAG 2.1 AA accessibility practices when creating or changing any UI — React components, CSS/styling, layout, page structure, interactive elements — or when making frontend architecture decisions (component APIs, content/data models, design tokens). Use proactively on all visual/frontend work in this repo, not only when accessibility is mentioned.
---

# Accessible design — WCAG 2.1 AA for this portfolio

Apply these whenever you create or modify UI or make a frontend architecture
decision. The target is **WCAG 2.1 AA**. These rules are tuned to this repo's
stack (React + TypeScript, Tailwind v4 with CSS custom-property tokens,
stylelint banning raw px/hex, framer-motion gated by `useReducedMotion`) and to
its design system, whose visual hierarchy is carried largely by **colour**
(stepped greys: title / meta / faint, plus an accent). That colour-led approach
creates specific risks — items 1 and 2 below are the ones most likely to be
missed.

## The rules

### 1. Never convey state or information by colour alone — expose it programmatically
This design marks active states with colour only (active nav link = accent,
active outline section = accent). That fails WCAG 1.4.1 for colourblind and
screen-reader users unless the state is *also* exposed to assistive tech.
- Active nav link / current page: add `aria-current="page"`.
- Active in-page section (outline/scroll-spy): add `aria-current="true"` (or
  `"location"`) on the active item.
- The visual can stay colour-only; `aria-current` carries the meaning for AT.
- Same principle anywhere colour is the only signal (error = red text → also add
  text/`aria-invalid`; required field → also a text marker).

### 2. Respect the contrast floor on the stepped greys
AA requires **4.5:1** for normal text, **3:1** for large text (≥24px or ≥19px
bold) and for UI component boundaries.
- `--color-text-faint` is decoration only — separators ("/"), disabled states.
  Never use it for words a user needs to read.
- Any grey used for *readable* text (meta/secondary) must clear 4.5:1 against
  its background. If it doesn't, darken the token — do not ship it.
- Translucent / frosted surfaces (the sticky nav over media): the text on them
  must clear 4.5:1 against the *worst-case* content that can scroll under,
  including dark images. Raise the surface opacity until it does.
- When you add or change a colour token used for text, state the computed
  contrast ratio in your summary so it can be checked.

### 3. Visible keyboard focus on every interactive element
Pill/background hovers were removed, so focus must not rely on them.
- Every link, button, card, toggle, and filter chip needs a clear
  `:focus-visible` style — an accent outline ~2px with offset, via tokens.
- Never set `outline: none` without replacing it with an equally visible focus
  indicator. WCAG 2.4.7.

### 4. One `<h1>` per page; headings in order, no skipped levels
- Each page has exactly one `<h1>` that names the page. If the design shows no
  visible page title, use a visually-hidden `<h1>` (an `.sr-only` utility), not
  no `<h1>`.
- Heading levels descend without gaps: h1 → h2 → h3. Screen-reader users
  navigate by level. Section titles must be real headings, not styled `<p>`.

### 5. Semantic elements and landmarks
- Use `<nav>`, `<main>`, `<aside>`, `<header>`, `<footer>`. When a page has more
  than one `<nav>` (e.g. top nav + section outline), give each an `aria-label`.
- Use the element that matches the behaviour: a control that **navigates** is an
  `<a href>`; a control that **acts on the page** (filter, toggle, open) is a
  `<button>`. Do not make a `<div>` clickable.

### 6. Accessible names for links, buttons, and media
- Link/button text must describe the destination or action out of context.
  Avoid "click here" / "read more" with no context. Icon-only controls need an
  `aria-label` (theme toggle → `aria-label="Switch to dark mode"`).
- **Alt text is part of the content model.** Any images/videos that come from a
  data array (project cards, experiments) must carry an `alt` field describing
  *what the media shows* — specific ("Compliance tool showing the incident-to-
  associate toggle"), not generic ("dashboard"). Decorative media uses `alt=""`.

### 7. Honour reduced motion
- Motion wrappers must respect `prefers-reduced-motion`. This repo has
  `useReducedMotion`; route new animation through the existing `PageEntry` /
  `Reveal` components, or gate new motion the same way. Don't add raw
  framer-motion or CSS animation that ignores it.
- Auto-playing video: muted (no auto audio), and under reduced-motion show a
  poster frame instead of playing. Provide a way to pause where practical.

### 8. Target size and inputs
- Interactive targets should be at least ~24×24px of hit area (WCAG 2.5.8),
  ideally larger. When visual padding is removed, keep the hit area with
  transparent padding.
- Form fields have associated `<label>`s (or `aria-label`); related controls
  use `<fieldset>`/`<legend>` or `role="group"` with a label.

## Architecture-level habits

- Put `alt` (and any other accessibility-bearing text) in the **content/data
  model**, so it can't be forgotten at render time.
- Prefer a shared primitive/component that bakes in the correct semantics
  (heading element, `aria-current`, focus ring) over repeating ad-hoc markup —
  one correct component beats many hand-rolled ones.
- Keep an `.sr-only` / visually-hidden utility in the stylesheet for
  screen-reader-only text (page h1s, skip links, extra context).
- Consider a "skip to main content" link as the first focusable element on
  pages with a large nav/rail.

## Before you finish any UI change — self-check

Run this list and fix anything that fails before reporting done:

- [ ] Every colour-only state also has `aria-current` (or equivalent).
- [ ] All readable text clears 4.5:1 (3:1 for large); `faint` is decoration only.
- [ ] Every interactive element has a visible `:focus-visible` indicator.
- [ ] Exactly one `<h1>` per page; heading levels don't skip.
- [ ] Correct elements: `<a>` navigates, `<button>` acts; landmarks labelled.
- [ ] All data-driven media has meaningful `alt` (or `alt=""` if decorative).
- [ ] New motion respects `prefers-reduced-motion`.
- [ ] Interactive targets have adequate hit area.
- [ ] In your summary, note any new text-colour token's contrast ratio.

If something can't be verified in code (exact contrast of a rendered colour),
say so explicitly so it can be checked with a tool rather than assumed.
