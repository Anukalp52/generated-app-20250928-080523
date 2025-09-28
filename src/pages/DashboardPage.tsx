import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, Dumbbell, Zap, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import DashboardSkeleton from '@/components/DashboardSkeleton';
const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { userProfile, mealPlan, workoutPlan, isInitialized } = useAppStore();
  if (!isInitialized) {
    return <DashboardSkeleton />;
  }
  const getTodayIndex = () => {
    // In a real app, this would be more robust. For now, it's day 1.
    return 0;
  };
  const todayWorkout = workoutPlan ? workoutPlan[getTodayIndex()] : null;
  const greetingName = userProfile?.name ? `, ${userProfile.name.split(' ')[0]}` : '';
  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-4xl font-display text-gray-800">Welcome Back{greetingName}!</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Today's Workout */}
        <div className="card-neumorphic space-y-4 flex flex-col">
          <div className="flex items-center gap-4">
            <Dumbbell className="w-8 h-8 text-fit-green" />
            <h2 className="text-2xl font-bold text-gray-700">Today's Workout</h2>
          </div>
          {todayWorkout ? (
            <>
              <p className="text-body font-semibold">{todayWorkout.day}: {todayWorkout.workout.length > 0 ? todayWorkout.workout[0].name : 'Rest Day'}</p>
              <ul className="space-y-2 text-gray-600 flex-grow">
                {todayWorkout.workout.slice(0, 3).map((ex, i) => (
                  <li key={i}>{ex.name}: {ex.sets} sets of {ex.reps}</li>
                ))}
                {todayWorkout.workout.length > 3 && <li>...and more</li>}
              </ul>
              <Button onClick={() => navigate('/workout-planner')} className="btn-neumorphic mt-4 w-full">
                View Full Workout <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </>
          ) : (
            <div className="text-center flex-grow flex flex-col justify-center items-center">
              <p className="text-body mb-4">No workout plan generated yet.</p>
              <Button onClick={() => navigate('/workout-planner')} className="btn-neumorphic !text-white !bg-fit-green hover:!text-white">
                Generate Workout Plan
              </Button>
            </div>
          )}
        </div>
        {/* Today's Meal Plan */}
        <div className="card-neumorphic space-y-4 flex flex-col">
          <div className="flex items-center gap-4">
            <UtensilsCrossed className="w-8 h-8 text-fit-blue" />
            <h2 className="text-2xl font-bold text-gray-700">Today's Meal Plan</h2>
          </div>
          {mealPlan ? (
            <>
              <p className="text-body font-semibold">
                Total: {(mealPlan.breakfast.calories + mealPlan.lunch.calories + mealPlan.snacks.calories + mealPlan.dinner.calories).toFixed(0)} kcal
              </p>
              <ul className="space-y-2 text-gray-600 flex-grow">
                <li>Breakfast: {mealPlan.breakfast.name}</li>
                <li>Lunch: {mealPlan.lunch.name}</li>
                <li>Dinner: {mealPlan.dinner.name}</li>
              </ul>
              <Button onClick={() => navigate('/diet-planner')} className="btn-neumorphic mt-4 w-full">
                View Full Diet Plan <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </>
          ) : (
            <div className="text-center flex-grow flex flex-col justify-center items-center">
              <p className="text-body mb-4">No diet plan generated yet.</p>
              <Button onClick={() => navigate('/diet-planner')} className="btn-neumorphic !text-white !bg-fit-blue hover:!text-white">
                Generate Diet Plan
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Motivational Quote */}
      <div className="card-neumorphic text-center">
        <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
        <p className="text-xl italic text-gray-700">"The only bad workout is the one that didn't happen."</p>
      </div>
    </div>
  );
};
export default DashboardPage;