import { MealPlan, WorkoutPlan } from './types';
export const mockMealPlan: MealPlan = {
  breakfast: {
    name: "Oats Upma",
    description: "A savory and healthy breakfast made with rolled oats, vegetables, and mild Indian spices. A great start to your day.",
    calories: 350,
    protein: 12,
    price: 60,
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983d34?q=80&w=870&auto=format&fit=crop"
  },
  lunch: {
    name: "Dal Tadka with Brown Rice & Salad",
    description: "A classic comfort meal. Yellow lentils tempered with spices, served with fiber-rich brown rice and a fresh cucumber-tomato salad.",
    calories: 550,
    protein: 25,
    price: 150,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=774&auto=format&fit=crop"
  },
  snacks: {
    name: "Sprouts Chaat",
    description: "A tangy and nutritious snack made from sprouted moong beans, chopped onions, tomatoes, and a squeeze of lemon.",
    calories: 200,
    protein: 15,
    price: 50,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=774&auto=format&fit=crop"
  },
  dinner: {
    name: "Paneer Tikka (Grilled)",
    description: "Cubes of paneer marinated in yogurt and spices, grilled to perfection with bell peppers and onions. Light yet satisfying.",
    calories: 450,
    protein: 30,
    price: 180,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=774&auto=format&fit=crop"
  }
};
export const mockWorkoutPlan: WorkoutPlan = [
  {
    day: "Day 1",
    workout: [
      { name: "Surya Namaskar (Sun Salutation)", sets: 5, reps: "rounds", description: "A sequence of 12 yoga poses to warm up the entire body." },
      { name: "Push-ups (Dand)", sets: 3, reps: "10-12 reps", description: "Classic bodyweight exercise for chest, shoulders, and triceps." },
      { name: "Squats (Baithak)", sets: 3, reps: "15-20 reps", description: "Targets the entire lower body, including quads, hamstrings, and glutes." }
    ],
    intensity: "medium"
  },
  {
    day: "Day 2",
    workout: [
      { name: "Jogging/Running", sets: 1, reps: "20-30 mins", description: "Outdoor or treadmill running for cardiovascular health." },
      { name: "Plank", sets: 3, reps: "45-60 seconds", description: "Core strengthening exercise." }
    ],
    intensity: "medium"
  },
  {
    day: "Day 3",
    workout: [
      { name: "Yoga Flow", sets: 1, reps: "30 mins", description: "A series of connected yoga poses focusing on flexibility and balance." },
      { name: "Lunges", sets: 3, reps: "12-15 reps per leg", description: "Excellent for strengthening legs and improving stability." }
    ],
    intensity: "low"
  },
  {
    day: "Day 4",
    workout: [],
    intensity: "low"
  },
  {
    day: "Day 5",
    workout: [
      { name: "Jumping Jacks", sets: 3, reps: "60 seconds", description: "Full body cardio exercise to get your heart rate up." },
      { name: "Crunches", sets: 3, reps: "20 reps", description: "Abdominal exercise to strengthen the core." },
      { name: "Glute Bridges", sets: 3, reps: "15 reps", description: "Targets glutes and lower back." }
    ],
    intensity: "medium"
  },
  {
    day: "Day 6",
    workout: [
      { name: "Mountain Climbers", sets: 4, reps: "30 seconds", description: "A high-intensity exercise that works your core, legs, and shoulders." },
      { name: "Burpees", sets: 3, reps: "10 reps", description: "A full-body strength and cardio exercise." }
    ],
    intensity: "high"
  },
  {
    day: "Day 7",
    workout: [
      { name: "Stretching & Mobility", sets: 1, reps: "15-20 mins", description: "Focus on full-body stretches to improve flexibility and aid recovery." }
    ],
    intensity: "low"
  }
];