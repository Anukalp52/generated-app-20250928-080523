import { NavLink, useNavigate } from 'react-router-dom';
import { Home, UtensilsCrossed, Dumbbell, LineChart, User, LogOut } from 'lucide-react';
import { useAuthStore } from '@/lib/auth';
const navItems = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/diet-planner', icon: UtensilsCrossed, label: 'Diet Planner' },
  { to: '/workout-planner', icon: Dumbbell, label: 'Workout Planner' },
  { to: '/progress-tracker', icon: LineChart, label: 'Progress' },
  { to: '/profile', icon: User, label: 'Profile' },
];
const Sidebar = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-fit-gray flex flex-col p-6 z-20">
      <div className="flex items-center gap-2 mb-12">
        <Dumbbell className="w-8 h-8 text-fit-green" />
        <h1 className="text-2xl font-display font-bold text-fit-green">FitBharat</h1>
      </div>
      <nav className="flex flex-col space-y-4 flex-grow">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `btn-neumorphic flex items-center space-x-4 p-4 rounded-xl ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="w-6 h-6" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="btn-neumorphic flex items-center space-x-4 p-4 rounded-xl w-full"
        >
          <LogOut className="w-6 h-6" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
export default Sidebar;