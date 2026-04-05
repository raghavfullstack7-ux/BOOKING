import React, { useEffect } from 'react';
import { CheckCircle, Download, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingConfirmation = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-24 text-center fade-up">
        
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-8 shadow-sm">
          <CheckCircle className="text-brand-success w-10 h-10" />
        </div>
        
        <h1 className="font-display text-4xl font-bold text-brand-black mb-3">Booking Confirmed!</h1>
        <p className="text-brand-muted text-base mb-10">
          Your booking has been successfully processed. An email confirmation has been sent to your registered email address.
        </p>

        <div className="bg-brand-soft border border-brand-border rounded-xl p-6 mb-8 text-left shadow-card">
          <h2 className="text-sm font-bold text-brand-muted uppercase tracking-wide mb-1 text-center">Booking Reference / PNR</h2>
          <div className="font-mono text-4xl sm:text-5xl font-bold text-center text-brand-black tracking-widest my-6">
            XR72VQ
          </div>
          <div className="border-t border-brand-border pt-4 mt-4 flex flex-col sm:flex-row justify-between text-sm">
            <span className="text-brand-muted">Lead Passenger: <span className="font-medium text-brand-black">John Doe</span></span>
            <span className="text-brand-muted">Amount Paid: <span className="font-medium text-brand-black">₹4,250</span></span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-transparent text-brand-black font-body text-sm font-medium px-7 py-3.5 rounded-pill border border-brand-black cursor-pointer transition-all duration-150 hover:bg-brand-black hover:text-white active:scale-95 flex items-center justify-center gap-2">
            <Download size={18} />
            Download E-Ticket
          </button>
          <button className="bg-transparent text-brand-black font-body text-sm font-medium px-7 py-3.5 rounded-pill border border-brand-black cursor-pointer transition-all duration-150 hover:bg-brand-black hover:text-white active:scale-95 flex items-center justify-center gap-2">
            <Calendar size={18} />
            Add to Calendar
          </button>
        </div>

        <div className="mt-16 border-t border-brand-border pt-12 fade-up">
          <h3 className="font-display text-2xl font-bold text-brand-black mb-6">You might also need</h3>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            <div className="border border-brand-border rounded-xl p-4 flex gap-4 items-center group cursor-pointer hover:border-brand-black transition-colors">
              <div className="w-16 h-16 bg-brand-soft rounded-lg overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=200" alt="Hotel" className="w-full h-full object-cover mix-blend-multiply opacity-80" />
              </div>
              <div>
                <h4 className="font-bold text-brand-black text-sm group-hover:underline">Hotels in Goa</h4>
                <p className="text-xs text-brand-muted mt-1">Book your stay and get 15% off</p>
              </div>
            </div>
            
            <div className="border border-brand-border rounded-xl p-4 flex gap-4 items-center group cursor-pointer hover:border-brand-black transition-colors">
              <div className="w-16 h-16 bg-brand-soft rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
                <span className="text-2xl">🚕</span>
              </div>
              <div>
                <h4 className="font-bold text-brand-black text-sm group-hover:underline">Airport Transfers</h4>
                <p className="text-xs text-brand-muted mt-1">Hassle-free cabs to your hotel</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Link to="/" className="text-brand-black font-medium text-sm underline hover:text-brand-muted transition-colors">
            Return to Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default BookingConfirmation;
