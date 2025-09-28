import { create } from 'zustand';
import { UserProfile, MealPlan, WorkoutPlan, ProgressEntry } from './types';
import { chatService } from './chat';
interface AppState {
  isInitialized: boolean;
  userProfile: UserProfile | null;
  mealPlan: MealPlan | null;
  workoutPlan: WorkoutPlan | null;
  progress: ProgressEntry[];
  fetchInitialData: () => Promise<void>;
  addProgressEntry: (entry: ProgressEntry) => Promise<void>;
  setProfile: (profile: UserProfile) => void;
  setPlans: (plans: { mealPlan: MealPlan | null; workoutPlan: WorkoutPlan | null }) => void;
}
export const useAppStore = create<AppState>((set, get) => ({
  isInitialized: false,
  userProfile: null,
  mealPlan: null,
  workoutPlan: null,
  progress: [],
  setProfile: (profile) => set({ userProfile: profile }),
  setPlans: (plans) => set({ mealPlan: plans.mealPlan, workoutPlan: plans.workoutPlan }),
  fetchInitialData: async () => {
    try {
      const sessionId = chatService.getSessionId();
      const [profileRes, plansRes, progressRes] = await Promise.all([
        fetch(`/api/chat/${sessionId}/profile`),
        fetch(`/api/chat/${sessionId}/latest-plans`),
        fetch(`/api/chat/${sessionId}/progress`),
      ]);
      if (profileRes.ok) {
        const { data } = await profileRes.json();
        if (data) set({ userProfile: data });
      }
      if (plansRes.ok) {
        const { data } = await plansRes.json();
        if (data) set({ mealPlan: data.mealPlan, workoutPlan: data.workoutPlan });
      }
      if (progressRes.ok) {
        const { data } = await progressRes.json();
        if (data) set({ progress: data });
      }
    } catch (error) {
      console.error("Failed to fetch initial app data:", error);
    } finally {
      set({ isInitialized: true });
    }
  },
  addProgressEntry: async (entry: ProgressEntry) => {
    try {
      const response = await fetch(`/api/chat/${chatService.getSessionId()}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      if (response.ok) {
        const { data } = await response.json();
        set({ progress: data });
      } else {
        throw new Error('Failed to save progress');
      }
    } catch (error) {
      console.error("Failed to add progress entry:", error);
      // Optionally re-throw or handle error state in UI
    }
  },
}));