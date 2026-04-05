import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, User, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUI } from '../../context/UIContext';

const RegisterModalContent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { openModal } = useUI();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call - replace with actual API integration
      await new Promise(resolve => setTimeout(resolve, 800));

      if (formData.name && formData.email) {
        login({ email: formData.email, name: formData.name }, 'demo-token');
        window.location.href = '/';
      } else {
        setError('Please fill in all fields');
      }
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="text-center mb-5">
        <h2 className="font-display text-2xl font-bold text-brand-black mb-1">Create an account</h2>
        <p className="text-sm text-brand-muted">Join TravelEase to start your journey</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg mb-4 border border-red-100">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Full Name</label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
            <input
              type="email"
              name="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Phone</label>
          <div className="relative">
            <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
            <input
              type="tel"
              name="phone"
              placeholder="+91 9876543210"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
              <input
                type="password"
                name="password"
                placeholder="Min 6 chars"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Confirm</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Repeat password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-sm font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
                required
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-brand-black text-white font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-3 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating account...
            </>
          ) : (
            <>Create Account <ArrowRight size={16} /></>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-brand-muted mt-5">
        Already have an account?{' '}
        <button
          onClick={() => openModal('login')}
          className="font-medium text-brand-black hover:underline bg-transparent border-none cursor-pointer"
        >
          Sign In
        </button>
      </p>
    </div>
  );
};

export default RegisterModalContent;
