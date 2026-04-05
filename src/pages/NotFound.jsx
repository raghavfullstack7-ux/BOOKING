import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass, Search, MessageCircle, ArrowRight } from 'lucide-react';

const NotFound = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const glitchInterval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 4000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(glitchInterval);
    };
  }, []);

  const popularDestinations = [
    { name: 'Goa', price: 'from Rs.3,200', emoji: '🏖️' },
    { name: 'Maldives', price: 'from Rs.18,500', emoji: '🏝️' },
    { name: 'Dubai', price: 'from Rs.12,000', emoji: '🕌' },
    { name: 'Bali', price: 'from Rs.15,000', emoji: '🌴' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      {/* Animated background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          transform: `translate(${mousePos.x * 0.02}px, ${mousePos.y * 0.02}px)`,
        }}
      />

      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-brand-soft opacity-60 animate-pulse" />
      <div className="absolute top-40 right-20 w-32 h-32 rounded-xl bg-amber-50 opacity-40 rotate-12 animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-1/4 w-16 h-16 rounded-full bg-blue-50 opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-20 right-1/3 w-24 h-24 rounded-lg bg-green-50 opacity-30 -rotate-12 animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Logo */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-2">
            <Compass className="text-brand-black" size={32} />
            <span className="font-display text-2xl font-bold text-brand-black">TravelEase</span>
          </div>
        </div>

        {/* 404 text with glitch effect */}
        <div className="relative mb-6">
          <h1
            className={`font-display text-[12rem] md:text-[16rem] font-bold leading-none tracking-tight transition-all duration-100 ${
              glitch ? 'text-red-500 opacity-80' : 'text-brand-black'
            }`}
            style={{
              textShadow: glitch
                ? '2px 0 #00f, -2px 0 #f00, 0 0 20px rgba(255,0,0,0.5)'
                : '2px 2px 0 rgba(0,0,0,0.05)',
            }}
          >
            404
          </h1>
          {glitch && (
            <>
              <div className="absolute inset-0 font-display text-[12rem] md:text-[16rem] font-bold text-cyan-400 opacity-60 translate-x-1">
                404
              </div>
              <div className="absolute inset-0 font-display text-[12rem] md:text-[16rem] font-bold text-pink-400 opacity-60 -translate-x-1">
                404
              </div>
            </>
          )}
        </div>

        {/* Subtitle */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-black mb-3">
            Lost in the skies?
          </h2>
          <p className="text-brand-muted text-lg max-w-md mx-auto leading-relaxed">
            The page you're looking for has taken an unexpected detour.
            Let's get you back on track.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <Link
            to="/"
            className="bg-brand-black text-white font-body text-base font-medium px-8 py-4 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <Link
            to="/"
            className="bg-white text-brand-black font-body text-base font-medium px-8 py-4 rounded-pill border border-brand-border cursor-pointer transition-all duration-150 hover:border-brand-black hover:bg-brand-soft active:scale-95 flex items-center justify-center gap-2"
          >
            <Search size={18} />
            Search Flights
          </Link>
        </div>

        {/* Popular destinations */}
        <div className="w-full max-w-3xl animate-fade-in" style={{ animationDelay: '300ms' }}>
          <p className="text-sm font-medium text-brand-muted uppercase tracking-widest mb-6">
            Or explore trending destinations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularDestinations.map((dest, i) => (
              <Link
                key={i}
                to="/"
                className="group bg-white border border-brand-border rounded-xl p-4 hover:border-brand-black hover:shadow-card transition-all duration-200 cursor-pointer"
              >
                <div className="text-3xl mb-2">{dest.emoji}</div>
                <h3 className="font-bold text-brand-black text-sm group-hover:underline">{dest.name}</h3>
                <p className="text-xs text-brand-muted mt-1">{dest.price}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-brand-black opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Contact support */}
        <div className="mt-12 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <p className="text-sm text-brand-muted">
            Need help?{' '}
            <a
              href="/support"
              className="inline-flex items-center gap-1 text-brand-black font-medium hover:underline"
            >
              <MessageCircle size={14} />
              Contact Support
            </a>
          </p>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-soft to-transparent pointer-events-none" />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
