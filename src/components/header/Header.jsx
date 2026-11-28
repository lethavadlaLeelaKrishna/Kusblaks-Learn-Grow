import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MessageCircle, Menu, X, ShoppingBag, LogOut, LogIn, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSelector } from 'react-redux';
import { useAuth } from '../../context/AuthContext';
import { selectEnrollmentCount } from '../../store/enrollmentsSlice';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const enrollmentCount = useSelector(selectEnrollmentCount);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef(null);

  const WA_NUMBER = '918500060783';
  const waLink = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  const generalMsg = "Hi Sir/Madam, I visited the Kusblaks website and would like to know more about your courses and free demo classes. Could you please share the details?";

  // useEffect + event handling: shrink header on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // useRef + useEffect: close the mobile menu when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'About', path: '/about' },
    { name: 'Why Us', path: '/why-us' },
    { name: 'Projects', path: '/projects' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-site backdrop-blur-md shadow-lg shadow-white/30' : 'bg-site'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#111111] rounded-xl flex items-center justify-center shadow-lg shadow-white/30 group-hover:scale-110 transition-transform">
            <span className="text-white font-black text-xl">K</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-white leading-none">Kusblaks</span>
            <span className="text-[10px] text-white tracking-wider">Learn with AI</span>
          </div>
        </Link>

        {/* Desktop Navigation — hidden once the user signs in */}
        {!isAuthenticated && (
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  location.pathname === link.path ? 'text-white font-semibold' : 'text-white/75'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Redux Toolkit: enrollment counter */}
          {enrollmentCount > 0 && (
            <Link
              to="/dashboard"
              className="relative hidden sm:flex items-center justify-center w-10 h-10 rounded-xl border border-white/40 text-white hover:bg-white/10 transition-all"
              aria-label="My enrollments"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-white text-[#0f0c29] text-[10px] font-bold flex items-center justify-center">
                {enrollmentCount}
              </span>
            </Link>
          )}

          {/* Context API: conditional rendering based on auth state */}
          {isAuthenticated ? (
            <div className="hidden sm:flex items-center gap-3">
              <span className="text-sm font-medium text-white/75">Hi, {user.name}</span>
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white hover:bg-white/10 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white hover:bg-white/10 transition-all"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <Link
                to="/login"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white hover:bg-white/10 transition-all"
              >
                <LogIn className="w-4 h-4" /> Login
              </Link>
              <Link
                to="/contact"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white hover:bg-white/10 transition-all"
              >
                Free Demo
              </Link>
            </div>
          )}

          <a
            href={waLink(generalMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-sm font-semibold text-white hover:shadow-lg hover:shadow-green-500/30 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-site border-t border-white/30 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {/* Site links — hidden once the user signs in */}
              {!isAuthenticated &&
                navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-white/75 hover:text-white py-2"
                  >
                    {link.name}
                  </Link>
                ))}

              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white text-center"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { setMobileOpen(false); handleLogout(); }}
                    className="w-full py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 w-full py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="w-full py-2.5 rounded-xl border border-white/40 text-sm font-medium text-white text-center"
                  >
                    Free Demo
                  </Link>
                </>
              )}

              <a
                href={waLink(generalMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-sm font-semibold text-white text-center"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
