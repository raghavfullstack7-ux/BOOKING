import React, { useState, useEffect } from 'react';
import { CreditCard, Wallet, Building2, HelpCircle, ArrowRight, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const DEFAULT_FLIGHT = {
  baseFare: 3500,
  taxes: 750,
  total: 4000,
};

const Payment = () => {
  const [activeTab, setActiveTab] = useState('card');
  const [flight, setFlight] = useState(DEFAULT_FLIGHT);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = sessionStorage.getItem('selectedFlight');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFlight({
          baseFare: parsed.baseFare || 3500,
          taxes: parsed.taxes || 750,
          total: parsed.total || ((parsed.baseFare || 3500) + (parsed.taxes || 750) - (parsed.discount || 0)),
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

  const handlePayment = (e) => {
    e.preventDefault();
    navigate('/flights/confirmation');
  };

  return (
    <div className="bg-brand-soft min-h-screen">
      <div className="max-w-content mx-auto px-6 py-12">
        <div className="mb-8 fade-up">
          <h1 className="font-display text-3xl font-bold text-brand-black mb-2">Payment Details</h1>
          <p className="text-brand-muted text-sm border-l-2 border-brand-black pl-3 ml-1">Secure payment processing over encrypted checkout.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* ── LEFT (col-span-2) ── */}
          <div className="col-span-1 md:col-span-2 fade-up">
            
            <div className="bg-white border border-brand-border rounded-xl p-8 shadow-card mb-6">
              <div className="flex border border-brand-border rounded-xl overflow-hidden mb-8">
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                  { id: 'upi', label: 'UPI', icon: Wallet },
                  { id: 'netbanking', label: 'Net Banking', icon: Building2 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <div 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-4 text-center text-sm font-medium cursor-pointer transition-colors flex items-center justify-center gap-2 ${
                        activeTab === tab.id ? 'bg-brand-black text-white' : 'bg-white text-brand-muted hover:bg-brand-soft'
                      }`}
                    >
                      <Icon size={16} />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </div>
                  );
                })}
              </div>

              {activeTab === 'card' && (
                <form onSubmit={handlePayment} className="animate-in fade-in duration-300">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Card Number</label>
                      <div className="relative">
                        <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-brand-border rounded-lg pl-4 pr-10 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150 font-mono" />
                        <CreditCard size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-light" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Name on Card</label>
                      <input type="text" placeholder="John Doe" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">Expiry (MM/YY)</label>
                        <input type="text" placeholder="MM/YY" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">CVV / CVC</label>
                        <div className="relative">
                          <input type="password" placeholder="123" maxLength="4" className="w-full border border-brand-border rounded-lg pl-4 pr-10 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150 font-mono tracking-widest" />
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer group">
                            <HelpCircle size={16} className="text-brand-light hover:text-brand-black transition-colors" />
                            <div className="absolute bottom-full right-0 mb-2 w-48 bg-brand-black text-white text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 text-center">
                              3 digit number on the back of your card.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      <input type="checkbox" id="saveCard" className="accent-brand-black w-4 h-4 rounded cursor-pointer border-brand-border" />
                      <label htmlFor="saveCard" className="text-sm text-brand-muted cursor-pointer hover:text-brand-black transition-colors">
                        Save this card for future faster checkouts
                      </label>
                    </div>

                    <button type="submit" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-4">
                      Pay ₹{flight.total.toLocaleString()} <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'upi' && (
                <form onSubmit={handlePayment} className="animate-in fade-in duration-300">
                  <div className="flex flex-col gap-5">
                    <p className="text-sm text-brand-muted mb-2">Enter your Virtual Payment Address (VPA)</p>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">UPI ID</label>
                      <input type="text" placeholder="username@upi" className="w-full border border-brand-border rounded-lg px-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150" />
                    </div>

                    <button type="submit" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-4">
                      Verify & Pay ₹{flight.total.toLocaleString()} <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'netbanking' && (
                <form onSubmit={handlePayment} className="animate-in fade-in duration-300">
                  <div className="flex flex-col gap-5">
                    <p className="text-sm text-brand-muted mb-2">Select your bank to proceed to secure login.</p>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                      {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'More'].map(bank => (
                        <div key={bank} className="border border-brand-border rounded-lg p-4 text-center cursor-pointer hover:border-brand-black transition-colors text-sm font-medium text-brand-black">
                          {bank}
                        </div>
                      ))}
                    </div>

                    <button type="submit" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-2">
                      Proceed to Bank <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

          {/* ── RIGHT (col-span-1) ── */}
          <div className="col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-32 self-start">
              <div className="bg-white border border-brand-border rounded-xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
                <h3 className="font-display text-xl font-bold text-brand-black mb-6 border-b border-brand-border pb-4">Order Summary</h3>
                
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

                <div className="flex justify-between font-bold text-2xl border-t border-brand-border pt-5 mt-5 text-brand-black">
                  <span className="font-display">Total</span>
                  <span className="font-display">₹{flight.total.toLocaleString()}</span>
                </div>
                
                <div className="mt-6 bg-brand-soft rounded-lg p-4 text-xs text-brand-muted flex items-start gap-2">
                  <Shield size={16} className="text-brand-success shrink-0" />
                  <p>All transactions are secure and encrypted. We do not store your full card details.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Payment;
