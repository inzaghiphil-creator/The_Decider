# The Decider

## Canonical Baseline

Status: `LOCKED`

Decision flow version: `v1.1`

This repository uses the product baseline in [BLUEPRINT.md](C:/Users/inzag/dev/The_Decider/BLUEPRINT.md) as the current source of truth until there is a deliberate version change.

The Decider is a cognitive training tool designed to improve decision-making quality over time.

It is not a productivity app, habit tracker, or generic journal.

Its function is to help users:

- Think more clearly under uncertainty
- Separate facts from feelings
- Anticipate consequences before acting
- Reflect on outcomes and learn from mistakes

The long-term goal is behavioural change, not short-term engagement.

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

## Product Philosophy

- The free version must be genuinely useful on its own.
- No aggressive upselling or first-screen monetisation.
- Paid features add depth, not unlock basic functionality.
- The app must feel calm, private, and trustworthy.
- No dark patterns, no manipulation, no artificial urgency.

## Locked Decision Flow Amendment

New mandatory pre-commit step: `Counterfactual check`

Position in flow:

This sits after `Why this choice?` and before final decision save/commit.

Exact prompt:

Title:
`If you chose the opposite, what’s the most likely outcome?`

Helper text:
`This helps you catch what you might be missing.`

Follow-up:

Prompt:
`Does this change your decision?`

Options:

- `No, I’m still confident`
- `Not sure`
- `Yes, I want to reconsider`

Behaviour rule:

- If `No` -> continue to final decision
- If `Not sure` -> allow pause / review before commit
- If `Yes` -> return user to decision review before commit

Locked wording standard:

Use `most likely outcome` rather than:

- `what would happen`
- `what could happen`
- `what is the worst that could happen`

Reason: it keeps the user grounded in probability, not fantasy or catastrophe.

## Updated Canonical Flow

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

## Development

Prerequisite: Node.js with npm installed and available on PATH.

```bash
npm install
npx expo start
npm run lint
npm run type-check
```
