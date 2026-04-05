import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LoginSuccess = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-brand-soft fade-up">
      <div className="bg-white border border-brand-border rounded-2xl shadow-modal w-full max-w-md p-10 text-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-brand-success w-10 h-10" />
        </div>
        
        <h2 className="font-display text-3xl font-bold text-brand-black mb-3">You're all set!</h2>
        <p className="text-brand-muted text-base mb-8">
          Logged in successfully. Redirecting you to the dashboard...
        </p>

        <Link to="/" className="bg-brand-black text-white font-body text-base font-medium px-8 py-4 rounded-pill border-none inline-flex items-center justify-center gap-2 transition-all duration-150 hover:opacity-90 active:scale-95 w-full">
          Go to Dashboard <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

export default LoginSuccess;
