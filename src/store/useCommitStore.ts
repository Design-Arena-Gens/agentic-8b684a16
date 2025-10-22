import { create } from "zustand";

type AddictionEntry = {
  habit: string;
  since: string;
  frustration: string;
  attempts: string;
  disclosure: string;
  futureBreak: string;
};

type ProgressLog = {
  date: string;
  streak: number;
  relapse: boolean;
  motivationScore: number;
};

type CommitState = {
  onboardingComplete: boolean;
  profile?: {
    name: string;
    planId?: string;
  };
  addictionEntry?: AddictionEntry;
  streakCount: number;
  longestStreak: number;
  progress: ProgressLog[];
  relapseCount: number;
  setOnboardingComplete: () => void;
  setAddictionEntry: (entry: AddictionEntry) => void;
  setPlan: (planId: string) => void;
  reportSlip: () => void;
  winDay: () => void;
};

export const useCommitStore = create<CommitState>((set) => ({
  onboardingComplete: false,
  streakCount: 6,
  longestStreak: 14,
  relapseCount: 2,
  progress: [
    { date: "Day 1", streak: 1, relapse: false, motivationScore: 64 },
    { date: "Day 2", streak: 2, relapse: false, motivationScore: 67 },
    { date: "Day 3", streak: 3, relapse: false, motivationScore: 72 },
    { date: "Day 4", streak: 4, relapse: false, motivationScore: 80 },
    { date: "Day 5", streak: 5, relapse: false, motivationScore: 85 },
    { date: "Day 6", streak: 6, relapse: false, motivationScore: 89 }
  ],
  setOnboardingComplete: () => set({ onboardingComplete: true }),
  setAddictionEntry: (entry) => set({ addictionEntry: entry }),
  setPlan: (planId) =>
    set((state) => ({
      profile: {
        name: state.profile?.name ?? "Freedom Seeker",
        planId
      }
    })),
  reportSlip: () =>
    set((state) => ({
      streakCount: 0,
      relapseCount: state.relapseCount + 1,
      progress: [
        ...state.progress,
        {
          date: `Day ${state.progress.length + 1}`,
          streak: 0,
          relapse: true,
          motivationScore: Math.max(
            40,
            (state.progress.at(-1)?.motivationScore ?? 60) - 10
          )
        }
      ]
    })),
  winDay: () =>
    set((state) => {
      const newStreak = state.streakCount + 1;
      const newLongest = Math.max(state.longestStreak, newStreak);
      return {
        streakCount: newStreak,
        longestStreak: newLongest,
        progress: [
          ...state.progress,
          {
            date: `Day ${state.progress.length + 1}`,
            streak: newStreak,
            relapse: false,
            motivationScore: Math.min(100, (state.progress.at(-1)?.motivationScore ?? 60) + 4)
          }
        ]
      };
    })
}));
