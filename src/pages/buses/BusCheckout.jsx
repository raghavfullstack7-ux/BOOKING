import React, { useEffect } from 'react';
import { User, CreditCard, Armchair } from 'lucide-react';
import { Link } from 'react-router-dom';

const BusCheckout = () => {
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
          <h1 className="font-display text-3xl font-bold text-brand-black mb-2">Bus Booking Review</h1>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* ── LEFT (col-span-2) ── */}
          <div className="col-span-1 md:col-span-2 fade-up">
            
            {/* Seat Selection Mock */}
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center">
                  <Armchair size={16} className="text-brand-black" />
                </div>
                <h3 className="font-body text-lg font-bold text-brand-black">Selected Seats</h3>
              </div>
              <div className="flex justify-between items-center bg-brand-soft p-4 rounded-xl border border-brand-border">
                <div>
                  <h4 className="font-medium text-brand-black">Seat L4 (Lower Sleeper)</h4>
                  <p className="text-sm text-brand-muted mt-1">Intercity SmartBus • A/C Sleeper (2+1)</p>
                </div>
                <span className="font-display font-bold text-lg text-brand-black">₹1,250</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center">
                  <User size={16} className="text-brand-black" />
                </div>
                <h3 className="font-body text-lg font-bold text-brand-black">Traveller Details</h3>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Age</label>
                  <input type="number" placeholder="28" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1 md:col-span-2 mt-2">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                  <p className="text-xs text-brand-muted mt-1">M-ticket will be sent here</p>
                </div>
              </form>
            </div>

          </div>

          {/* ── RIGHT (col-span-1) ── */}
          <div className="col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-32 self-start">
              <div className="bg-white border border-brand-border rounded-xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
                <div className="mb-6 pb-6 border-b border-brand-border">
                  <h4 className="font-bold text-brand-black text-lg mb-2">Intercity SmartBus</h4>
                  <p className="text-sm text-brand-muted mb-1">Bangalore → Goa</p>
                  <p className="text-xs text-brand-muted flex justify-between">
                    <span>21:00 (24 Apr)</span>
                    <span>06:30 (25 Apr)</span>
                  </p>
                </div>
                
                <h3 className="font-display text-xl font-bold text-brand-black mb-6">Price Summary</h3>
                
                <div className="flex flex-col gap-3 pb-6 border-b border-brand-border">
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Base Fare (1 Seat)</span>
                    <span className="font-medium text-brand-black">₹1,250</span>
                  </div>
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Taxes & Fees</span>
                    <span className="font-medium text-brand-black">₹62</span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-xl pt-5">
                  <span className="font-display text-brand-black">Total to pay</span>
                  <span className="font-display text-brand-black">₹1,312</span>
                </div>

                <Link to="/flights/payment" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-8 text-center block">
                  Proceed to Pay
                </Link>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default BusCheckout;
