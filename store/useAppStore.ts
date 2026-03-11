import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { AppSettings, Criterion, DecisionDraft, DecisionTemplate, SavedDecision } from "@/constants/types";
import { calculateDecisionSummary, sanitizeDraftForSave } from "@/utils/decision";

const DEFAULT_SETTINGS: AppSettings = {
  defaultWeight: 3,
  defaultScore: 3,
  confirmReset: true,
};

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createCriterion(settings: AppSettings, label = ""): Criterion {
  return {
    id: createId(),
    label,
    weight: settings.defaultWeight,
    optionAScore: settings.defaultScore,
    optionBScore: settings.defaultScore,
  };
}

function createEmptyDraft(settings: AppSettings): DecisionDraft {
  return {
    title: "",
    optionA: "Option A",
    optionB: "Option B",
    knownFacts: "",
    assumptions: "",
    trustedSources: "",
    learningGoal: "",
    criteria: [createCriterion(settings)],
  };
}

function createDraftFromTemplate(template: DecisionTemplate, settings: AppSettings): DecisionDraft {
  return {
    title: template.title,
    optionA: template.optionA,
    optionB: template.optionB,
    knownFacts: "",
    assumptions: "",
    trustedSources: "",
    learningGoal: "",
    criteria: template.criteria.map((label) => createCriterion(settings, label)),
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
  updateDraftField: <K extends keyof Omit<DecisionDraft, "criteria">>(field: K, value: DecisionDraft[K]) => void;
  addCriterion: () => void;
  updateCriterion: (criterionId: string, patch: Partial<Criterion>) => void;
  removeCriterion: (criterionId: string) => void;
  resetDraft: () => void;
  applyTemplate: (template: DecisionTemplate) => void;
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
      draft: createEmptyDraft(DEFAULT_SETTINGS),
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
      addCriterion: () =>
        set((state) => ({
          draft: {
            ...state.draft,
            criteria: [...state.draft.criteria, createCriterion(state.settings)],
          },
        })),
      updateCriterion: (criterionId, patch) =>
        set((state) => ({
          draft: {
            ...state.draft,
            criteria: state.draft.criteria.map((criterion) =>
              criterion.id === criterionId ? { ...criterion, ...patch } : criterion,
            ),
          },
        })),
      removeCriterion: (criterionId) =>
        set((state) => {
          const nextCriteria = state.draft.criteria.filter((criterion) => criterion.id !== criterionId);

          return {
            draft: {
              ...state.draft,
              criteria: nextCriteria.length > 0 ? nextCriteria : [createCriterion(state.settings)],
            },
          };
        }),
      resetDraft: () =>
        set((state) => ({
          draft: createEmptyDraft(state.settings),
        })),
      applyTemplate: (template) =>
        set((state) => ({
          draft: createDraftFromTemplate(template, state.settings),
        })),
      saveDraftToHistory: () => {
        const state = get();
        const cleanDraft = sanitizeDraftForSave(state.draft, state.settings);
        const summary = calculateDecisionSummary(cleanDraft);
        const winnerLabel = summary.winnerLabel;
        const entry: SavedDecision = {
          ...cleanDraft,
          id: createId(),
          savedAt: new Date().toISOString(),
          summary,
        };

        set({
          history: [entry, ...state.history],
          draft: createEmptyDraft(state.settings),
        });

        return winnerLabel;
      },
      loadDecisionIntoDraft: (decisionId) =>
        set((state) => {
          const match = state.history.find((entry) => entry.id === decisionId);
          if (!match) {
            return state;
          }

          return {
            draft: {
              title: match.title,
              optionA: match.optionA,
              optionB: match.optionB,
              knownFacts: match.knownFacts,
              assumptions: match.assumptions,
              trustedSources: match.trustedSources,
              learningGoal: match.learningGoal,
              criteria: match.criteria.map((criterion) => ({ ...criterion, id: createId() })),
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
              title: `${match.title} copy`,
              optionA: match.optionA,
              optionB: match.optionB,
              knownFacts: match.knownFacts,
              assumptions: match.assumptions,
              trustedSources: match.trustedSources,
              learningGoal: match.learningGoal,
              criteria: match.criteria.map((criterion) => ({ ...criterion, id: createId() })),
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
