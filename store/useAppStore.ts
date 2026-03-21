import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { AppSettings, DecisionDraft, SavedDecision } from "@/constants/types";
import { sanitizeDraftForSave } from "@/utils/decision";

const DEFAULT_SETTINGS: AppSettings = {
  confirmReset: true,
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEmptyDraft(): DecisionDraft {
  return {
    decisionPrompt: "",
    urgency: null,
    facts: "",
    assumptions: "",
    feelings: "",
    worstRealisticOutcome: "",
    canHandleWorstCase: null,
    bestRealisticOutcome: "",
    leaning: "",
    whyThisChoice: "",
    oppositeMostLikelyOutcome: "",
    counterfactualResult: null,
    finalDecision: "",
    reviewDueAt: "",
  };
}

type AppState = {
  hydrated: boolean;
  draft: DecisionDraft;
  history: SavedDecision[];
  settings: AppSettings;
  hasPro: boolean;
  completedLessonIds: string[];
  setHydrated: (hydrated: boolean) => void;
  updateDraftField: <K extends keyof DecisionDraft>(field: K, value: DecisionDraft[K]) => void;
  resetDraft: () => void;
  saveDraftToHistory: () => string;
  loadDecisionIntoDraft: (decisionId: string) => void;
  duplicateDecisionToDraft: (decisionId: string) => void;
  deleteDecision: (decisionId: string) => void;
  clearHistory: () => void;
  unlockPro: () => void;
  completeLesson: (lessonId: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      draft: createEmptyDraft(),
      history: [],
      settings: DEFAULT_SETTINGS,
      hasPro: false,
      completedLessonIds: [],
      setHydrated: (hydrated) => set({ hydrated }),
      updateDraftField: (field, value) =>
        set((state) => ({
          draft: {
            ...state.draft,
            [field]: value,
          },
        })),
      resetDraft: () =>
        set({
          draft: createEmptyDraft(),
        }),
      saveDraftToHistory: () => {
        const state = get();
        const cleanDraft = sanitizeDraftForSave(state.draft);
        const now = new Date().toISOString();
        const entry: SavedDecision = {
          ...cleanDraft,
          id: createId(),
          createdAt: now,
          updatedAt: now,
        };

        set({
          history: [entry, ...state.history],
          draft: createEmptyDraft(),
        });

        return entry.finalDecision;
      },
      loadDecisionIntoDraft: (decisionId) =>
        set((state) => {
          const match = state.history.find((entry) => entry.id === decisionId);
          if (!match) {
            return state;
          }

          return {
            draft: {
              decisionPrompt: match.decisionPrompt,
              urgency: match.urgency,
              facts: match.facts,
              assumptions: match.assumptions,
              feelings: match.feelings,
              worstRealisticOutcome: match.worstRealisticOutcome,
              canHandleWorstCase: match.canHandleWorstCase,
              bestRealisticOutcome: match.bestRealisticOutcome,
              leaning: match.leaning,
              whyThisChoice: match.whyThisChoice,
              oppositeMostLikelyOutcome: match.oppositeMostLikelyOutcome,
              counterfactualResult: match.counterfactualResult,
              finalDecision: match.finalDecision,
              reviewDueAt: match.reviewDueAt,
            },
          };
        }),
      duplicateDecisionToDraft: (decisionId) =>
        set((state) => {
          const match = state.history.find((entry) => entry.id === decisionId);
          if (!match) {
            return state;
          }

          return {
            draft: {
              decisionPrompt: `${match.decisionPrompt} copy`,
              urgency: match.urgency,
              facts: match.facts,
              assumptions: match.assumptions,
              feelings: match.feelings,
              worstRealisticOutcome: match.worstRealisticOutcome,
              canHandleWorstCase: match.canHandleWorstCase,
              bestRealisticOutcome: match.bestRealisticOutcome,
              leaning: match.leaning,
              whyThisChoice: match.whyThisChoice,
              oppositeMostLikelyOutcome: match.oppositeMostLikelyOutcome,
              counterfactualResult: match.counterfactualResult,
              finalDecision: "",
              reviewDueAt: match.reviewDueAt,
            },
          };
        }),
      deleteDecision: (decisionId) =>
        set((state) => ({
          history: state.history.filter((entry) => entry.id !== decisionId),
        })),
      clearHistory: () => set({ history: [] }),
      unlockPro: () => set({ hasPro: true }),
      completeLesson: (lessonId) =>
        set((state) => ({
          completedLessonIds: state.completedLessonIds.includes(lessonId)
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId],
        })),
      updateSettings: (patch) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ...patch,
          },
        })),
    }),
    {
      name: "the-decider-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        draft: state.draft,
        history: state.history,
        settings: state.settings,
        hasPro: state.hasPro,
        completedLessonIds: state.completedLessonIds,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
