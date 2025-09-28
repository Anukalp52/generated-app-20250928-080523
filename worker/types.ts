export interface ApiResponse<T = unknown> { success: boolean; data?: T; error?: string; }
export interface WeatherResult {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
}
export interface MCPResult {
  content: string;
}
export interface ErrorResult {
  error: string;
}
export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  id: string;
  toolCalls?: ToolCall[];
}
export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
  result?: unknown;
}
export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  fitnessGoal: 'weightLoss' | 'muscleGain' | 'generalFitness';
  dietaryPreference: 'veg' | 'nonVeg';
  dietaryRestrictions?: string[];
  favoriteCuisines: string;
}
export interface Meal {
  name: string;
  description: string;
  calories: number;
  protein: number;
  price: number;
  image?: string;
}
export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  snacks: Meal;
  dinner: Meal;
}
export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  description: string;
}
export interface WorkoutDay {
  day: string;
  workout: Exercise[];
  intensity: 'low' | 'medium' | 'high';
}
export type WorkoutPlan = WorkoutDay[];
export interface ProgressEntry {
  date: string; // ISO string format
  weight: number;
}
export interface ChatState {
  messages: Message[];
  sessionId: string;
  isProcessing: boolean;
  model: string;
  streamingMessage?: string;
  userProfile: UserProfile | null;
  mealPlan: MealPlan | null;
  workoutPlan: WorkoutPlan | null;
  progress: ProgressEntry[];
}
export interface SessionInfo {
  id: string;
  title: string;
  createdAt: number;
  lastActive: number;
}
export interface Tool {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, unknown>;
    required: string[];
  };
}