import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Users, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import StudentDashboard from './dashboard/StudentDashboard';
import TrainerDashboard from './dashboard/TrainerDashboard';
import StudentLogin from './dashboard/StudentLogin';
import TrainerLogin from './dashboard/TrainerLogin';
import StudentSignup from './dashboard/StudentSignup';
import TrainerSignup from './dashboard/TrainerSignup';

const RoleSelect = ({ onSelect }) => (
  <div className="min-h-[60vh] flex items-center justify-center px-6">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl glass p-12 rounded-[2.5rem] border border-white/30 text-center relative overflow-hidden shadow-xl"
    >
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />

      <div className="mb-10">
        <div className="w-16 h-16 bg-site rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/30">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Access Dashboard</h1>
        <p className="text-white/75 max-w-md mx-auto">Please select your role to view your personalized learning or teaching dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Student Login */}
        <motion.button
          whileHover={{ y: -10, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('student-login')}
          className="bubble-hover p-8 rounded-3xl bg-site border border-white/30 hover:border-white transition-all text-left group relative overflow-hidden shadow-sm hover:shadow-lg"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 bg-site rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <GraduationCap className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Student</h3>
            <p className="text-white/75 text-sm mb-6">Access your courses, track progress, and submit projects.</p>
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              Login as Student <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/50 transition-colors" />
        </motion.button>

        {/* Trainer Login */}
        <motion.button
          whileHover={{ y: -10, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('trainer-login')}
          className="bubble-hover p-8 rounded-3xl bg-site border border-white/30 hover:border-white transition-all text-left group relative overflow-hidden shadow-sm hover:shadow-lg"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 bg-site rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Trainer</h3>
            <p className="text-white/75 text-sm mb-6">Manage courses, review student work, and view analytics.</p>
            <div className="flex items-center gap-2 text-white text-sm font-semibold">
              Login as Trainer <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
          <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/50 transition-colors" />
        </motion.button>
      </div>
    </motion.div>
  </div>
);

const Dashboard = () => {
  // Context API: read the shared auth state
  const { user, isAuthenticated, login, logout } = useAuth();

  // view: 'select' | 'student-login' | 'trainer-login' | 'student-signup' | 'trainer-signup' | 'dashboard'
  const [view, setView] = useState(() => (isAuthenticated && user) ? 'dashboard' : 'select');
  const [userType, setUserType] = useState(() => (isAuthenticated && user) ? user.role : null);

  const handleLogin = (type) => {
    // store the logged-in user in context (persisted to localStorage)
    login({ name: type === 'student' ? 'Student' : 'Trainer', role: type });
    setUserType(type);
    setView('dashboard');
  };

  const handleLogout = () => {
    logout();
    setView('select');
    setUserType(null);
  };

  return (
    <AnimatePresence mode="wait">
      {view === 'select' && <RoleSelect key="login" onSelect={setView} />}

      {view === 'student-login' && (
        <StudentLogin
          key="student-login"
          onBack={() => setView('select')}
          onSignup={() => setView('student-signup')}
          onLogin={() => handleLogin('student')}
        />
      )}

      {view === 'trainer-login' && (
        <TrainerLogin
          key="trainer-login"
          onBack={() => setView('select')}
          onSignup={() => setView('trainer-signup')}
          onLogin={() => handleLogin('trainer')}
        />
      )}

      {view === 'student-signup' && (
        <StudentSignup
          key="student-signup"
          onBack={() => setView('student-login')}
          onLogin={() => setView('student-login')}
          onSignup={() => handleLogin('student')}
        />
      )}

      {view === 'trainer-signup' && (
        <TrainerSignup
          key="trainer-signup"
          onBack={() => setView('trainer-login')}
          onLogin={() => setView('trainer-login')}
          onSignup={() => handleLogin('trainer')}
        />
      )}

      {view === 'dashboard' && userType === 'student' && (
        <StudentDashboard key="student-dash" onLogout={handleLogout} />
      )}

      {view === 'dashboard' && userType === 'trainer' && (
        <TrainerDashboard key="trainer-dash" onLogout={handleLogout} />
      )}
    </AnimatePresence>
  );
};

export default Dashboard;
