import React from 'react';
import { Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResetPassword = () => {
  return (
    <div className="min-h-screen flex animate-in fade-in duration-500">
      {/* LEFT 45% */}
      <div className="hidden md:block w-5/12 relative">
        <img 
          src="https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=1920" 
          alt="Abstract travel background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-10 left-10">
          <Link to="/login" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium">
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </div>
      </div>

      {/* RIGHT 55% */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white fade-up">
        <div className="w-full max-w-md">
          <h2 className="font-display text-4xl font-bold text-brand-black mb-2">Create New Password</h2>
          <p className="text-brand-muted text-base mb-8">Your new password must be different from previous used passwords.</p>

          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">New Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Confirm Password</label>
              <div className="relative mt-1">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full border border-brand-border rounded-lg pl-10 pr-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150"
                  required
                />
              </div>
            </div>

            <button type="submit" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-4">
              Reset Password <ArrowRight size={18} />
            </button>
          </form>

          {/* Mobile Back Link */}
          <div className="mt-8 text-center md:hidden">
            <Link to="/login" className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-black transition-colors text-sm font-medium">
              <ArrowLeft size={16} /> Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
