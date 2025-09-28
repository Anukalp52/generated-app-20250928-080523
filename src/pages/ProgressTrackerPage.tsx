import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/lib/store';
import { toast, Toaster } from 'sonner';
import { Flame, Trophy, Target, Weight, TrendingUp } from 'lucide-react';
import { differenceInDays, startOfMonth, isSameDay } from 'date-fns';
const weightSchema = z.object({
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be 300kg or less'),
});
const BadgeCard = ({ icon: Icon, title, description, color, isAchieved }) => {
  if (!isAchieved) return null;
  return (
    <div className="card-neumorphic p-6 flex items-center gap-4 animate-fade-in">
      <div className={`p-3 rounded-full shadow-neumorphic-pressed-sm ${color}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div>
        <h3 className="font-bold text-lg text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};
const ProgressTrackerPage: React.FC = () => {
  const { progress, addProgressEntry, userProfile } = useAppStore();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{ weight: number }>({
    resolver: zodResolver(weightSchema),
  });
  const onSubmit = async (data: { weight: number }) => {
    const newEntry = {
      date: new Date().toISOString(),
      weight: data.weight,
    };
    await addProgressEntry(newEntry);
    toast.success('Weight logged successfully!');
    reset({ weight: undefined });
  };
  const formattedData = progress.map(p => ({
    date: new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
    weight: p.weight,
  }));
  const achievements = useMemo(() => {
    if (progress.length === 0) {
      return { hasLost5kg: false, weightChange: '0.0', has5DayStreak: false, currentStreak: 0, isConsistent: false };
    }
    const startingWeight = userProfile?.weight || progress[0].weight;
    const currentWeight = progress[progress.length - 1].weight;
    const weightChange = currentWeight - startingWeight;
    let currentStreak = 0;
    const sortedDates = progress.map(p => new Date(p.date)).sort((a, b) => b.getTime() - a.getTime());
    if (differenceInDays(new Date(), sortedDates[0]) <= 1) {
      currentStreak = 1;
      for (let i = 0; i < sortedDates.length - 1; i++) {
        if (differenceInDays(sortedDates[i], sortedDates[i + 1]) === 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }
    const hasLoggedThisMonth = progress.some(p => isSameDay(startOfMonth(new Date(p.date)), startOfMonth(new Date())));
    return {
      hasLost5kg: userProfile?.fitnessGoal === 'weightLoss' && weightChange <= -5,
      weightChange: Math.abs(weightChange).toFixed(1),
      has5DayStreak: currentStreak >= 5,
      currentStreak,
      isConsistent: hasLoggedThisMonth,
    };
  }, [progress, userProfile]);
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="space-y-8">
        <h1 className="text-4xl font-display text-gray-800">Progress Tracker</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 card-neumorphic p-8">
            <h2 className="text-2xl font-bold text-gray-700 mb-6">Weight History</h2>
            {progress.length > 0 ? (
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
                    <XAxis dataKey="date" stroke="#555" />
                    <YAxis stroke="#555" domain={['dataMin - 5', 'dataMax + 5']} />
                    <Tooltip contentStyle={{ backgroundColor: '#e0e0e0', border: 'none', borderRadius: '1rem', boxShadow: 'var(--tw-shadow-neumorphic-raised-sm)' }} />
                    <Legend />
                    <Line type="monotone" dataKey="weight" stroke="rgb(60 179 113)" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex flex-col items-center justify-center text-center">
                <TrendingUp className="w-16 h-16 text-gray-400 mb-4" />
                <h3 className="text-xl font-bold text-gray-700">No Progress Logged Yet</h3>
                <p className="text-body max-w-sm mt-2">Start your journey by logging your current weight in the form beside this chart.</p>
              </div>
            )}
          </div>
          <div className="card-neumorphic p-8">
            <h2 className="text-2xl font-bold text-gray-700 mb-6">Log Today's Weight</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="weight" className="text-gray-600 font-semibold mb-2 block">Current Weight (kg)</Label>
                <Input id="weight" type="number" step="0.1" {...register('weight', { valueAsNumber: true })} className="input-neumorphic" placeholder="e.g., 70.5" />
                {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight.message}</p>}
              </div>
              <Button type="submit" className="btn-neumorphic !text-white !bg-fit-green hover:!text-white w-full">
                <Weight className="w-5 h-5 mr-2" />
                Log Weight
              </Button>
            </form>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-3xl font-display text-gray-800 text-center">Your Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BadgeCard
              icon={Flame}
              title="Workout Streak"
              description={`You're on a ${achievements.currentStreak} day streak! Keep the fire burning.`}
              color="bg-orange-500"
              isAchieved={achievements.has5DayStreak}
            />
            <BadgeCard
              icon={Trophy}
              title="Consistency Champ"
              description="You've logged your progress this month. Consistency is key!"
              color="bg-yellow-500"
              isAchieved={achievements.isConsistent}
            />
            <BadgeCard
              icon={Target}
              title="First 5kg Lost!"
              description={`You've lost ${achievements.weightChange} kg. Amazing progress!`}
              color="bg-fit-blue"
              isAchieved={achievements.hasLost5kg}
            />
          </div>
        </div>
      </div>
    </>
  );
};
export default ProgressTrackerPage;