import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, UserPlus } from 'lucide-react';
const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be a registration call.
    // For this mock, we'll just log the user in.
    login();
    navigate('/profile'); // Redirect to profile page on first registration
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-fit-gray p-4 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1540496905036-5937c10647cc?q=80&w=2070&auto=format&fit=crop')"}}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative card-neumorphic max-w-md w-full p-8 space-y-8 animate-fade-in">
        <div className="text-center">
          <Dumbbell className="w-12 h-12 text-fit-green mx-auto mb-4" />
          <h1 className="text-3xl font-display text-gray-800">Create Your Account</h1>
          <p className="text-body">Join FitBharat and start your fitness journey today!</p>
        </div>
        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <Label htmlFor="email" className="text-gray-600 font-semibold mb-2 block">Email or Mobile</Label>
            <Input id="email" type="email" placeholder="your.email@example.com" className="input-neumorphic" required />
          </div>
          <div>
            <Label htmlFor="password"  className="text-gray-600 font-semibold mb-2 block">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" className="input-neumorphic" required />
          </div>
          <Button type="submit" className="btn-neumorphic !text-white !bg-fit-green hover:!text-white w-full !py-4 text-lg">
            <UserPlus className="w-5 h-5 mr-2" />
            Register
          </Button>
        </form>
        <div className="text-center text-gray-600">
          <p>Already have an account? <a href="#" onClick={(e) => {e.preventDefault(); navigate('/login')}} className="font-semibold text-fit-blue hover:underline">Login</a></p>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;