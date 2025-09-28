import { Outlet, Navigate } from 'react-router-dom';
import { useAuthStore } from './lib/auth';
import AppLayout from './components/AppLayout';
function App() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}
export default App;