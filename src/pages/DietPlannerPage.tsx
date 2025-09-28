import React, { useState } from 'react';
import { IndianRupee, Sparkles, Loader, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { MealPlan } from '@/lib/types';
import { toast, Toaster } from 'sonner';
import { chatService } from '@/lib/chat';
const MealCard = ({ title, meal }: { title: string; meal: MealPlan[keyof MealPlan] | null }) => {
  if (!meal) {
    return (
      <div className="card-neumorphic p-6 flex flex-col justify-center items-center h-full">
        <div className="w-full h-40 bg-fit-gray shadow-neumorphic-pressed-sm rounded-lg animate-pulse mb-4"></div>
        <div className="w-3/4 h-6 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md animate-pulse mb-2"></div>
        <div className="w-full h-4 bg-fit-gray shadow-neumorphic-pressed-sm rounded-md animate-pulse"></div>
      </div>
    );
  }
  return (
    <div className="card-neumorphic p-6 flex flex-col h-full">
      <h3 className="text-2xl font-bold text-gray-700 mb-4">{title}</h3>
      <div className="aspect-w-16 aspect-h-9 mb-4 rounded-lg overflow-hidden shadow-neumorphic-pressed-sm">
        <img src={meal.image || `https://source.unsplash.com/400x300/?${meal.name.split(' ').join(',')},indian,food`} alt={meal.name} className="w-full h-full object-cover" />
      </div>
      <h4 className="text-xl font-semibold text-fit-green">{meal.name}</h4>
      <div className="mt-2 flex-grow flex flex-col">
        <p className="text-gray-600 text-sm mb-4 flex-grow">{meal.description}</p>
        <div className="pt-4 border-t border-dark-shadow/20 flex justify-between items-center text-sm font-medium text-gray-700">
          <span>{meal.calories} kcal / {meal.protein}g protein</span>
          <span className="font-bold text-fit-blue">₹{meal.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};
const DietPlannerPage: React.FC = () => {
  const [budget, setBudget] = useState(500);
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setMealPlan(null);
    toast.info('Generating your personalized diet plan... This may take a moment.');
    try {
      const response = await fetch(`/api/chat/${chatService.getSessionId()}/diet-plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate diet plan.');
      }
      const data = await response.json();
      if (data.success && data.data) {
        setMealPlan(data.data);
        if (data.isMock) {
          toast.warning("The AI is currently busy. Here's a sample diet plan to get you started!");
        } else {
          toast.success('Your diet plan is ready!');
        }
      } else {
        throw new Error(data.error || 'Received an invalid response from the server.');
      }
    } catch (error) {
      console.error('Error generating diet plan:', error);
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="space-y-8">
        <h1 className="text-4xl font-display text-gray-800">AI Diet Planner</h1>
        <div className="card-neumorphic p-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-700">Set Your Daily Budget</h2>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-full md:w-1/2 space-y-2">
              <Label htmlFor="budget" className="text-gray-600 font-semibold">Budget (in ₹)</Label>
              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <Input
                  id="budget"
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="input-neumorphic !pl-12"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <Slider
                value={[budget]}
                onValueChange={(value) => setBudget(value[0])}
                min={100}
                max={2000}
                step={50}
              />
            </div>
          </div>
          <Button
            onClick={handleGeneratePlan}
            disabled={isLoading}
            className="btn-neumorphic !text-white !bg-fit-green hover:!text-white w-full md:w-auto !py-4 text-lg"
          >
            {isLoading ? (
              <Loader className="w-6 h-6 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-6 h-6 mr-2" />
            )}
            {isLoading ? 'Generating...' : 'Generate My Diet Plan'}
          </Button>
        </div>
        {isLoading && !mealPlan && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <MealCard title="Breakfast" meal={null} />
            <MealCard title="Lunch" meal={null} />
            <MealCard title="Snacks" meal={null} />
            <MealCard title="Dinner" meal={null} />
          </div>
        )}
        {mealPlan && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-display text-gray-800 text-center">Your Personalized Meal Plan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <MealCard title="Breakfast" meal={mealPlan.breakfast} />
              <MealCard title="Lunch" meal={mealPlan.lunch} />
              <MealCard title="Snacks" meal={mealPlan.snacks} />
              <MealCard title="Dinner" meal={mealPlan.dinner} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default DietPlannerPage;