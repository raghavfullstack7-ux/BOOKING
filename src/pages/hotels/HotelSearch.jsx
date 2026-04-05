import React, { useEffect } from 'react';
import { ChevronDown, ArrowRight, Heart, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';

const HotelSearch = () => {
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
      <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden fade-up">
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920" 
          alt="Luxury Hotel" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
        
        <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-4 py-2 rounded-pill mb-6">
            Luxury Stays Worldwide
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-4">
            Find your perfect stay,<br/>anywhere in the world
          </h1>
          <p className="text-white/80 text-lg mb-12">
            Experience world-class hospitality and comfort.
          </p>

          <div className="bg-white rounded-2xl shadow-modal p-6 w-full max-w-4xl mx-auto text-left">
            {/* Note: In a real implementation, SearchBar needs a prop to default to 'hotels' tab */}
            <SearchBar /> 
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <span className="text-xs font-medium tracking-widest uppercase">Scroll Info</span>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-16 border-y border-brand-border fade-up">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-content mx-auto px-6">
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">1.5M+</span>
            <span className="text-sm text-brand-muted mt-1">Properties</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">Global</span>
            <span className="text-sm text-brand-muted mt-1">Presence</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">24/7</span>
            <span className="text-sm text-brand-muted mt-1">Guest Support</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">VIP</span>
            <span className="text-sm text-brand-muted mt-1">Lounge Access</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-display text-4xl font-bold text-brand-black">4.9</span>
            <span className="text-sm text-brand-muted mt-1">Average Rating</span>
          </div>
        </div>
      </section>

      {/* ── TRENDING DESTINATIONS ── */}
      <section className="py-32 w-full fade-up">
        <div className="max-w-content mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
            <div>
              <span className="section-label mb-3 block">Top Locations</span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand-black">Trending Destinations</h2>
            </div>
            <span className="text-brand-muted text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer">
              Explore All →
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name:"Maldives", price:"124 properties", cat:"Resorts", img:"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800" },
              { name:"Paris, France", price:"890 properties", cat:"City", img:"https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800" },
              { name:"Goa, India", price:"450 properties", cat:"Beach", img:"https://images.unsplash.com/photo-1512343879784-a95e0c52187b?w=800" },
              { name:"Kyoto, Japan", price:"230 properties", cat:"Heritage", img:"https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800" },
            ].map((dst, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[3/4]">
                <img src={dst.img} alt={dst.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-brand-black text-2xs font-medium px-3 py-1 rounded-pill">
                  {dst.cat}
                </div>
                <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0">
                  <ArrowRight size={14} className="text-brand-black" />
                </div>
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display text-xl font-bold text-white">{dst.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{dst.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOTEL GRID ── */}
      <section className="py-32 w-full bg-brand-soft fade-up">
        <div className="max-w-content mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
            <div>
              <span className="section-label mb-3 block">Handpicked</span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand-black">Featured Properties</h2>
            </div>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
                <ChevronLeft size={18} className="text-brand-black" />
              </button>
              <button className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center cursor-pointer hover:bg-white transition-colors">
                <ChevronRightIcon size={18} className="text-brand-black" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name:"Taj Ocean Resort", loc:"Goa, India", price:"₹12,400", rating:4.9, revs:342, img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" },
              { name:"The Peninsula", loc:"Bangkok, TH", price:"₹24,000", rating:4.8, revs:218, img:"https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=800" },
              { name:"Ritz Carlton", loc:"Dubai, UAE", price:"₹45,000", rating:5.0, revs:892, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
              { name:"Four Seasons", loc:"Maldives", price:"₹85,000", rating:4.9, revs:156, img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
            ].map((hotel, i) => (
              <div key={i} className="group bg-white border border-brand-border rounded-xl shadow-card overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-200">
                <div className="relative h-48 overflow-hidden">
                  <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform">
                    <Heart size={16} className="text-brand-muted hover:text-brand-danger" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-bold text-brand-black">{hotel.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-brand-muted mt-1">{hotel.loc}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-brand-gold text-sm">★</span>
                    <span className="text-2xs font-medium bg-brand-black text-white px-2 py-0.5 rounded">{hotel.rating}</span>
                    <span className="text-xs text-brand-muted text-2xs">({hotel.revs})</span>
                  </div>
                  <div className="flex gap-2 flex-wrap mt-3">
                    {['Pool', 'Spa', 'WiFi'].map(am => (
                      <span key={am} className="text-2xs border border-brand-border rounded-pill px-2 py-0.5 text-brand-muted">{am}</span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div>
                      <span className="font-body text-xl font-bold text-brand-black">{hotel.price}</span>
                      <span className="text-xs text-brand-muted block mb-0.5">per night</span>
                    </div>
                    <span className="text-xs font-medium text-brand-black underline opacity-0 group-hover:opacity-100 transition-opacity mt-2 block cursor-pointer">
                      View Deal
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-28 bg-brand-black overflow-hidden fade-up">
        <img src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=1920" alt="CTA BG" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <h2 className="font-display text-5xl font-bold text-white mb-4">Elevate your stay</h2>
          <p className="text-white/70 text-lg mb-10">
            Sign up for TravelEase Elite and unlock exclusive room upgrades and late checkouts.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-brand-black font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:bg-gray-100 active:scale-95 flex items-center gap-2">
              Join for Free
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HotelSearch;
