import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, LogIn } from 'lucide-react';
const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate('/dashboard');
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-fit-gray p-4 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop')"}}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative card-neumorphic max-w-md w-full p-8 space-y-8 animate-fade-in">
        <div className="text-center">
          <Dumbbell className="w-12 h-12 text-fit-green mx-auto mb-4" />
          <h1 className="text-3xl font-display text-gray-800">Welcome Back</h1>
          <p className="text-body">Login to continue your fitness journey</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <Label htmlFor="email" className="text-gray-600 font-semibold mb-2 block">Email or Mobile</Label>
            <Input id="email" type="email" placeholder="your.email@example.com" className="input-neumorphic" required />
          </div>
          <div>
            <Label htmlFor="password"  className="text-gray-600 font-semibold mb-2 block">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" className="input-neumorphic" required />
          </div>
          <Button type="submit" className="btn-neumorphic !text-white !bg-fit-green hover:!text-white w-full !py-4 text-lg">
            <LogIn className="w-5 h-5 mr-2" />
            Login
          </Button>
        </form>
        <div className="text-center text-gray-600">
          <p>Don't have an account? <a href="#" onClick={(e) => {e.preventDefault(); navigate('/register')}} className="font-semibold text-fit-blue hover:underline">Register</a></p>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;