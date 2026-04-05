import React, { useEffect } from 'react';
import { User, CreditCard, ChevronRight, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const HotelCheckout = () => {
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
    <div className="bg-brand-soft min-h-screen">
      <div className="max-w-content mx-auto px-6 py-12">
        <div className="mb-8 fade-up">
          <h1 className="font-display text-3xl font-bold text-brand-black mb-2">Complete your booking</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* ── LEFT (col-span-2) ── */}
          <div className="col-span-1 md:col-span-2 fade-up">
            
            {/* Contact Form */}
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center">
                  <User size={16} className="text-brand-black" />
                </div>
                <h3 className="font-body text-lg font-bold text-brand-black">Guest Details</h3>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">First Name</label>
                  <input type="text" placeholder="John" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1 md:col-span-2 mt-2">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                  <p className="text-xs text-brand-muted mt-1">Confirmation email goes here</p>
                </div>
              </form>
            </div>

            {/* Payment Setup Mock */}
            <div className="bg-white border border-brand-border rounded-xl p-8 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center">
                  <CreditCard size={16} className="text-brand-black" />
                </div>
                <h3 className="font-body text-lg font-bold text-brand-black">Payment</h3>
              </div>
              
              <div className="bg-brand-soft border border-brand-border p-4 rounded-xl flex items-start gap-4 mb-6">
                <CheckCircle size={20} className="text-green-700 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-medium text-brand-black">Pay Later Selected</h4>
                  <p className="text-sm text-brand-muted mt-1">No payment is required today. You will pay at the property during your stay.</p>
                </div>
              </div>

              <div className="flex gap-2">
                <input type="checkbox" id="terms" className="mt-1" />
                <label htmlFor="terms" className="text-sm text-brand-muted">
                  I agree to the <span className="underline cursor-pointer">Terms and Conditions</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
                </label>
              </div>
            </div>

          </div>

          {/* ── RIGHT (col-span-1) ── */}
          <div className="col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-32 self-start">
              <div className="bg-white border border-brand-border rounded-xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
                <div className="flex items-start gap-4 mb-6 pb-6 border-b border-brand-border">
                  <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=200" alt="Hotel" className="w-20 h-20 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-brand-black">Taj Ocean Resort</h4>
                    <p className="text-xs text-brand-muted mt-1">Deluxe Sea View Room</p>
                    <p className="text-xs text-brand-muted mt-1">4 Nights • 1 Room • 2 Adults</p>
                  </div>
                </div>
                
                <h3 className="font-display text-xl font-bold text-brand-black mb-6">Price Summary</h3>
                
                <div className="flex flex-col gap-3 pb-6 border-b border-brand-border">
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">₹12,400 x 4 nights</span>
                    <span className="font-medium text-brand-black">₹49,600</span>
                  </div>
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Taxes & Fees</span>
                    <span className="font-medium text-brand-black">₹8,928</span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-xl pt-5">
                  <span className="font-display text-brand-black">Total to pay</span>
                  <span className="font-display text-brand-black">₹58,528</span>
                </div>
                <p className="text-xs text-brand-muted text-right mt-1">At property</p>

                <Link to="/flights/confirmation" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-8 text-center block">
                  Confirm Booking
                </Link>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default HotelCheckout;
