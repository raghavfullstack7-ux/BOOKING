import React, { useEffect, useState } from 'react';
import { User, Shield, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEFAULT_FLIGHT = {
  baseFare: 3500,
  taxes: 750,
  discount: 250,
  total: 4000,
};

const FlightReview = () => {
  const [flight, setFlight] = useState(DEFAULT_FLIGHT);

  useEffect(() => {
    const stored = sessionStorage.getItem('selectedFlight');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFlight({
          baseFare: parsed.baseFare || 3500,
          taxes: parsed.taxes || 750,
          discount: parsed.discount || 250,
          total: parsed.total || ((parsed.baseFare || 3500) + (parsed.taxes || 750) - (parsed.discount || 250)),
        });
      } catch {
        // use defaults
      }
    }

    const els = document.querySelectorAll('.fade-up');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="bg-brand-soft min-h-screen">
      <div className="max-w-content mx-auto px-6 py-12">
        <div className="mb-8 fade-up">
          <h1 className="font-display text-3xl font-bold text-brand-black mb-2">Review Traveller Details</h1>
          <p className="text-brand-muted text-sm border-l-2 border-brand-black pl-3 ml-1">Please ensure details match your government ID</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* ── LEFT (col-span-2) ── */}
          <div className="col-span-1 md:col-span-2 fade-up">
            
            {/* Traveller Form */}
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-brand-border">
                <div className="w-8 h-8 rounded-full bg-brand-soft flex items-center justify-center">
                  <User size={16} className="text-brand-black" />
                </div>
                <h3 className="font-body text-lg font-bold text-brand-black">Adult 1</h3>
              </div>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Title</label>
                  <select className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150 appearance-none bg-white">
                    <option>Mr</option>
                    <option>Ms</option>
                    <option>Mrs</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">First Name</label>
                  <input type="text" placeholder="John" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Last Name</label>
                  <input type="text" placeholder="Doe" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>
              </form>
            </div>

            {/* Contact Details */}
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <h3 className="font-body text-lg font-bold text-brand-black mb-6 pb-4 border-b border-brand-border">Contact Information</h3>
              <p className="text-sm text-brand-muted mb-6">Your ticket and flight updates will be sent here.</p>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Mobile Number</label>
                  <div className="flex gap-2">
                    <select className="border border-brand-border rounded-lg px-2 py-3 text-base font-body text-brand-black outline-none bg-white w-24">
                      <option>+91</option>
                      <option>+1</option>
                    </select>
                    <input type="tel" placeholder="98765 43210" className="flex-1 w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                  </div>
                </div>
              </form>
            </div>

            {/* Free Add-ons Mock */}
            <div className="bg-white border border-brand-border rounded-xl p-8 shadow-card hover:shadow-hover transition-shadow duration-300 flex justify-between items-center cursor-pointer">
              <div className="flex items-center gap-4">
                <Shield size={24} className="text-brand-success" />
                <div>
                  <h3 className="font-body text-base font-bold text-brand-black">Secure Your Trip</h3>
                  <p className="text-sm text-brand-muted">Add travel insurance for medical emergencies</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-brand-muted" />
            </div>

          </div>

          {/* ── RIGHT (col-span-1) ── */}
          <div className="col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-32 self-start">
              <div className="bg-white border border-brand-border rounded-xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
                <h3 className="font-display text-xl font-bold text-brand-black mb-6 border-b border-brand-border pb-4">Fare Summary</h3>
                
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Base Fare</span>
                    <span className="font-medium text-brand-black">₹{flight.baseFare.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Taxes & Surcharges</span>
                    <span className="font-medium text-brand-black">₹{flight.taxes.toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between font-bold text-xl border-t border-brand-border pt-5 mt-5">
                  <span className="font-display text-brand-black">Estimated Total</span>
                  <span className="font-display text-brand-black">₹{flight.total.toLocaleString()}</span>
                </div>

                <Link to="/flights/payment" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-8">
                  Continue to Payment
                </Link>
                
                <p className="text-2xs text-brand-muted text-center mt-4">By continuing, you agree to our Terms & Conditions.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FlightReview;
