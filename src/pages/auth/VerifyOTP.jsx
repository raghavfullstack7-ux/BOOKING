import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const VerifyOTP = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && index > 0 && otp[index] === '') {
      inputRefs.current[index - 1].focus();
    }
  };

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
        <div className="w-full max-w-md text-center">
          <h2 className="font-display text-4xl font-bold text-brand-black mb-2">Verify OTP</h2>
          <p className="text-brand-muted text-base mb-8">We've sent a 6-digit code to your email.<br/>Please enter it below.</p>

          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex gap-3 justify-center my-8">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-14 text-center text-xl font-bold border-2 border-brand-border rounded-lg focus:border-brand-black outline-none transition-colors"
                />
              ))}
            </div>

            <button type="submit" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full">
              Verify Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-center text-sm text-brand-muted mt-8">
            Didn't receive code?{' '}
            <button className="font-medium text-brand-black hover:underline bg-transparent border-none cursor-pointer">
              Resend OTP
            </button>
          </p>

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

export default VerifyOTP;
