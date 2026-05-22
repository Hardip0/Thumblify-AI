import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  FiZap, FiMenu, FiX, FiSun, FiMoon,
  FiGrid, FiImage, FiClock, FiUser, FiLogOut
} from 'react-icons/fi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  const authLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: FiGrid },
    { href: '/generator', label: 'Generate', icon: FiZap },
    { href: '/history', label: 'History', icon: FiClock }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass py-3' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/logo.svg" alt="Thumblify Logo" className="w-10 h-10 group-hover:scale-105 transition-transform drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" />
            <span className="font-display font-800 text-xl tracking-tight text-white">
              Thumb<span className="gradient-text">lify</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-body font-500 transition-colors duration-200 ${
                  location.pathname === link.href
                    ? 'text-primary-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && authLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-body font-500 flex items-center gap-1.5 transition-colors duration-200 ${
                  location.pathname === link.href
                    ? 'text-primary-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <link.icon className="text-xs" />
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl glass-light flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              {isDark ? <FiSun className="text-sm" /> : <FiMoon className="text-sm" />}
            </button>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2.5 glass-light rounded-xl px-3 py-2 hover:border-primary-500/30 transition-all"
                >
                  <div className="w-7 h-7 rounded-lg btn-gradient flex items-center justify-center text-white text-xs font-display font-700 uppercase">
                    {user?.avatar
                      ? <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-lg object-cover" />
                      : user?.name?.[0]
                    }
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-body font-500 text-white leading-tight">{user?.name}</p>
                    <p className="text-xs font-body text-primary-400 capitalize">{user?.plan} · {user?.credits} credits</p>
                  </div>
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-44 glass rounded-xl overflow-hidden border border-white/5"
                    >
                      <Link to="/profile" className="flex items-center gap-2.5 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors">
                        <FiUser className="text-primary-400" /> Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      >
                        <FiLogOut className="text-red-400" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm font-body font-500 text-gray-400 hover:text-white transition-colors px-3 py-2">
                  Login
                </Link>
                <Link to="/register" className="btn-gradient text-white text-sm font-body font-500 px-5 py-2 rounded-xl glow-primary transition-all">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-xl glass-light flex items-center justify-center text-gray-300"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30 }}
            className="fixed inset-y-0 right-0 z-40 w-72 glass border-l border-white/5 flex flex-col pt-20 pb-8 px-6 md:hidden"
          >
            <div className="flex flex-col gap-2 flex-1">
              {navLinks.map(link => (
                <Link key={link.href} to={link.href}
                  className="py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 font-body font-500 text-sm transition-all"
                >
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && (
                <>
                  <div className="my-2 border-t border-white/5" />
                  {authLinks.map(link => (
                    <Link key={link.href} to={link.href}
                      className="py-3 px-4 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 font-body font-500 text-sm flex items-center gap-2 transition-all"
                    >
                      <link.icon className="text-primary-400" /> {link.label}
                    </Link>
                  ))}
                </>
              )}
            </div>

            <div className="flex flex-col gap-3">
              {isAuthenticated ? (
                <button onClick={handleLogout}
                  className="w-full py-3 rounded-xl border border-red-500/20 text-red-400 text-sm font-body font-500 hover:bg-red-500/10 transition-all flex items-center justify-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="py-3 rounded-xl border border-white/10 text-gray-300 text-sm font-body text-center hover:bg-white/5 transition-all">
                    Login
                  </Link>
                  <Link to="/register" className="py-3 rounded-xl btn-gradient text-white text-sm font-body font-500 text-center glow-primary">
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/50 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
