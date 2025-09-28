import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserProfile } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { toast, Toaster } from 'sonner';
import { chatService } from '@/lib/chat';
import { useAppStore } from '@/lib/store';
const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(12, 'Must be at least 12').max(100, 'Must be 100 or less'),
  gender: z.enum(['male', 'female', 'other']),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be 300kg or less'),
  height: z.number().min(100, 'Height must be at least 100cm').max(250, 'Height must be 250cm or less'),
  fitnessGoal: z.enum(['weightLoss', 'muscleGain', 'generalFitness']),
  dietaryPreference: z.enum(['veg', 'nonVeg']),
  dietaryRestrictions: z.array(z.string()).optional(),
  favoriteCuisines: z.string().optional(),
});
const dietaryOptions = [
  { id: 'jain', label: 'Jain' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'glutenFree', label: 'Gluten-Free' },
  { id: 'dairyFree', label: 'Dairy-Free' },
];
const ProfilePage: React.FC = () => {
  const { userProfile, setProfile } = useAppStore();
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<UserProfile>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: '',
      age: 25,
      gender: 'male',
      weight: 70,
      height: 175,
      fitnessGoal: 'generalFitness',
      dietaryPreference: 'veg',
      dietaryRestrictions: [],
      favoriteCuisines: '',
    },
  });
  useEffect(() => {
    if (userProfile) {
      reset(userProfile);
    }
  }, [userProfile, reset]);
  const onSubmit = async (data: UserProfile) => {
    const promise = fetch(`/api/chat/${chatService.getSessionId()}/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(res => {
      if (!res.ok) throw new Error('Failed to save profile.');
      return res.json();
    }).then(json => {
      if (json.success && json.data) {
        setProfile(json.data); // Update global state on success
      } else {
        throw new Error(json.error || 'Failed to save profile.');
      }
    });
    toast.promise(promise, {
      loading: 'Saving your profile...',
      success: 'Profile saved successfully!',
      error: (err) => err.message || 'Failed to save profile.',
    });
  };
  return (
    <>
      <Toaster richColors position="top-center" />
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-display text-gray-800 mb-8">Your Profile</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="card-neumorphic p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Personal Details */}
            <div className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-600 font-semibold mb-2 block">Name</Label>
                <Input id="name" {...register('name')} className="input-neumorphic" />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="age" className="text-gray-600 font-semibold mb-2 block">Age</Label>
                <Input id="age" type="number" {...register('age', { valueAsNumber: true })} className="input-neumorphic" />
                {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
              </div>
              <div>
                <Label className="text-gray-600 font-semibold mb-2 block">Gender</Label>
                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="input-neumorphic !p-0"><div className="p-4"><SelectValue placeholder="Select gender" /></div></SelectTrigger>
                      <SelectContent className="bg-fit-gray shadow-neumorphic-raised border-0">
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>
            {/* Physical Metrics */}
            <div className="space-y-6">
              <div>
                <Label htmlFor="weight" className="text-gray-600 font-semibold mb-2 block">Weight (kg)</Label>
                <Input id="weight" type="number" {...register('weight', { valueAsNumber: true })} className="input-neumorphic" />
                {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight.message}</p>}
              </div>
              <div>
                <Label htmlFor="height" className="text-gray-600 font-semibold mb-2 block">Height (cm)</Label>
                <Input id="height" type="number" {...register('height', { valueAsNumber: true })} className="input-neumorphic" />
                {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height.message}</p>}
              </div>
              <div>
                <Label className="text-gray-600 font-semibold mb-2 block">Fitness Goal</Label>
                <Controller
                  name="fitnessGoal"
                  control={control}
                  render={({ field }) => (
                     <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="input-neumorphic !p-0"><div className="p-4"><SelectValue placeholder="Select goal" /></div></SelectTrigger>
                      <SelectContent className="bg-fit-gray shadow-neumorphic-raised border-0">
                        <SelectItem value="weightLoss">Weight Loss</SelectItem>
                        <SelectItem value="muscleGain">Muscle Gain</SelectItem>
                        <SelectItem value="generalFitness">General Fitness</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>
          </div>
          {/* Dietary Preferences */}
          <div className="space-y-6">
            <div>
              <Label className="text-gray-600 font-semibold mb-2 block">Dietary Preference</Label>
              <Controller
                name="dietaryPreference"
                control={control}
                render={({ field }) => (
                  <RadioGroup onValueChange={field.onChange} value={field.value} className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="veg" id="veg" />
                      <Label htmlFor="veg">Vegetarian</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="nonVeg" id="nonVeg" />
                      <Label htmlFor="nonVeg">Non-Vegetarian</Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>
            <div>
              <Label className="text-gray-600 font-semibold mb-2 block">Dietary Restrictions</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {dietaryOptions.map((item) => (
                  <Controller
                    key={item.id}
                    name="dietaryRestrictions"
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id={item.id}
                          checked={field.value?.includes(item.id)}
                          onCheckedChange={(checked) => {
                            return checked
                              ? field.onChange([...(field.value || []), item.id])
                              : field.onChange(field.value?.filter((value) => value !== item.id));
                          }}
                        />
                        <Label htmlFor={item.id}>{item.label}</Label>
                      </div>
                    )}
                  />
                ))}
              </div>
            </div>
             <div>
                <Label htmlFor="favoriteCuisines" className="text-gray-600 font-semibold mb-2 block">Favorite Indian Cuisines (comma-separated)</Label>
                <Input id="favoriteCuisines" {...register('favoriteCuisines')} className="input-neumorphic" placeholder="e.g., Punjabi, South Indian" />
              </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit" className="btn-neumorphic !text-white !bg-fit-green hover:!text-white w-full md:w-auto">Save Profile</Button>
          </div>
        </form>
      </div>
    </>
  );
};
export default ProfilePage;