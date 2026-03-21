# The Decider

## Purpose

The Decider is a cognitive training tool designed to improve decision-making quality over time.

It is not a productivity app, habit tracker, or generic journal.

Its function is to help users:

- Think more clearly under uncertainty
- Separate facts from feelings
- Anticipate consequences before acting
- Reflect on outcomes and learn from mistakes

The long-term goal is behavioural change, not short-term engagement.

---

## Core Principles

### 1. Evidence Over Emotion

Users are guided to distinguish:

- What is known (evidence)
- What is assumed
- What is felt

### 2. Pre-Mortem Thinking

Before committing to a decision, users consider:

- What could realistically go wrong
- The severity of those outcomes
- Whether they are acceptable

### 3. Reflection Loop

After decisions:

- Compare expected vs actual outcomes
- Identify incorrect assumptions
- Capture learning

### 4. Failure as Input

Failure is treated as a learning signal, not a negative outcome.

---

## Product Philosophy

- The free version must be genuinely useful on its own.
- No aggressive upselling or first-screen monetisation.
- Paid features add depth, not unlock basic functionality.
- The app must feel calm, private, and trustworthy.
- No dark patterns, no manipulation, no artificial urgency.

---

## Feature Model

### Free Tier

- Full decision workflow
- Evidence structuring prompts
- Decision history (local storage)
- Basic reflection tools
- Limited learning tracks (3-4 levels per topic)

The free tier must be sufficient for daily use.

### Paid Tier (One-Time Unlock)

- Full learning tracks (deep progression)
- Structured decision drills
- Scenario-based practice
- Advanced reflection tools
- Expanded journaling and review systems

Paid = deeper practice, not access to basics.

---

## Design Constraints

- Must slow the user down before decisions
- Must not overwhelm with complexity
- Must work offline (where possible)
- Must prioritise clarity over features

---

## Success Criteria

The app is considered successful when:

- Users pause before making decisions
- Users occasionally change decisions after using the tool
- Users revisit past decisions
- Users feel safe recording honest thoughts

If these are not happening, the product is not working.

---

## Non-Goals

- Maximising screen time
- Gamification for engagement
- Social features
- Notifications designed to drive usage

---

## Target Outcome

A tool that can guide a young person to consistently make better decisions over time.

If no monetisation existed, the product would still be worth using.

# The Decider – Build Blueprint

## Phase 0 – Current State

- Offline MVP exists
- Core decision workflow implemented
- CI pipeline in place
- Not yet validated for real-world behaviour

---

## Phase 1 – Behavioural Validation (NO STORE SPEND)

### Objective

Confirm the product actually changes thinking, not just functions technically.

### Requirements

#### Decision Flow

- Clear start -> decision -> outcome path
- No dead ends or confusion
- Minimal input friction

#### Core Prompts (must exist)

- What is the decision?
- What do I know for certain?
- What am I assuming?
- What am I feeling?
- What is the worst realistic outcome?
- Is that acceptable?

#### Reflection Flow

- What did I expect?
- What actually happened?
- What was wrong in my thinking?

### Validation Criteria

You (primary tester):

- Use daily for real decisions
- Identify friction points immediately
- Remove anything you avoid using

Secondary tester (controlled):

- Observe without guiding
- Identify hesitation points
- Identify ignored features

### Exit Criteria (Phase 1 complete)

- Decision flow feels natural
- Prompts improve clarity, not annoyance
- Reflection is actually used
- No feature feels unnecessary

---

## Phase 2 – Product Integrity

### Objective

Make the app feel complete, calm, and trustworthy.

### Requirements

#### UX

- Clean onboarding (no explanation overload)
- Clear navigation
- Consistent tone (calm, direct, non-judgemental)

#### Data Handling

- Local-first storage preferred
- Clear privacy stance
- No unnecessary data collection

#### Stability

- Works across sessions
- Handles interruptions (calls, backgrounding)

### Exit Criteria

- App can be used without explanation
- No confusion during first use
- No trust concerns

---

## Phase 3 – Learning System (Initial)

### Objective

Introduce structured teaching without overbuilding.

### Requirements

- 1-2 learning tracks only
- 3-5 levels per track (high quality)
- Each level must:
  - Teach one concept
  - Include a practical application
  - Tie back to real decisions

### Exit Criteria

- Learning feels useful, not theoretical
- Users can apply lessons immediately

---

## Phase 4 – Monetisation Layer

### Objective

Add paid tier without degrading free experience.

### Requirements

- One-time unlock model
- Paid content clearly deeper, not essential
- No intrusive prompts
- Purchase flow works end-to-end

### Exit Criteria

- Free version remains complete
- Paid value is obvious but not forced

---

## Phase 5 – Device Testing

### Objective

Validate real-world usability.

### Requirements

- Test on physical Android devices
- Test:
  - App switching
  - Interruptions
  - Different screen sizes

### Exit Criteria

- No crashes
- No layout issues
- No data loss

---

## Phase 6 – Google Play Release

### Objective

First public deployment at lowest cost.

### Requirements

- App icon
- Screenshots
- Privacy policy
- Store description (honest, no exaggeration)

### Exit Criteria

- App approved and live
- No critical user issues

---

## Phase 7 – Observation

### Objective

Measure behaviour, not vanity metrics.

### Track

- Are decisions being logged?
- Are reflections being completed?
- Are users returning?

---

## Phase 8 – iOS Release (Optional)

Only proceed if:

- Product proves useful
- Behavioural signals are strong
- Worth annual cost

---

## Critical Rules

1. Do not add features that do not reduce bad decisions
2. Do not expand content before validating existing content
3. Do not monetise before trust is established
4. Do not optimise for engagement over quality

---

## Guiding Question (Use constantly)

`Does this make a bad decision less likely?`

If not, it does not belong in the product.

---

## Locked Decision-Flow Amendment

Use this as the canonical baseline until there is a deliberate version change.

### Position in Flow

New mandatory pre-commit step: `Counterfactual check`

This sits after `Why this choice?` and before final decision save/commit.

### Exact Prompt

Title:

`If you chose the opposite, what’s the most likely outcome?`

Helper text:

`This helps you catch what you might be missing.`

### Follow-up

Prompt:

`Does this change your decision?`

Options:

- `No, I’m still confident`
- `Not sure`
- `Yes, I want to reconsider`

### Behaviour Rule

- If `No` -> continue to final decision
- If `Not sure` -> allow pause / review before commit
- If `Yes` -> return user to decision review before commit

### Locked Rationale

This stays in because it materially improves the product by:

- exposing blind spots
- reducing confirmation bias
- forcing comparison between alternatives
- improving decision quality before commitment

It is not decorative friction. It serves the core purpose of the app.

### Locked Constraints

This step must remain:

- short
- realistic
- cognitively light
- pre-commit, not post-commit

It must not become:

- a scoring exercise
- a long-form analysis task
- a branching complexity trap
- a duplicate of worst-case thinking

### Locked Wording Standard

Use `most likely outcome` rather than:

- `what would happen`
- `what could happen`
- `what is the worst that could happen`

Reason: it keeps the user grounded in probability, not fantasy or catastrophe.

### Updated Canonical Flow

1. What decision are you making?
2. How urgent is this?
3. What do you know for certain?
4. What are you assuming?
5. What are you feeling about this?
6. What’s the worst realistic outcome?
7. What’s the best realistic outcome?
8. What are you leaning towards?
9. Why this choice?
10. If you chose the opposite, what’s the most likely outcome?
11. Does this change your decision?
12. What is your decision?
13. When should you review this?

Reflection loop later.

### Implementation Note

For urgent decisions:

- keep the counterfactual prompt
- keep it brief
- do not add extra sub-steps beyond the confidence/reconsider prompt

That preserves quality without creating drag under time pressure.

### Lock Statement

Status: `LOCKED`

Version: `Decision Flow v1.1`

Change: `Added counterfactual pre-commit check`
