# The Decider — React Native / Expo

A production-ready weighted decision matrix app for iOS and Android.

---

## Tech Stack

| Layer | Tool | Why |
|---|---|---|
| Framework | Expo SDK 51 + Expo Router v3 | File-based routing, managed workflow |
| Language | TypeScript (strict) | Type safety across the whole codebase |
| Styling | NativeWind v4 (Tailwind for RN) | Consistent design tokens, familiar syntax |
| State | Zustand + AsyncStorage persistence | Lightweight, no boilerplate |
| Auth | Firebase Auth (email/password) | Battle-tested, free tier is generous |
| Database | Firestore (real-time sync) | Per-user collections, offline support |
| IAP | RevenueCat | Handles both stores, entitlement logic, receipts |
| Push | Expo Notifications | Cross-platform, works in managed workflow |
| Builds | EAS Build | Cloud builds, no Xcode/Android Studio required |

---

## Project Structure

```
app/
  _layout.tsx           Root layout — bootstraps auth, purchases, push
  (auth)/
    _layout.tsx
    login.tsx
    signup.tsx
  (tabs)/
    _layout.tsx         Bottom tab navigator
    index.tsx           Main Decide screen
    history.tsx         Decision history list
    settings.tsx        Account, upgrade, sign out

components/
  CriterionCard.tsx     Editable criterion row with sliders
  ScoreDisplay.tsx      Animated score result card

store/
  useAppStore.ts        Zustand store — auth, draft, decisions, pro state

services/
  firebase.ts           Firebase initialisation (guards against hot-reload double-init)
  auth.ts               Sign up, sign in, sign out, password reset
  sync.ts               Firestore read/write/subscribe per user
  purchases.ts          RevenueCat — init, identify, purchase, restore
  notifications.ts      Push token registration, local scheduling

hooks/
  useSync.ts            Wires Firestore real-time listener to Zustand
  usePurchases.ts       Loads offerings, exposes purchase/restore actions

constants/
  types.ts              All domain types (Decision, Criterion, AppUser…)
  theme.ts              Design tokens, score thresholds, free-tier limits
```

---

## Free vs Pro Limits

Defined in `constants/theme.ts` — change these without touching any screen:

```ts
export const FREE_TIER = {
  maxDecisions: 10,
  maxCriteria:  4,
};
```

---

## Local Setup

```bash
npm install
npx expo start
```

For a physical device:
```bash
npx expo start --tunnel
```

---

## Firebase Setup

1. Create a project at https://console.firebase.google.com
2. Enable **Email/Password** authentication
3. Create a **Firestore** database (start in test mode, then lock down rules below)
4. Copy your config values into `app.json` → `extra`
5. Download `google-services.json` (Android) → place in project root

### Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/decisions/{decisionId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## RevenueCat Setup

1. Create a project at https://app.revenuecat.com
2. Add your iOS and Android apps
3. Create an **Entitlement** with identifier `pro`
4. Create a **Offering** with at least one package (monthly or lifetime)
5. Paste your API keys into `app.json` → `extra`

---

## EAS Build & Submit

### Prerequisites
```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build for internal testing
```bash
eas build --platform all --profile preview
```

### Build for production
```bash
eas build --platform all --profile production
```

### Submit to stores
```bash
# iOS (requires App Store Connect API key or Apple ID)
eas submit --platform ios --profile production

# Android (requires Google Play service account JSON)
eas submit --platform android --profile production
```

Fill in the placeholder values in `eas.json` before submitting.

---

## Push Notifications

- Permissions are requested automatically on first sign-in (physical device only)
- The Expo push token is logged to console — in production, save it to Firestore
  and use Expo's Push API or Firebase Cloud Messaging to send server-side pushes
- Local reminders can be scheduled via `services/notifications.ts → scheduleDecisionReminder()`

---

## Environment Variables

All config lives in `app.json → extra`. For CI/CD, use EAS Secrets:

```bash
eas secret:create --name FIREBASE_API_KEY --value "your_key"
```

Then reference via `process.env.FIREBASE_API_KEY` in `app.config.js` (convert
`app.json` to `app.config.ts` if you need env var interpolation).

---

## Checklist Before Store Submission

- [ ] Replace all `YOUR_*` placeholders in `app.json` and `eas.json`
- [ ] Add real `icon.png` (1024×1024), `splash.png`, `adaptive-icon.png`
- [ ] Add `notification-icon.png` (96×96, white on transparent)
- [ ] Lock down Firestore security rules
- [ ] Set RevenueCat sandbox to production mode
- [ ] Test IAP on a physical device (simulators cannot purchase)
- [ ] Test push on a physical device
- [ ] Review Apple/Google privacy policy requirements (you collect email — declare this)
- [ ] Add a Privacy Policy URL to both store listings
