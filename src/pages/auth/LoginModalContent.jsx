import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUI } from '../../context/UIContext';

const LoginModalContent = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { openModal } = useUI();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simulate API call - replace with actual API integration
      await new Promise(resolve => setTimeout(resolve, 800));

      // For demo: accept any credentials
      if (email && password) {
        login({ email, name: email.split('@')[0] }, 'demo-token');
        window.location.href = '/';
      } else {
        setError('Please enter valid credentials');
      }
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="text-center mb-6">
        <h2 className="font-display text-2xl font-bold text-brand-black mb-1">Welcome back</h2>
        <p className="text-sm text-brand-muted">Sign in to continue your journey</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg mb-4 border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
              required
            />
          </div>
          <div className="flex justify-end mt-0.5">
            <Link to="/forgot-password" className="text-xs font-medium text-brand-muted hover:text-brand-black transition-colors duration-150">
              Forgot password?
            </Link>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-brand-black text-white font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Signing in...
            </>
          ) : (
            <>Sign In <ArrowRight size={16} /></>
          )}
        </button>
      </form>

      <div className="flex items-center gap-4 my-5">
        <div className="flex-1 h-px bg-brand-border"></div>
        <span className="text-xs font-medium text-brand-muted">or</span>
        <div className="flex-1 h-px bg-brand-border"></div>
      </div>

      <button className="bg-transparent text-brand-black font-body text-sm font-medium px-4 py-3 rounded-pill border border-brand-border cursor-pointer transition-all duration-150 hover:bg-brand-soft active:scale-95 flex items-center justify-center gap-2 w-full">
        <Globe size={16} /> Continue with Google
      </button>

      <p className="text-center text-sm text-brand-muted mt-5">
        Don't have an account?{' '}
        <button
          onClick={() => openModal('register')}
          className="font-medium text-brand-black hover:underline bg-transparent border-none cursor-pointer"
        >
          Create an account
        </button>
      </p>
    </div>
  );
};

export default LoginModalContent;
