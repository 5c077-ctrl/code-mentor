import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PendingProgressItem {
  lessonId: string;
  xpEarned: number;
  completedAt: string;
}

export interface QuizPassRecord {
  score: number;
  passedAt: string;
}

interface LearnState {
  currentLessonId: string | null;
  lessonStatus: Record<string, 'completed' | 'in_progress'>;
  quizPassed: Record<string, QuizPassRecord>;
  pendingSync: PendingProgressItem[];
  setCurrentLesson: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  recordQuizPass: (lessonId: string, score: number) => void;
  queueProgressSync: (item: PendingProgressItem) => void;
  flushPendingSync: () => Promise<void>;
}

export const useLearnStore = create<LearnState>()(
  persist(
    (set, get) => ({
      currentLessonId: null,
      lessonStatus: {},
      quizPassed: {},
      pendingSync: [],

      setCurrentLesson: (lessonId) =>
        set((state) => ({
          currentLessonId: lessonId,
          lessonStatus: state.lessonStatus[lessonId]
            ? state.lessonStatus
            : { ...state.lessonStatus, [lessonId]: 'in_progress' },
        })),

      markLessonComplete: (lessonId) =>
        set((state) => ({
          lessonStatus: { ...state.lessonStatus, [lessonId]: 'completed' },
        })),

      recordQuizPass: (lessonId, score) =>
        set((state) => ({
          quizPassed: {
            ...state.quizPassed,
            [lessonId]: { score, passedAt: new Date().toISOString() },
          },
          lessonStatus: { ...state.lessonStatus, [lessonId]: 'completed' },
        })),

      queueProgressSync: (item) =>
        set((state) => {
          const exists = state.pendingSync.some((p) => p.lessonId === item.lessonId);
          return exists ? state : { pendingSync: [...state.pendingSync, item] };
        }),

      flushPendingSync: async () => {
        const items = get().pendingSync;
        if (items.length === 0 || (typeof navigator !== 'undefined' && !navigator.onLine)) {
          return;
        }

        const remaining: PendingProgressItem[] = [];
        for (const item of items) {
          try {
            const res = await fetch('/api/progress', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ lessonId: item.lessonId, xpEarned: item.xpEarned }),
            });
            if (!res.ok) {
              remaining.push(item);
            }
          } catch {
            remaining.push(item);
          }
        }
        set({ pendingSync: remaining });
      },
    }),
    {
      name: 'code-mentor-progress',
    }
  )
);
