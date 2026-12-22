# Portfolio — Architectural Decisions

> Companion to `VISUAL-LANGUAGE-SPEC.md`. That document governs how the site looks.
> This one governs how it holds together, stays true, and survives being extended.
> **Date:** 2026-12-17

---

## Framing: what kind of product is this?

The portfolio has unusual product properties, and the architecture should follow from them rather than from generic site conventions:

| Property | Consequence |
|---|---|
| One persona (hiring manager / design leader), ~2–4 min session, very high stakes per session | Performance and first-screen clarity dominate. There is no second chance. |
| Content grows indefinitely (case studies, Lab entries) | Adding project #6 must not require a redesign or touching five files. |
| Author is simultaneously designer, engineer, PM, and content owner | No review partner exists. Review must be encoded in automation. |
| The artifact demonstrates the skill it was built with | The system itself is evidence, not just scaffolding. |
| Long shelf life, intermittent high-intensity use | Must survive 18 months of neglect and still be fast to update. |

Everything below follows from these.

---

## Tier 1 — Blocking. Decide before building.

### A1. Content model: structured frontmatter + freeform body

**Current spec says:** "freeform MDX composition, not a fixed page schema."

**Problem with that as stated.** Fully freeform gives maximum expressive range and zero queryable data. The card caption (`Fidelity / Shipped 2024`), grid order, OG image, project color world, and any future filtering all need structured fields. If those live in the page body, they get hand-maintained in multiple places and drift.

**Decision:** split the layer.

```yaml
---
slug:        fidelity-compliance
title:       Fidelity Investments
status:      shipped          # shipped | shipping | concept | contract | in-progress
year:        2024
company:     Fidelity Investments
role:        Sole designer
domain:      Compliance / supervision
colorWorld:  amber            # drives gradient asset + page theming
thumbnail:   { type: video, src: ..., poster: ..., aspect: "16:9" }
motionClass: static-media     # static-media | animated-media  (see §2 of visual spec)
linked:      true             # false renders an unlinked card (NDA / in progress)
order:       1
published:   true
---

<!-- freeform MDX below; compose any components in any order -->
```

**Why this is architectural, not cosmetic.** It makes adding a project a single-file operation, and it makes the caption, grid, routing, and OG image *derived* rather than authored. One source, many renderings.

**Keep the body freeform.** The narrative framework (Hook → Context → Problem → Action → Result → Learning) should be a composition *guide*, not an enforced schema — different projects need different shapes, and the Hero workflow story genuinely ends on Learning rather than a metric.

---

### A2. Canonical claims register — the credibility architecture

**This is the highest-risk item in the whole project.**

The same facts currently live in at least four places: portfolio case studies, the resume, the Interview Stories doc, and LinkedIn. Examples: `7 clicks → 3`, `75% faster task completion`, `5/5 users`, `bounce 71.6% → 34%`, `7 minutes faster`, `100K+ downloads`.

**The failure mode is specific and fatal.** The stated differentiator is analytical rigor and refusal to inflate. If an interviewer notices the resume says one number and the case study says another — or asks "what was the n?" and gets an uncertain answer — the rigor positioning collapses, and it collapses *harder* than it would for someone who never claimed it. A dropped $1M+ figure was already correctly rejected on these grounds; that judgment needs a system behind it, not just vigilance.

**Decision:** one canonical claims file, every other surface derives from or reconciles against it.

```yaml
# content/claims.yml
fidelity.clicks:
  value:      "7 → 3"
  status:     tested
  method:     "Moderated usability test, task-based"
  n:          5
  date:       2024-xx
  caveat:     null
  surfaces:   [portfolio, resume, interview-stories]

hero.workflow.billing:
  value:      null
  status:     intended
  method:     null
  rationale:  "No post-launch instrumentation available"
  framing:    "business case, not claimed outcome"
```

**What this buys:**
- The `<Metric>` component reads from it, so provenance renders automatically and a metric *cannot* be published without declaring `tested` vs `intended`.
- Resume and interview prep reconcile against one file instead of memory.
- "What was the n?" has an instant, confident answer.
- It is itself demonstrable in an interview — it *is* the rigor, made legible.

**Cost:** an hour to set up, near-zero to maintain. Lowest-effort/highest-leverage item on this list.

---

### A3. Asset pipeline + performance budget as a CI gate

The gradient-video decision makes this urgent rather than optional. Rough arithmetic: 4–5 projects × gradient loop × possible light/dark variants + animated UI previews + static screens. Unmanaged, that is tens of megabytes on the homepage — on a site whose entire job is a 2–4 minute first impression, frequently over hotel wifi.

**Decision — three parts:**

1. **Fixed encoding standard.** One `ffmpeg` script, committed, with locked parameters (codec, CRF, max dimension, loop seamlessness, poster-frame extraction). Every asset goes through it. No hand-exported one-offs.
2. **Naming + location convention.** `assets/projects/<slug>/{gradient,preview,still}-<variant>.{webm,mp4,png}`. Derivable from frontmatter, not memorized.
3. **Performance budget enforced in CI, not aspired to.** The homepage fails the build above a set transferred-bytes ceiling. Pick the number now (suggest ~1.5 MB initial, with all below-fold media lazy-loaded), and let CI defend it.

**Supporting decision:** prefer **one gradient variant that reads on both themes**, adjusted via card surface opacity, over separate light/dark exports. Halves the gradient asset weight. Revisit only if a single export genuinely can't work on both.

---

### A4. Motion degradation — `prefers-reduced-motion` is a requirement, and it changes §2

**This one is a genuine gap in the visual spec, not just an addition.**

Auto-playing video on every card means `prefers-reduced-motion: reduce` must be honored — it's an accessibility requirement, and some of the target companies' design orgs will check. That means a **static fallback path is mandatory regardless**, which in turn means the compositing rule in §2 of the visual spec needs a third state:

| State | Background | Thumbnail media |
|---|---|---|
| Default — static media | Animated gradient loop | Still image |
| Default — animated media | Static frame | Looping UI preview |
| **Reduced motion (required)** | **Static frame** | **Poster frame, no autoplay** |

Because the still frames have to exist anyway, they stop being a fallback cost and become free insurance — they also cover slow connections, failed video loads, and print.

**Related degradation decisions to make explicit:** JS disabled (content still readable?), video load failure (poster persists), print stylesheet (case studies are sometimes printed to PDF and passed around internally — worth getting right).

---

### A5. URL permanence

URLs are the one thing that cannot be refactored freely — they go into job applications, emails, and other people's bookmarks, and they outlive the design.

**Decision now, fixed thereafter:**
- `/work/<slug>` for case studies (not `/projects/`, not bare `/<slug>` — leaves root namespace clean for future top-level pages)
- `/lab/<slug>`, `/about`, `/resume`
- Slugs are stable and never renamed. If a project's title changes, the slug does not.
- Any slug that does change gets a redirect, permanently.

---

## Tier 2 — Shapes quality. Decide during build.

### A6. Components as guardrails, not just building blocks

The existing set (`Overview`, `Metric`, `BeforeAfter`, `Iteration`, `Outline`, `Learning`) should encode the honesty discipline structurally rather than relying on the author remembering it.

**Principle: make the wrong thing hard to build.**

- `<Metric>` — `status` is a **required** prop. There is no way to render a number without declaring tested vs. intended. (Already partly in place; make it required, not optional-with-default.)
- `<Metric>` — pulls `method`, `n`, and `date` from the claims register (A2) and renders provenance on hover or inline.
- `<BeforeAfter>` — requires alt text on both sides, or fails the build.
- Components stay prop-driven and page-agnostic so a later Storybook addition is a drop-in, not a refactor.

This is the difference between a component library and a design system: the system has opinions it enforces.

---

### A7. Per-project color: theme scope, not editorial one-offs

The visual spec currently calls project color worlds "editorial, not semantic tokens." **That holds only if they exclusively drive gradient exports.**

The moment a case study page tints a section accent, a pull quote, a metric highlight, or a chart using its project color, those values need to be a scoped theme:

```css
[data-project="fidelity"] { --color-project-accent: ...; --color-project-wash: ...; }
```

Otherwise hardcoded hex values land in component styles — the exact override disease already documented for type and radius. Decide the scope *before* the first case study page is built, because retrofitting means touching every page.

---

### A8. Decision log (ADRs)

Lightweight records: decision, context, alternatives considered, consequence, date. The two spec documents are the current state; an ADR log is *why*.

**Two payoffs.** Future-you stops relitigating settled questions after six months away. And it is directly showable — "here's how I make and record system decisions" is close to the exact interview question for platform/internal-tools roles.

Keep them short. Five sentences each. A log nobody writes in is worth nothing.

---

## Working practice — gates

### A12. When a failure escapes, move the gate — don't patch the instance

**The principle.** Every failure should be caught by the earliest gate that *could* catch it. When one gets through, the fix is to move or add the gate, not just to repair that one occurrence. Otherwise the same class of failure recurs and each time costs the same debugging.

**Worked example, 2026-12-21.** `src/App.tsx` imported `./pages/my-village`; the directory is `myvillage`. It surfaced as a Vite error in the browser after `npm run dev`.

Investigating it turned up something worse than the timing.

**The typecheck gate was a no-op.** `tsconfig.json` is `"files": []` with project references:

```jsonc
{ "files": [], "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }] }
```

`tsc --noEmit` with no `-p` or `-b` therefore checked **zero files and always exited 0**. That was the `typecheck` script, and it runs in the pre-commit hook — so every commit passed a check that inspected nothing. Verified directly: an import of a nonexistent module exits 0 under `tsc --noEmit`, and exits 2 under `tsc -b --noEmit`.

So the import error would have escaped the hook even if the work *had* been committed. Two independent faults: a gate that checked nothing, and a gate that fired too late.

**Fixes applied:**

```jsonc
"typecheck": "tsc -b --noEmit",                              // was `tsc --noEmit` — a no-op
"predev":    "npm run typecheck",                            // blocks a broken dev server
"verify":    "npm run typecheck && npm run lint:css && npm test"
```

Each verified by breaking an import on purpose and confirming the command exits non-zero, then confirming it exits 0 on a clean tree. **A gate is not in place until it has been seen to fail.** An untested gate is indistinguishable from this one.

`predev` runs automatically before `npm run dev`. A broken import now fails in the terminal before Vite starts, instead of in the browser console afterwards. Cost: a few seconds per dev start. Use `npx vite` to bypass it during rapid iteration.

**Gate ladder, cheapest and earliest first:**

| Gate | Fires | Catches |
|---|---|---|
| `predev` | every `npm run dev` | broken imports, type errors |
| `verify` | run it manually, any time | the above + CSS + tests |
| pre-commit hook | every commit | the above |
| CI | every push | the above + Playwright, a11y |

The ladder only works if the early rungs are cheap enough that nobody skips them. If `predev` becomes annoying, that's a signal typecheck is too slow — fix the speed, don't remove the gate.

### A13. Parallel work streams need a declared integration order

Two streams are currently live and they collide:

| | Touches |
|---|---|
| MyVillage case study | `App.tsx`, `Home.tsx`, `CaseStudyShell.tsx`, `tokens.css`, `src/pages/myvillage/` |
| Visual redesign | `Home.tsx`, `tokens.css`, `index.css`, `src/components/index/` |

`Home.tsx` and `tokens.css` are in both. `tokens.css` merges clean (verified by trial merge). `Home.tsx` does not — the redesign rewrites it entirely while MyVillage adds lines to it.

**Rule: merge the smaller, finished stream first; rebase the larger one onto it.**

Here that means MyVillage → `main`, then branch the redesign off the result, so `Home.tsx` gets rewritten *with* MyVillage already in it. The reverse order means hand-reconciling a full-file rewrite against incremental edits.

**Never run three states at once** (main, branch A, uncommitted work in the tree). That's what produced the import error above: a working tree matching neither branch. `git status` before starting, `git stash` before switching.

---

## Tier 3 — Leverage. Optional, high upside.

### A9. Publish the design system as a route — `/system`

**The strongest strategic idea on this list.**

The target roles are enterprise, platform, internal tools, design systems. A `/system` page showing the token architecture, the component contracts, the radius collapse (13 values → 3), and the reasoning behind each is simultaneously:

- infrastructure you need anyway,
- a case study for the exact job being applied to,
- and evidence of the "solve at the system layer" instinct that the positioning claims but currently only *asserts*.

It also sidesteps the known range liability — it's a fifth story that isn't from a fourth employer.

**Caveat worth weighing:** a half-finished system page is worse than none. Only ship it if it's genuinely rigorous.

### A10. Light instrumentation

Privacy-respecting analytics: which case studies get opened, scroll depth, resume downloads. Not for A/B testing — n is far too small and recruiter sessions are short — but directionally useful for questions like "is the second-row project ever seen?"

Treat it as weak signal. Do not redesign on four data points.

### A11. Content staleness review

`status` and `year` fields go stale. `In progress 2026` needs to become something else. The stealth project becomes nameable eventually. A twice-yearly review against frontmatter is the cheap version; a build warning on `status: in-progress` older than 12 months is the automated one.

---

## Summary — what's actually blocking

| # | Decision | Blocking? | Effort |
|---|---|---|---|
| A1 | Content model (frontmatter schema) | **Yes** | S |
| A2 | Canonical claims register | **Yes** | S |
| A3 | Asset pipeline + perf budget in CI | **Yes** | M |
| A4 | Reduced-motion / degradation states | **Yes** — amends visual spec §2 | S |
| A5 | URL structure | **Yes** | S |
| A6 | Components as guardrails | During build | M |
| A7 | Per-project theme scope | Before first case study page | S |
| A8 | Decision log | Anytime | S |
| A9 | `/system` route | Later | L |
| A10 | Instrumentation | Later | S |
| A11 | Staleness review | Later | S |

Five blocking decisions, four of them small. A2 and A4 are the two that would hurt most if skipped.
