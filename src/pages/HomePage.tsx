import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, BrainCircuit, IndianRupee, BarChart } from 'lucide-react';
import { Button } from '@/components/ui/button';
const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="card-neumorphic p-8 text-center hover:-translate-y-2">
    <div className="inline-block p-4 bg-fit-gray rounded-full shadow-neumorphic-pressed mb-4">
      <Icon className="w-10 h-10 text-fit-green" />
    </div>
    <h3 className="text-2xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-body">{description}</p>
  </div>
);
export function HomePage() {
  const navigate = useNavigate();
  return (
    <main className="min-h-screen bg-fit-gray text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex justify-between items-center py-8">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-fit-green" />
            <h1 className="text-3xl font-display font-bold text-fit-green">FitBharat</h1>
          </div>
          <div className="space-x-4">
            <Button onClick={() => navigate('/login')} className="btn-neumorphic">Login</Button>
            <Button onClick={() => navigate('/register')} className="btn-neumorphic !text-white !bg-fit-green hover:!text-white">Register</Button>
          </div>
        </header>
        {/* Hero Section */}
        <section className="text-center py-24">
          <h2 className="text-display leading-tight max-w-4xl mx-auto">
            AI-Powered <span className="text-fit-green">Indian</span> Fitness & Nutrition Planner
          </h2>
          <p className="text-body max-w-2xl mx-auto mt-6">
            Achieve your health goals with personalized workout and diet plans, crafted by AI for the Indian lifestyle.
          </p>
          <div className="mt-10">
            <Button onClick={() => navigate('/register')} size="lg" className="btn-neumorphic !text-white !bg-fit-green hover:!text-white !px-12 !py-6 text-xl">
              Start Your Journey
            </Button>
          </div>
        </section>
        {/* Features Section */}
        <section className="py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <FeatureCard 
              icon={BrainCircuit}
              title="AI-Driven Workouts"
              description="Get custom workout plans including Yoga, Surya Namaskar, and bodyweight exercises tailored to your fitness level."
            />
            <FeatureCard 
              icon={IndianRupee}
              title="Personalized Indian Meals"
              description="Enjoy delicious and healthy Indian meal plans that fit your dietary needs and budget, from Poha to Paneer Tikka."
            />
            <FeatureCard 
              icon={BarChart}
              title="Progress Tracking"
              description="Visualize your success with intuitive charts and graphs. Earn badges and stay motivated on your fitness journey."
            />
          </div>
        </section>
      </div>
      <footer className="text-center py-8 mt-16 border-t-2 border-dark-shadow/20">
        <p className="text-gray-600">Built with ��️ at Cloudflare</p>
      </footer>
    </main>
  );
}