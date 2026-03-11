# The Decider Wiki

## Overview

The Decider is a local-first Expo app for structured personal decision-making. The current product centers on a weighted decision matrix, evidence-first thinking prompts, saved decision history, and a lesson library that introduces a future Pro training model.

The app is designed to help users:

- separate facts from assumptions
- prefer trusted sources over confident guesses
- compare two options with explicit criteria, weights, and scores
- treat outcomes as learning data rather than proof of personal success or failure

## Current MVP at a Glance

- Platform: Expo Router + React Native
- State management: Zustand with persisted storage
- Persistence: AsyncStorage only
- Connectivity model: offline-first, no backend required
- Navigation: 4-tab app (`Decide`, `Learn`, `History`, `Settings`)
- Monetization state: mock Pro unlock only
- Sharing: native share for current and saved decisions

## Product Philosophy

The app is not trying to guarantee perfect choices. It is trying to improve the quality of the decision process.

Core principles in the current implementation:

1. Facts should be separated from feelings and unsupported beliefs.
2. Source quality matters more than confidence.
3. Decisions should be made visible through criteria, weights, and scores.
4. A bad outcome can still come from a good process, and vice versa.
5. Learning after the decision is part of the product, not an afterthought.

## Primary User Flow

### 1. Decide

The `Decide` tab is the main workflow.

Users can:

- name a decision
- define two options
- record known facts
- record assumptions
- record trusted sources
- set a learning goal
- add, edit, and remove criteria
- assign criterion weights from 1 to 5
- assign option scores from 1 to 5
- view the live weighted result
- save the decision to local history
- share the current result via the native share sheet

The screen also includes:

- quick-start templates for job, move, and purchase decisions
- an evidence hierarchy reminder
- short decision-quality prompts

### 2. Learn

The `Learn` tab contains structured lessons about decision quality.

- Free lessons are always accessible.
- Pro lessons are visible but locked until Pro is unlocked.
- Completing a lesson simply records its ID in local app state.
- The current Pro unlock is a mock button, not a real purchase flow.

This screen is the main proof-of-concept for the monetization direction: paid content should improve user judgment rather than unlock convenience features.

### 3. History

The `History` tab shows previously saved decisions.

For each saved decision, the user can:

- review the saved result and winner
- see saved facts, trusted sources, and learning goal text when present
- load the decision back into the editor
- duplicate it into a new draft
- share it
- delete it from local history

### 4. Settings

The `Settings` tab exposes local behavior and product defaults.

Users can:

- view current Pro status
- mock-unlock Pro
- change default criterion weight
- change default criterion score
- toggle reset confirmation
- view simple local app snapshot counts
- clear all saved local history

## Decision Model

The app currently supports exactly two options per decision.

Each criterion contains:

- `label`
- `weight`
- `optionAScore`
- `optionBScore`

### Scoring Rule

For each criterion:

`weighted score = weight * option score`

Totals are calculated as:

- `optionATotal = sum(weight * optionAScore)`
- `optionBTotal = sum(weight * optionBScore)`

The winner is:

- `optionA` if `optionATotal > optionBTotal`
- `optionB` if `optionBTotal > optionATotal`
- `tie` otherwise

### Decision Readiness

A decision can be saved or meaningfully shared only when:

- the title is non-empty
- both option names are non-empty
- at least one criterion has a non-empty label

### Confidence Label

The app derives a simple confidence descriptor from the gap between the two totals:

- `Dead even`
- `Very close`
- `Leaning`
- `Clear lead`

This is not statistical confidence. It is only a UI cue based on score separation.

## Data Model

### Core Types

- `Criterion`
- `DecisionDraft`
- `DecisionTemplate`
- `DecisionSummary`
- `SavedDecision`
- `AppSettings`
- `Lesson`

### Persisted State

The Zustand store persists the following under `the-decider-storage`:

- current draft
- saved history
- settings
- Pro access flag
- completed lesson IDs

### Default Settings

- `defaultWeight: 3`
- `defaultScore: 3`
- `confirmReset: true`

### Save Behavior

When a draft is saved:

1. text fields are trimmed
2. blank criteria are removed
3. scores and weights are clamped to the `1..5` range
4. a summary object is computed
5. the saved entry is inserted at the top of history
6. the active draft is reset to a new empty draft using current settings

If all criteria are blank during save sanitization, the app inserts a fallback criterion so the saved object remains structurally valid.

## Architecture

### Routing

The app uses Expo Router with a root stack and a tab layout.

- `app/_layout.tsx`: root shell, status bar, hydration-aware animation behavior
- `app/(tabs)/_layout.tsx`: tab navigation and icons

### Screen Files

- `app/(tabs)/index.tsx`: main decision workflow
- `app/(tabs)/learn.tsx`: lessons and mock Pro unlock
- `app/(tabs)/history.tsx`: saved decisions
- `app/(tabs)/settings.tsx`: defaults, reset behavior, local data controls

### Shared UI Components

- `components/ScreenShell.tsx`: safe-area wrapper and hydration loader
- `components/CriterionCard.tsx`: criterion editor card
- `components/ResultCard.tsx`: computed result summary
- `components/StepperField.tsx`: bounded numeric stepper for weight and score values

### State and Business Logic

- `store/useAppStore.ts`: main persisted app state and actions
- `utils/decision.ts`: calculation, sanitization, formatting, and share-text helpers

### Static Product Content

- `constants/templates.ts`: quick-start decision templates
- `constants/lessons.ts`: lesson catalog and Pro value points
- `constants/guidance.ts`: evidence hierarchy and decision reminders
- `constants/theme.ts`: color palette, metrics, and shared product copy
- `constants/types.ts`: TypeScript domain types

### Service Boundary

- `services/purchases.ts`: purchase abstraction

Right now this file is a mock boundary that returns fake Pro states. It exists so a real billing provider such as RevenueCat can be wired in later without rewriting the rest of the app surface.

## Navigation Map

- `Decide`: build and score a decision
- `Learn`: complete free lessons and preview Pro content
- `History`: reopen or share old decisions
- `Settings`: manage defaults and local app behavior

## Local-First Behavior

The current app does not depend on Firebase, a remote API, or cloud sync.

Practical implications:

- the app works offline
- history is device-local
- completed lessons are device-local
- Pro state is device-local and currently mock-controlled
- deleting app data or reinstalling can remove stored content

## Sharing

The app builds a plain-text share summary containing:

- decision title
- known facts
- assumptions
- trusted sources
- learning goal
- final totals
- winner
- confidence label
- criterion-by-criterion scores and weights

This is used both from the active draft and from saved history entries.

## Monetization Model

The current product direction is deliberately narrow:

- Free: core decision matrix plus foundational lessons
- Pro: deeper decision training such as assumption audits, pre-mortems, and post-decision reviews

The implementation currently supports:

- locked Pro lessons in the Learn screen
- a `hasPro` flag in persisted state
- a mock unlock entry point in Learn and Settings
- a service boundary for future billing integration

The implementation does not yet support:

- live store products
- entitlement sync
- restore purchases
- subscription management

## Setup and Development

### Prerequisites

- Node.js
- npm

### Common Commands

```bash
npm install
npx expo start
npm run type-check
npm run lint
```

### Build Scripts

```bash
npm run build:ios
npm run build:android
npm run submit:ios
npm run submit:android
```

### Config Notes

- App name: `The Decider`
- Expo slug: `the-decider`
- URL scheme: `the-decider`
- iOS bundle ID: `com.thedecider.app`
- Android package: `com.thedecider.app`
- Orientation: portrait
- UI style: light

## Known Constraints

- No authentication
- No cloud sync
- No real purchase integration
- No notifications workflow despite Expo notification dependencies being present
- Two-option decision model only
- History search, filtering, and tagging do not exist yet
- ESLint may still be blocked by dependency issues in `eslint-config-expo`, per the current README

## Likely Next Steps

Short-term product and engineering extensions that fit the current structure:

1. replace mock Pro unlock with real RevenueCat integration
2. add post-decision review records tied to saved decisions
3. introduce Firebase auth and sync for cross-device continuity
4. support richer decision templates and editable template sets
5. add search, filters, and archives for decision history
6. add more explicit evidence validation and assumption test workflows

## Repository Map

```text
app/
  _layout.tsx
  (tabs)/
    _layout.tsx
    history.tsx
    index.tsx
    learn.tsx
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

## Summary

The Decider is currently an offline-first decision coaching MVP: a weighted matrix tool with evidence prompts, lightweight learning content, saved local history, and a mock Pro path. The codebase is small, clear, and already separated into screen, store, utility, and content layers, which makes it a good base for shipping real billing, sync, and post-decision learning features next.
