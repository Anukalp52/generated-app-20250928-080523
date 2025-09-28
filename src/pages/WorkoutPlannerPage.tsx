import React, { useState } from 'react';
import { Dumbbell, Sparkles, Loader, Zap, Flame, Snowflake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { WorkoutPlan, WorkoutDay } from '@/lib/types';
import { toast, Toaster } from 'sonner';
import { chatService } from '@/lib/chat';
import { Badge } from '@/components/ui/badge';
const intensityMap = {
  low: { icon: Snowflake, color: 'bg-blue-200 text-blue-800', label: 'Low' },
  medium: { icon: Flame, color: 'bg-yellow-200 text-yellow-800', label: 'Medium' },
  high: { icon: Zap, color: 'bg-red-200 text-red-800', label: 'High' },
};
const WorkoutDayView = ({ dayPlan }: { dayPlan: WorkoutDay }) => {
  const intensity = intensityMap[dayPlan.intensity] || intensityMap.medium;
  const isRestDay = !dayPlan.workout || dayPlan.workout.length === 0;
  return (
    <AccordionItem value={dayPlan.day} className="border-none">
      <AccordionTrigger className="btn-neumorphic w-full text-left hover:no-underline hover:text-fit-green [&[data-state=open]]:active">
        <div className="flex justify-between items-center w-full p-2">
          <span className="text-lg font-semibold">{dayPlan.day}</span>
          {!isRestDay && (
            <Badge className={`${intensity.color} border-none`}>
              <intensity.icon className="w-4 h-4 mr-1" />
              {intensity.label} Intensity
            </Badge>
          )}
        </div>
      </AccordionTrigger>
      <AccordionContent className="pt-4 px-2">
        <div className="bg-fit-gray shadow-neumorphic-pressed rounded-lg p-6 space-y-4">
          {isRestDay ? (
            <p className="text-center text-gray-600 font-medium">Rest Day - a great time for light stretching or a walk!</p>
          ) : (
            dayPlan.workout.map((exercise, index) => (
              <div key={index} className="pb-4 border-b border-dark-shadow/20 last:border-b-0">
                <h4 className="font-bold text-fit-green">{exercise.name}</h4>
                <p className="text-sm text-gray-700 font-semibold">{exercise.sets} sets of {exercise.reps}</p>
                <p className="text-sm text-gray-600 mt-1">{exercise.description}</p>
              </div>
            ))
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
const WorkoutPlannerPage: React.FC = () => {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setWorkoutPlan(null);
    toast.info('Crafting your personalized workout plan...');
    try {
      const response = await fetch(`/api/chat/${chatService.getSessionId()}/workout-plan`, {
        method: 'POST',
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate workout plan.');
      }
      const data = await response.json();
      if (data.success && data.data) {
        setWorkoutPlan(data.data);
        if (data.isMock) {
          toast.warning("The AI is currently busy. Here's a sample workout plan to get you started!");
        } else {
          toast.success('Your weekly workout plan is ready!');
        }
      } else {
        throw new Error(data.error || 'Received an invalid response from the server.');
      }
    } catch (error) {
      console.error('Error generating workout plan:', error);
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="space-y-8">
        <h1 className="text-4xl font-display text-gray-800">AI Workout Planner</h1>
        <div className="card-neumorphic p-8 text-center">
          <Dumbbell className="w-12 h-12 text-fit-green mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700">Ready to Sweat?</h2>
          <p className="text-body max-w-xl mx-auto mt-2">
            Get a personalized 7-day workout plan based on your profile, featuring Indian-style exercises to help you reach your goals.
          </p>
          <Button
            onClick={handleGeneratePlan}
            disabled={isLoading}
            className="btn-neumorphic !text-white !bg-fit-green hover:!text-white mt-6 !py-4 text-lg"
          >
            {isLoading ? (
              <Loader className="w-6 h-6 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-6 h-6 mr-2" />
            )}
            {isLoading ? 'Generating Plan...' : 'Generate My 7-Day Workout Plan'}
          </Button>
        </div>
        {isLoading && !workoutPlan && (
          <div className="space-y-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="card-neumorphic p-4 h-16 animate-pulse"></div>
            ))}
          </div>
        )}
        {workoutPlan && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-display text-gray-800 text-center">Your Weekly Schedule</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {workoutPlan.map((dayPlan) => (
                <WorkoutDayView key={dayPlan.day} dayPlan={dayPlan} />
              ))}
            </Accordion>
          </div>
        )}
      </div>
    </>
  );
};
export default WorkoutPlannerPage;