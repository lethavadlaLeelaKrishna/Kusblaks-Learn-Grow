import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowLeft, User, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { waLink } from '../../data/courses';
import { verifyTrainer, isTrainerConfigured } from '../../lib/credentials';

const TrainerLogin = ({ onLogin, onBack, backLabel = 'Back to role selection' }) => {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.identifier || !form.password) {
      setError('Please enter your email / trainer ID / username and password.');
      return;
    }
    // Credentials are checked against the values stored in the environment
    // variables — they are never written into the code.
    if (!verifyTrainer(form.identifier, form.password)) {
      setError('Invalid trainer username or password.');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass p-10 rounded-[2.5rem] border border-white/30 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-56 bg-white/5 rounded-full blur-[80px] -z-10" />

        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-white/75 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> {backLabel}
        </button>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-site rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/30">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Trainer Login</h1>
          <p className="text-white/75 text-sm">Sign in to manage your courses and students.</p>
        </div>

        {!isTrainerConfigured() && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-4 py-2 mb-6">
            Trainer credentials are not configured. Add VITE_TRAINER_USERNAME and
            VITE_TRAINER_PASSWORD to your <code>.env</code> file.
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email / Trainer ID / Username */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Email, Trainer ID or Username
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type="text"
                name="identifier"
                value={form.identifier}
                onChange={handleChange}
                placeholder="trainer@example.com / TRN12345 / yourname"
                className="w-full bg-white/10 border border-white/40 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-white/10 border border-white/40 rounded-xl py-3 pl-11 pr-11 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-4 py-2"
            >
              {error}
            </motion.p>
          )}

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-white/75 cursor-pointer">
              <input type="checkbox" className="accent-white w-3.5 h-3.5" />
              Remember me
            </label>
            <a
              href={waLink("Hi Sir/Madam, I forgot my password for my Kusblaks trainer account. Please help me reset it.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-gold bubble-hover w-full py-3.5 rounded-xl text-sm font-semibold shadow-lg shadow-white/20 flex items-center justify-center gap-2"
          >
            Login as Trainer <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>

        <p className="text-center text-xs text-white/75 mt-8">
          Trainer access is issued by Kusblaks administration. Forgotten your password?{' '}
          <a
            href={waLink('Hi Sir/Madam, I need help with my Kusblaks trainer login.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-semibold hover:underline"
          >
            Contact us
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default TrainerLogin;
