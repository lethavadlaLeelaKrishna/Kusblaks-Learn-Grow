import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowLeft, User, Mail, IdCard, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const StudentSignup = ({ onSignup, onBack, onLogin }) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    studentId: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.studentId || !form.username || !form.password || !form.confirmPassword) {
      setError('Please fill in all the fields.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    onSignup();
  };

  const inputClass = "w-full bg-white/10 border border-white/40 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/15 transition-all";

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg glass p-10 rounded-[2.5rem] border border-white/30 shadow-xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-56 h-56 bg-white/5 rounded-full blur-[80px] -z-10" />

        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-white/75 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to login
        </button>

        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-site rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/30">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Student Sign Up</h1>
          <p className="text-white/75 text-sm">Create your account to start learning today.</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Full Name */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass}
              />
            </div>
          </div>

          {/* Email */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={inputClass}
              />
            </div>
          </div>

          {/* Student ID */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Student ID
            </label>
            <div className="relative">
              <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type="text"
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                placeholder="STU12345"
                className={inputClass}
              />
            </div>
          </div>

          {/* Username */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="yourname"
                className={inputClass}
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
                className={`${inputClass} pr-11`}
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

          {/* Confirm Password */}
          <div className="text-left">
            <label className="block text-xs font-semibold text-white/75 uppercase tracking-wider mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className={`${inputClass} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white transition-colors"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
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

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-gold bubble-hover w-full py-3.5 rounded-xl text-sm font-semibold shadow-lg shadow-white/20 flex items-center justify-center gap-2"
          >
            Create Student Account <ArrowRight className="w-4 h-4" />
          </motion.button>
        </form>

        <p className="text-center text-xs text-white/75 mt-8">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onLogin}
            className="text-white font-semibold hover:underline"
          >
            Sign in
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default StudentSignup;
