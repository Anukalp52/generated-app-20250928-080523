export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  fitnessGoal: 'weightLoss' | 'muscleGain' | 'generalFitness';
  dietaryPreference: 'veg' | 'nonVeg';
  dietaryRestrictions?: string[];
  favoriteCuisines?: string;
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