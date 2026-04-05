import React, { useEffect } from 'react';
import { ChevronDown, ArrowRight, Heart, ChevronLeft, ChevronRight as ChevronRightIcon } from 'lucide-react';
import SearchBar from '../../components/common/SearchBar';

const FlightSearch = () => {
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
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920" 
          alt="Hero background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
        
        <div className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto pt-20">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-4 py-2 rounded-pill mb-6">
            The World is Yours to Explore
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-4">
            Find amazing flights,<br/>hotels & more
          </h1>
          <p className="text-white/80 text-lg mb-12">
            Book your next adventure with the most trusted travel platform.
          </p>

          <div className="bg-white rounded-2xl shadow-modal p-6 w-full max-w-4xl mx-auto text-left">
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
            <span className="font-display text-4xl font-bold text-brand-black">2M+</span>
            <span className="text-sm text-brand-muted mt-1">Happy Travelers</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">400+</span>
            <span className="text-sm text-brand-muted mt-1">Airlines</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">1.5M</span>
            <span className="text-sm text-brand-muted mt-1">Hotels Worldwide</span>
          </div>
          <div className="flex flex-col items-center text-center md:border-r md:border-brand-border">
            <span className="font-display text-4xl font-bold text-brand-black">24/7</span>
            <span className="text-sm text-brand-muted mt-1">Expert Support</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-display text-4xl font-bold text-brand-black">4.9</span>
            <span className="text-sm text-brand-muted mt-1">Average Review</span>
          </div>
        </div>
      </section>

      {/* ── ABOUT SECTION ── */}
      <section className="py-32 w-full max-w-content mx-auto px-6 fade-up">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="section-label mb-3 block">Why TravelEase</span>
            <h2 className="font-display text-4xl font-bold mb-8 leading-tight text-brand-black">
              The smarter way<br/>to book travel
            </h2>
            
            <div className="divide-y divide-brand-border">
              <div className="py-5 flex items-start justify-between gap-8">
                <span className="font-medium text-brand-black text-base w-40 shrink-0">Best Price Guarantee</span>
                <p className="text-brand-muted text-sm leading-relaxed">Find a lower price? We'll refund the difference. We continuously scan the web to ensure you're getting the best deal possible.</p>
              </div>
              <div className="py-5 flex items-start justify-between gap-8">
                <span className="font-medium text-brand-black text-base w-40 shrink-0">Flexible Bookings</span>
                <p className="text-brand-muted text-sm leading-relaxed">Plans change. That's why we offer free cancellation and easy modifications on most hotels and flights.</p>
              </div>
              <div className="py-5 flex items-start justify-between gap-8">
                <span className="font-medium text-brand-black text-base w-40 shrink-0">Earn Rewards</span>
                <p className="text-brand-muted text-sm leading-relaxed">Every booking earns you miles. Use them for free flights, hotel upgrades, and exclusive VIP lounge access.</p>
              </div>
            </div>

            <button className="bg-brand-black text-white font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center gap-2 mt-8">
              Learn More <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 group">
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] mt-8">
              <img src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800" alt="India" className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white rounded-pill px-3 py-1.5 text-xs font-medium text-brand-black">Taj Mahal, India</div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={14} className="text-brand-black" /></div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800" alt="France" className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white rounded-pill px-3 py-1.5 text-xs font-medium text-brand-black">Paris, France</div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={14} className="text-brand-black" /></div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] mt-8">
              <img src="https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800" alt="Netherlands" className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white rounded-pill px-3 py-1.5 text-xs font-medium text-brand-black">Amsterdam, NL</div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={14} className="text-brand-black" /></div>
            </div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/5] -mt-8">
              <img src="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800" alt="UAE" className="w-full h-full object-cover" />
              <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white rounded-pill px-3 py-1.5 text-xs font-medium text-brand-black">Dubai, UAE</div>
              <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><ArrowRight size={14} className="text-brand-black" /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── POPULAR ROUTES ── */}
      <section className="py-32 w-full bg-brand-soft fade-up">
        <div className="max-w-content mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
            <div>
              <span className="section-label mb-3 block">Domestic Flights</span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand-black">Popular Routes</h2>
            </div>
            <span className="text-brand-muted text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer">
              View All Flights →
            </span>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {[
              { img:"https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800", route:"Delhi to Mumbai", info:"Direct • 2h 15m", price:"₹4,250", badge:"text-xs px-3 py-1 rounded-pill bg-brand-black text-white font-medium" },
              { img:"https://images.unsplash.com/photo-1598091383021-14ddee147322?w=800", route:"Bangalore to Goa", info:"Direct • 1h 20m", price:"₹3,100", badge:"text-xs px-3 py-1 rounded-pill bg-amber-50 text-amber-700 font-medium" },
              { img:"https://images.unsplash.com/photo-1623554160492-4e0ab85e8a71?w=800", route:"Mumbai to Bangalore", info:"Direct • 1h 45m", price:"₹3,800", badge:"text-xs px-3 py-1 rounded-pill bg-brand-black text-white font-medium" },
              { img:"https://images.unsplash.com/photo-1512343879784-a95e0c52187b?w=800", route:"Delhi to Pune", info:"Direct • 2h 10m", price:"₹4,900", badge:"" },
            ].map((route, i) => (
              <div key={i} className="snap-start shrink-0 w-72 bg-white border border-brand-border rounded-xl shadow-card overflow-hidden cursor-pointer hover:shadow-hover hover:-translate-y-1 transition-all duration-200">
                <img src={route.img} alt={route.route} className="w-full h-44 object-cover" />
                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-brand-black">{route.route}</h3>
                  <p className="text-xs text-brand-muted mt-1">{route.info}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="font-body text-lg font-semibold text-brand-black">{route.price}</span>
                    {route.badge && <span className={route.badge}>{i === 1 ? 'Trending' : 'Cheapest'}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING DESTINATIONS ── */}
      <section className="py-32 w-full fade-up">
        <div className="max-w-content mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
            <div>
              <span className="section-label mb-3 block">Global Escapes</span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand-black">Trending Destinations</h2>
            </div>
            <span className="text-brand-muted text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer">
              Explore All →
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { name:"Bali, Indonesia", price:"Flights from ₹18,000", cat:"Tropical", img:"https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800" },
              { name:"London, UK", price:"Flights from ₹45,000", cat:"Culture", img:"https://images.unsplash.com/photo-1513635269975-5969336cd100?w=800" },
              { name:"Tokyo, Japan", price:"Flights from ₹35,000", cat:"Cityscape", img:"https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800" },
              { name:"Maldives", price:"Flights from ₹22,000", cat:"Romantic", img:"https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800" },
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

      {/* ── EXPLORE HOTELS ── */}
      <section className="py-32 w-full bg-brand-soft fade-up">
        <div className="max-w-content mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
            <div>
              <span className="section-label mb-3 block">Luxury Stays</span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-brand-black">Explore Premium Hotels</h2>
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
                      Book Now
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
        <img src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=1920" alt="CTA BG" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
          <h2 className="font-display text-5xl font-bold text-white mb-4">Ready to travel?</h2>
          <p className="text-white/70 text-lg mb-10">
            Join thousands of travelers who trust us for their journey. Download our app for exclusive mobile-only deals.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-white text-brand-black font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:bg-gray-100 active:scale-95 flex items-center gap-2">
              Book a Flight
            </button>
            <button className="bg-transparent text-white font-body text-sm font-medium px-7 py-3 rounded-pill border border-white cursor-pointer transition-all duration-150 hover:bg-white/10 active:scale-95">
              Get the App
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FlightSearch;
