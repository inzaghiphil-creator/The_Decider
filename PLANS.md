# Execution Plan

## Decision Flow v1.1

1. Identify impacted modules and invariants
   - `constants/types.ts`
   - `store/useAppStore.ts`
   - `utils/decision.ts`
   - `app/(tabs)/index.tsx`
   - `app/(tabs)/history.tsx`
   - Invariants:
     - doc wording is authoritative
     - counterfactual follow-up must branch by answer
     - saved state must support the locked fields

2. Implement the smallest safe end-to-end flow change
   - replace the current weighted-matrix decision draft with the v1.1 prompt model
   - add counterfactual branching and review pause behavior
   - keep history load/duplicate/delete working

3. Run focused verification
   - `npm run lint`
   - `npm run type-check`

4. Conclude with manual walkthrough guidance
   - note that the required 3 real-world walkthroughs still need human validation
