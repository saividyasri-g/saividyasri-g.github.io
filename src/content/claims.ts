/**
 * CANONICAL CLAIMS REGISTER
 * =========================
 *
 * Single source of truth for every quantitative or evidential claim made
 * anywhere about this work — portfolio case studies, resume, interview
 * answers, LinkedIn.
 *
 * Rules:
 *   1. If a number appears on any surface, it has an entry here.
 *   2. No claim renders without a `status`. The type system enforces it.
 *   3. `tested` and `measured` claims require a `method`. Enforced by type.
 *   4. Claims that failed the evidence bar stay here as `rejected` so they
 *      cannot quietly return. Deleting them loses the decision.
 *   5. `flagged` claims are currently in use but do NOT meet the bar.
 *      Each must be revised, caveated, or dropped before publication.
 *
 * Extracted from `Interview Stories` (project doc) on 2026-12-17.
 */

// ─── Types ──────────────────────────────────────────────────────────────

export type ProjectSlug =
  | 'fidelity-compliance'
  | 'hero-dashboard'
  | 'hero-jobcard'
  | 'hero-workshop'
  | 'builder-market';

export type Surface = 'portfolio' | 'resume' | 'interview' | 'linkedin';

type Base = {
  /** Human-readable name for this claim. */
  label: string;
  project: ProjectSlug;
  /** Where this claim is currently used. Keep accurate — this is the drift check. */
  surfaces: Surface[];
};

/** Measured by a study I personally ran. */
type Tested = Base & {
  status: 'tested';
  value: string;
  method: string;
  /** Participant count. `null` = not yet confirmed — see OPEN_QUESTIONS. */
  n: number | null;
  date: string | null;
  caveat?: string;
};

/** From product instrumentation or analytics, not a study I ran. */
type Measured = Base & {
  status: 'measured';
  value: string;
  method: string;
  source: string;
  date: string | null;
  caveat?: string;
};

/** A stakeholder or SME estimate. Not measured. Must read as an estimate. */
type Estimate = Base & {
  status: 'estimate';
  value: string;
  estimatedBy: string;
  caveat?: string;
};

/** Forward-looking business case. No measurement exists. Never phrase as outcome. */
type Projected = Base & {
  status: 'projected';
  value: string;
  basis: string;
  caveat?: string;
};

/** Background/scale fact. Needs an external source before publication. */
type Context = Base & {
  status: 'context';
  value: string;
  source: string | null;
};

/** Evaluated and killed. Kept so it cannot return. */
type Rejected = Base & {
  status: 'rejected';
  value: string;
  rejectedOn: string;
  reason: string;
};

/** In use but below the evidence bar. MUST be resolved before publication. */
type Flagged = Base & {
  status: 'flagged';
  /** The claim exactly as currently written. */
  asWritten: string;
  problem: string;
  /** What the underlying material actually supports. */
  supported: string;
  recommendation: string;
};

export type Claim =
  | Tested
  | Measured
  | Estimate
  | Projected
  | Context
  | Rejected
  | Flagged;

/** Statuses safe to render as a result. Everything else needs framing. */
export const RENDERABLE_AS_RESULT = ['tested', 'measured'] as const;

// ─── Register ───────────────────────────────────────────────────────────

export const claims = {
  // ── Fidelity Investments — Compliance Investigation Tool ──────────────

  'fidelity.clicks': {
    label: 'Click count reduction',
    project: 'fidelity-compliance',
    status: 'tested',
    value: '7 → 3',
    method:
      'Moderated task-based testing with managers at different hierarchy depths. Click count held constant regardless of depth, because the recursive lookup was resolved in the query layer rather than by the user.',
    n: null, // TODO — confirm. Project brief implies 5; interview doc states no n.
    date: null, // TODO — confirm month/year.
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  'fidelity.taskCompletion': {
    label: 'Task completion speed',
    project: 'fidelity-compliance',
    status: 'tested',
    value: '75% faster than baseline',
    method:
      'Same moderated session as fidelity.clicks. Compared against the legacy third-party tool as baseline.',
    n: null, // TODO — same session as above; confirm once.
    date: null, // TODO
    caveat:
      'If n is 5, state the sample when the number is challenged. A 75% figure on n=5 is directional, not statistically robust — say so before an interviewer does.',
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  'fidelity.intuitive': {
    label: 'Perceived intuitiveness',
    project: 'fidelity-compliance',
    status: 'tested',
    value: '5 of 5 users found it intuitive',
    method:
      'Post-task qualitative rating in the same moderated sessions.',
    n: 5,
    date: null, // TODO
    caveat:
      'Self-reported preference, not a performance measure. Weakest of the three Fidelity numbers — lead with clicks and task completion.',
    surfaces: ['portfolio', 'interview'],
  },

  'fidelity.toolTenure': {
    label: 'Legacy tool tenure',
    project: 'fidelity-compliance',
    status: 'context',
    value: 'In use for more than a decade',
    source: null, // TODO — internal knowledge, or sourced? Soften to "long-tenured" if unsourceable.
    surfaces: ['portfolio', 'interview'],
  },

  'fidelity.dollarImpact': {
    label: 'Dollar impact (REJECTED)',
    project: 'fidelity-compliance',
    status: 'rejected',
    value: '$1M+ impact',
    rejectedOn: '2026',
    reason:
      'No defensible chain from the design change to the figure. Could not survive an interview follow-up. Correctly dropped.',
    surfaces: [],
  },

  // ── Hero MotoCorp — Prioritization Dashboard ──────────────────────────

  'hero.serviceCenters': {
    label: 'Service centre network size',
    project: 'hero-dashboard',
    status: 'context',
    value: '6,000+ authorised service centres',
    source: null, // TODO — Hero public figure? Internal? Needs a citable source or softer phrasing.
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  'hero.downloads': {
    label: 'App downloads',
    project: 'hero-dashboard',
    status: 'measured',
    value: '100,000+ downloads',
    method: 'App store download count.',
    source: 'Public app store listing',
    date: null, // TODO — as of when? A download count needs a date.
    caveat:
      'Functionally gated to authorised dealers, so this is a distribution signal — NOT proof of uniform adoption or active use. Never phrase as "100K+ users".',
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  // ── Hero MotoCorp — Job Card & Voice Recording ────────────────────────

  'hero.jobCard.timeSaved': {
    label: 'Documentation time reduction',
    project: 'hero-jobcard',
    status: 'tested',
    value: '7 minutes faster',
    method:
      'Tested the redesigned form with service managers and executives; measured completion time for an average set of complaints against the original form.',
    n: null, // TODO — confirm participant count.
    date: null, // TODO
    caveat:
      'Define "an average set of complaints" if challenged — what was the task set? Have the answer ready.',
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  'hero.jobCard.untaggableShare': {
    label: 'Share of job cards with untaggable context',
    project: 'hero-jobcard',
    status: 'estimate',
    value: 'Roughly one third',
    estimatedBy: 'SMEs',
    caveat:
      'Already correctly framed as an SME estimate in the source material. Keep "by their estimate" attached wherever this appears — it is doing real work.',
    surfaces: ['portfolio', 'interview'],
  },

  'hero.jobCard.errorElimination': {
    label: 'Documentation error elimination',
    project: 'hero-jobcard',
    status: 'flagged',
    asWritten:
      'eliminating the primary source of documentation errors',
    problem:
      'The hook claims elimination of an error source. Nothing in the body measures error rates before or after. The body supports a projection about verbal handoffs, not a measured reduction in errors.',
    supported:
      'The voice feature was projected to capture context for roughly a third of job cards that previously moved verbally — an SME estimate of reach, not a measured error outcome.',
    recommendation:
      'Rewrite the hook to claim the mechanism, not the outcome. E.g. "…and addressing the documentation gap that SMEs estimated affected a third of job cards." Drop "eliminating".',
    surfaces: ['portfolio', 'interview'],
  },

  // ── Hero MotoCorp — Workshop Floor & Technician Flow ──────────────────

  'hero.workshop.turnaround': {
    label: 'Service turnaround impact',
    project: 'hero-workshop',
    status: 'flagged',
    asWritten: 'cut down the service turnaround time to zero',
    problem:
      'Turnaround time cannot be zero — the phrasing is not literally coherent, which invites a challenge on the first read. The body is also explicit that there was no post-launch measurement.',
    supported:
      'The design removed the idle gap between a vehicle being finished and the system knowing it was finished. That is a mechanism, designed but not measured post-launch.',
    recommendation:
      'Rewrite as intent: "…designed to remove the idle gap between service completion and billing." Keep it in the Result-as-business-case framing the body already uses.',
    surfaces: ['portfolio', 'interview'],
  },

  'hero.workshop.adminSavings': {
    label: 'Projected administrative savings',
    project: 'hero-workshop',
    status: 'flagged',
    asWritten: 'projected to save $5M administrative savings',
    problem:
      'No basis for the figure appears anywhere in the source material — no model, no assumptions, no per-centre arithmetic. This is structurally identical to the $1M+ Fidelity figure already rejected (see fidelity.dollarImpact). Applying the standard to one and not the other is the inconsistency most likely to be caught.',
    supported:
      'The business case is qualitative and sound: routine service runs 2–3 hours, a meaningful share of which is idle time the system cannot see. Eliminating that gap is the argument. No dollar figure is derivable from what exists.',
    recommendation:
      'Either (a) reconstruct the model explicitly — centres × vehicles/day × idle minutes × labour rate — and keep it ONLY if every input is defensible, or (b) drop the figure and make the qualitative case, which is already strong without it. Default to (b).',
    surfaces: ['portfolio', 'interview'],
  },

  'hero.workshop.serviceDuration': {
    label: 'Routine service duration',
    project: 'hero-workshop',
    status: 'context',
    value: '2–3 hours from drop-off to pickup',
    source: null, // TODO — "from research" per source doc. Which research? Primary or secondary?
    surfaces: ['portfolio', 'interview'],
  },

  // ── Builder Market — Marketplace Onboarding ───────────────────────────

  'builder.bounceRate': {
    label: 'Onboarding bounce rate',
    project: 'builder-market',
    status: 'measured',
    value: '71.6% → 34%',
    method:
      'Pre/post comparison of onboarding bounce rate following the value-first onboarding redesign.',
    source: 'Hotjar + product analytics',
    date: null, // TODO — measurement window for each figure?
    caveat:
      'Confirm the post-change measurement window and whether anything else shipped concurrently. "What else changed in that period?" is the obvious challenge and it has a good answer only if you know it.',
    surfaces: ['portfolio', 'resume', 'interview'],
  },

  'builder.rageClicks': {
    label: 'Rage-click signal in baseline',
    project: 'builder-market',
    status: 'measured',
    value: 'Visible rage-clicks in session recordings',
    method: 'Session recording review alongside funnel analytics.',
    source: 'Hotjar',
    date: null,
    caveat:
      'Qualitative signal. Supports the diagnosis, is not itself a result.',
    surfaces: ['portfolio', 'interview'],
  },
} as const satisfies Record<string, Claim>;

export type ClaimId = keyof typeof claims;

// ─── Open questions — resolve before publication ────────────────────────

/**
 * Every unresolved field, collected. A build check should fail if a claim
 * referenced by a published case study still appears here.
 */
export const OPEN_QUESTIONS: Record<string, string[]> = {
  'fidelity.clicks': ['n (participant count)', 'date'],
  'fidelity.taskCompletion': ['n (same session — confirm once)', 'date'],
  'fidelity.intuitive': ['date'],
  'fidelity.toolTenure': ['source, or soften phrasing'],
  'hero.serviceCenters': ['citable source for 6,000+ figure'],
  'hero.downloads': ['as-of date for download count'],
  'hero.jobCard.timeSaved': ['n (participant count)', 'date', 'task-set definition'],
  'hero.workshop.serviceDuration': ['which research — primary or secondary?'],
  'builder.bounceRate': ['measurement window', 'concurrent changes?'],
};

/** Claims below the evidence bar. Must be resolved before publication. */
export const FLAGGED: ClaimId[] = [
  'hero.workshop.adminSavings',
  'hero.workshop.turnaround',
  'hero.jobCard.errorElimination',
];
