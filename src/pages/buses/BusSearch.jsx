import React, { useEffect } from 'react';
import { ChevronDown, Bus as BusIcon, Shield, Clock } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';

const BusSearch = () => {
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
  }, []);

  return (
    <div className="w-full bg-white">
      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center overflow-hidden fade-up">
        <img 
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920" 
          alt="Bus Travel" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70"></div>
        
        <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-4 py-2 rounded-pill mb-6">
            <BusIcon size={14} /> Convenient Road Travel
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
            Book buses anytime,<br/>anywhere
          </h1>
          <p className="text-white/80 text-lg mb-12">
            Comfortable journeys at the best prices.
          </p>

          <div className="bg-white rounded-2xl shadow-modal p-6 w-full max-w-4xl mx-auto text-left">
            <SearchBar /> 
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 max-w-content mx-auto px-6 fade-up">
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <Shield size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">Safe & Secure</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              All our partner operators follow strict hygiene and safety protocols. Your health is our priority.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <Clock size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">On-Time Guarentee</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              We track bus arrivals and departures. Get compensated if your bus is significantly delayed.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <BusIcon size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">Premium Fleet</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Choose from sleeper, seater, A/C or Non-A/C coaches. Travel in comfort on modern buses.
            </p>
          </div>
        </div>
      </section>

      {/* ── POPULAR ROUTES ── */}
      <section className="py-24 bg-brand-soft fade-up">
        <div className="max-w-content mx-auto px-6">
          <h2 className="font-display text-4xl font-bold text-brand-black mb-10">Popular Routes</h2>
          
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { from: 'Bangalore', to: 'Goa', price: '₹950' },
              { from: 'Delhi', to: 'Manali', price: '₹1,200' },
              { from: 'Mumbai', to: 'Pune', price: '₹450' },
              { from: 'Chennai', to: 'Coimbatore', price: '₹850' },
              { from: 'Hyderabad', to: 'Bangalore', price: '₹1,100' },
              { from: 'Ahmedabad', to: 'Udaipur', price: '₹600' },
            ].map((route, i) => (
              <div key={i} className="bg-white border border-brand-border rounded-xl p-5 hover:border-brand-black cursor-pointer transition-colors shadow-sm hover:shadow-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-brand-black">{route.from}</span>
                  <span className="text-brand-muted text-xs mx-2">→</span>
                  <span className="font-bold text-brand-black">{route.to}</span>
                </div>
                <div className="text-brand-muted text-sm flex justify-between">
                  <span>Starts from</span>
                  <span className="text-brand-black font-semibold">{route.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusSearch;
