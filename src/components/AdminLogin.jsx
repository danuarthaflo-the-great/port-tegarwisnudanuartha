import { useState } from 'react';
import { useContent } from '../context/contentStore';
import { User, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { TDotMark } from './TDotLogo';
import { ViewfinderBrackets } from './ViewfinderBrackets';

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

    setTimeout(() => {
      const correctUsername = content.auth?.username || 'tegar';
      const correctPassword = content.auth?.password || 'tegarportfolio';

      if (usernameInput === correctUsername && passwordInput === correctPassword) {
        setIsLoading(false);
        if (rememberMe) {
          localStorage.setItem('twd-admin-auth', 'true');
        } else {
          sessionStorage.setItem('twd-admin-auth', 'true');
        }
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setError('Username atau password tidak sesuai.');
        setShakeTrigger((prev) => prev + 1);
      }
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 bg-bg flex items-center justify-center p-4 sm:p-6 overflow-hidden min-h-screen font-sans text-text-primary">
      <div aria-hidden="true" className="absolute inset-0 bg-industrial-grid opacity-40 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-noise-overlay pointer-events-none" />

      <motion.div
        animate={{ x: shakeTrigger > 0 ? [-8, 8, -8, 8, -4, 4, 0] : 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-[420px] bg-surface border border-border p-8 relative z-10 text-left"
      >
        <ViewfinderBrackets size="md" bright />

        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 border border-border bg-bg flex items-center justify-center mb-4 text-text-primary">
            <TDotMark size={28} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted mb-1">
            SYSTEM ACCESS
          </span>
          <h2 className="text-2xl font-sans font-extrabold text-text-primary tracking-tight">
            Admin Panel
          </h2>
          <p className="text-xs font-sans text-text-secondary mt-1.5 max-w-[280px] leading-relaxed">
            Masuk untuk mengubah konten portfolio secara lokal.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 border border-line-light bg-bg text-text-primary text-xs font-mono flex items-start gap-2.5">
            <AlertCircle size={15} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-username"
              className="text-[10px] font-mono text-text-muted uppercase tracking-widest"
            >
              Username
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">
                <User size={15} />
              </span>
              <input
                id="admin-username"
                type="text"
                required
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Username"
                className="pl-9 pr-3 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm placeholder:text-text-muted focus:outline-none focus:border-line-light rounded-sm transition-colors duration-fast w-full"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-password"
              className="text-[10px] font-mono text-text-muted uppercase tracking-widest"
            >
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">
                <Lock size={15} />
              </span>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Password"
                className="pl-9 pr-10 py-2.5 bg-bg border border-border text-text-primary font-sans text-sm placeholder:text-text-muted focus:outline-none focus:border-line-light rounded-sm transition-colors duration-fast w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-primary transition-colors duration-fast"
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 border border-border bg-bg accent-line-light"
            />
            <span>Ingat saya di perangkat ini</span>
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 border border-line-light text-text-primary font-mono text-xs uppercase tracking-widest rounded-sm hover:bg-text-primary hover:text-bg transition-colors duration-fast disabled:opacity-50 mt-2"
          >
            {isLoading ? 'Memverifikasi...' : 'Masuk Dashboard'}
          </button>
        </form>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors duration-fast mt-6 mx-auto"
        >
          <ArrowLeft size={12} />
          <span>Kembali ke Portfolio</span>
        </button>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
