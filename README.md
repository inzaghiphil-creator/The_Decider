# The Decider

Full project wiki: [WIKI.md](./WIKI.md)

A local-first Expo app that teaches evidence-based decision-making.

## What exists now

This repository now contains an MVP with:

- Guided prompts for facts, assumptions, trusted sources, and learning goals
- A `Decide` tab for naming a decision, defining two options, and scoring criteria
- A `Learn` tab with free lessons and Pro-only advanced exercises
- Quick-start templates for common decision types
- A live weighted result card with confidence cues
- Native sharing for the current result and saved decisions
- Local persistence with Zustand + AsyncStorage
- A `History` tab for saved decisions
- A `Settings` tab for local defaults and reset behavior

## Core idea

The product is not only about choosing between Option A and Option B.

It is about helping people:

- Notice the difference between feelings, assumptions, and evidence
- Prefer trusted sources over hearsay, guesses, and vague confidence
- Replace assumptions with knowledge whenever possible
- Make peace with the fact that no process guarantees a perfect outcome
- Treat poor decisions as feedback and learning opportunities

## Product direction

This MVP is the foundation for a fuller product:

1. Local weighted matrix workflow
2. Decision-quality coaching and post-decision reflection
3. Monetized Pro curriculum with advanced exercises
4. Saved decision history
5. Firebase auth, sync, and production billing

## Monetization

The monetization strategy should improve the user, not just unlock convenience.

- Free tier: core matrix workflow plus foundational lessons
- Pro tier: advanced decision drills, assumption audits, pre-mortems, and post-decision reviews
- Purchase boundary: `services/purchases.ts` currently exposes a mock purchase layer that can be replaced by RevenueCat

This keeps the paid offer aligned with the product promise: stronger judgment, better evidence use, and better learning after difficult choices.

## Current structure

```text
app/
  _layout.tsx
  (tabs)/
    _layout.tsx
    index.tsx
    learn.tsx
    history.tsx
    settings.tsx

components/
  CriterionCard.tsx
  ResultCard.tsx
  ScreenShell.tsx
  StepperField.tsx

constants/
  guidance.ts
  lessons.ts
  templates.ts
  theme.ts
  types.ts

services/
  purchases.ts

store/
  useAppStore.ts

utils/
  decision.ts
```

## Run locally

Prerequisite: Node.js with npm installed and available on PATH.

```bash
npm install
npx expo start
```

## Notes

- The app currently works offline only
- RevenueCat billing is represented by a mock purchase boundary and still needs production wiring
- Firebase and push notifications are not wired yet
- `eas.json` still needs real credentials before store builds
- `npm install` and `npm run type-check` were run successfully in this environment using the explicit Node path
- `npm run lint` is still blocked by a broken ESLint dependency tree in `eslint-config-expo` after install
