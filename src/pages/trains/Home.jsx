import React, { useEffect } from 'react';
import { ChevronDown, Train as TrainIcon, CalendarDays, Map, CreditCard } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';

const Home = () => {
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
    <div className="w-full bg-white min-h-screen">
      {/* ── HERO ── */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center overflow-hidden fade-up">
        <img 
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1920" 
          alt="Train Travel" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70"></div>
        
        <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-4 py-2 rounded-pill mb-6">
            <TrainIcon size={14} /> IRCTC Authorized Partner
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
            Book Train Tickets<br/>with Zero Hassle
          </h1>
          <p className="text-white/80 text-lg mb-12">
            Fast, secure, and reliable railway bookings.
          </p>

          <div className="bg-white rounded-2xl shadow-modal p-6 w-full max-w-4xl mx-auto text-left ">
            {/* Note: In a real implementation, SearchBar needs a prop to default to 'trains' tab */}
            <SearchBar /> 
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 max-w-content mx-auto px-6 fade-up">
        <h2 className="font-display text-3xl font-bold text-center text-brand-black mb-16">Why book trains with us?</h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center p-6 border border-brand-border rounded-2xl hover:border-brand-black transition-colors">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <CalendarDays size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">Instant Booking</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Skip the long queues. Book your tickets instantly online with our seamless integration.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 border border-brand-border rounded-2xl hover:border-brand-black transition-colors">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <Map size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">Live PNR Status</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Track your train and check your PNR status in real-time, right from your dashboard.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6 border border-brand-border rounded-2xl hover:border-brand-black transition-colors">
            <div className="w-16 h-16 rounded-full bg-brand-soft flex items-center justify-center mb-6">
              <CreditCard size={28} className="text-brand-black" />
            </div>
            <h3 className="font-bold text-xl text-brand-black mb-3">Zero Cancellation Fees</h3>
            <p className="text-brand-muted text-sm leading-relaxed">
              Opt for our free cancellation policy during checkout and get full refunds if plans change.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
