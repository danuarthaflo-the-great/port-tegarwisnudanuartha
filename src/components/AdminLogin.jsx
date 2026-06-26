import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { User, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLogin = ({ onLoginSuccess, onClose }) => {
  const { content } = useContent();
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(0);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!usernameInput || !passwordInput) return;

    setIsLoading(true);
    setError('');

    // Simulate quick verification lag for premium feedback
    setTimeout(() => {
      const correctUsername = content.auth?.username || 'tegar';
      const correctPassword = content.auth?.password || 'tegarportfolio';

      if (usernameInput === correctUsername && passwordInput === correctPassword) {
        setIsLoading(false);
        // Persist token based on rememberMe checkbox
        if (rememberMe) {
          localStorage.setItem('twd-admin-auth', 'true');
        } else {
          sessionStorage.setItem('twd-admin-auth', 'true');
        }
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setError('Username atau password yang Anda masukkan salah!');
        setShakeTrigger((prev) => prev + 1); // Trigger shake animation
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-cream flex items-center justify-center p-6 overflow-hidden min-h-screen select-none font-sans text-ink">
      
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 bg-dot-grid pointer-events-none" />
      
      {/* Decorative Giant T */}
      <div className="giant-t absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[320px] text-orange/[0.03] pointer-events-none z-0">
        T
      </div>

      {/* Blob top-right */}
      <div className="absolute top-[-150px] right-[-150px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,165,0,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Blob bottom-left */}
      <div className="absolute bottom-[-150px] left-[-150px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(184,0,0,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* ── Login Card ── */}
      <motion.div
        animate={{ x: shakeTrigger > 0 ? [-10, 10, -10, 10, -5, 5, 0] : 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[420px] bg-white border border-border-warm rounded-3xl shadow-warm-lg p-8 relative z-10 text-left"
      >
        
        {/* Monogram / Logo */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-orange flex items-center justify-center shadow-sm mb-4">
            <span className="text-white font-sans font-extrabold text-xl">T</span>
          </div>
          <h2 className="text-2xl font-sans font-extrabold text-ink tracking-tight">CMS Admin Login</h2>
          <p className="text-xs font-sans text-ink-light mt-1.5 max-w-[280px] leading-relaxed">
            Masukkan username dan password Anda untuk masuk ke dashboard edit portfolio.
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-light border border-red-500/10 text-red-bold text-xs font-sans flex items-start space-x-2.5">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[10px] font-mono text-ink-light uppercase tracking-wider font-bold">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-ink-light/50 pointer-events-none">
                <User size={16} />
              </span>
              <input
                type="text"
                required
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Masukkan username"
                className="pl-10 pr-4 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] placeholder:text-ink-light/40 focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all duration-300 w-full"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-[10px] font-mono text-ink-light uppercase tracking-wider font-bold">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-ink-light/50 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Masukkan password"
                className="pl-10 pr-10 py-3 rounded-xl bg-surface border border-border-warm text-ink font-sans text-[14px] placeholder:text-ink-light/40 focus:outline-none focus:border-orange focus:ring-4 focus:ring-orange/10 transition-all duration-300 w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-ink-light hover:text-orange transition-colors"
                title={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center space-x-2 text-xs text-ink-mid cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-3.5 h-3.5 rounded accent-orange border-border-warm text-orange"
              />
              <span>Ingat saya di perangkat ini</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl bg-orange text-white font-sans font-bold flex items-center justify-center space-x-2 hover:bg-orange-hover hover:scale-[1.01] transition-all duration-300 disabled:opacity-60 shadow-sm mt-6"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Memverifikasi...</span>
              </>
            ) : (
              <span>Masuk Dashboard</span>
            )}
          </button>
        </form>

        {/* Back Link */}
        <button
          onClick={onClose}
          className="flex items-center justify-center space-x-2 text-xs text-ink-light hover:text-orange transition-all font-semibold mt-6 mx-auto hover:underline"
        >
          <ArrowLeft size={12} />
          <span>Kembali ke Website</span>
        </button>

      </motion.div>
      
    </div>
  );
};

export default AdminLogin;
