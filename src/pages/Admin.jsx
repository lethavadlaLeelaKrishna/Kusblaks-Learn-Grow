import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import TrainerLogin from './dashboard/TrainerLogin';

// Admin (trainer) login — reachable directly at /admin.
// Credentials come from environment variables (see src/lib/credentials.js).
const Admin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    login({ name: 'Trainer', role: 'trainer', studentId: null });
    navigate('/dashboard');
  };

  return (
    <div className="bg-site min-h-screen">
      <TrainerLogin
        backLabel="Back to home"
        onBack={() => navigate('/')}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default Admin;
