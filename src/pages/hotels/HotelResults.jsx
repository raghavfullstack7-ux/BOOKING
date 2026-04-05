import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const HotelResults = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // Read search params
  const city = searchParams.get('city') || 'Goa, India';
  const checkin = searchParams.get('checkin') || '24 Apr';
  const checkout = searchParams.get('checkout') || '28 Apr';
  const guests = searchParams.get('guests') || '2 Adults, 1 Room';

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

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

  const handleLoadMore = async () => {
    setLoadingMore(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setPage(p => p + 1);
    setLoadingMore(false);
  };

  const allHotels = [
    { id: "1", name:"Taj Ocean Resort", loc:"Candolim, Goa", price:"₹12,400", rating:4.9, revs:342, img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" },
    { id: "2", name:"W Goa", loc:"Vagator, Goa", price:"₹18,000", rating:4.8, revs:218, img:"https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=800" },
    { id: "3", name:"ITC Grand Goa", loc:"Cansaulim, Goa", price:"₹15,000", rating:5.0, revs:892, img:"https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800" },
    { id: "4", name:"Marriott Resort", loc:"Panaji, Goa", price:"₹11,000", rating:4.7, revs:156, img:"https://images.unsplash.com/photo-1551882547-ff40c0d12256?w=800" },
    { id: "5", name:"Taj Fort Aguada", loc:"Sinquerim, Goa", price:"₹16,500", rating:4.8, revs:421, img:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800" },
    { id: "6", name:"Leela Goa", loc:"Mobor, Goa", price:"₹22,000", rating:4.9, revs:287, img:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" },
    { id: "7", name:"Banyon Tree", loc:" Vagator, Goa", price:"₹14,200", rating:4.6, revs:198, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" },
    { id: "8", name:"Holiday Inn Goa", loc:"Anjuna, Goa", price:"₹8,500", rating:4.5, revs:312, img:"https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800" },
  ];

  const resultsPerPage = 4;
  const displayedHotels = allHotels.slice(0, page * resultsPerPage);
  const hasMore = displayedHotels.length < allHotels.length;

  return (
    <div className="bg-brand-soft min-h-screen pb-32">
      {/* ── TOP STICKY BAR ── */}
      <div className="sticky top-18 z-40 bg-white border-b border-brand-border py-4 fade-up">
        <div className="max-w-content mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-xl font-bold text-brand-black">{city}</h1>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3 hidden sm:block">{checkin} - {checkout}</span>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3 hidden md:block">{guests}</span>
          </div>
          <Link
            to="/hotels"
            className="text-brand-muted text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer bg-transparent border-none flex items-center gap-1"
          >
            <ChevronLeft size={14} /> Modify Search
          </Link>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 max-w-content mx-auto px-6 pt-8">

        {/* ── SIDEBAR ── */}
        <aside className="w-full lg:w-72 shrink-0 sticky top-40 self-start fade-up">
          <div className="bg-white border border-brand-border rounded-xl p-5 shadow-card">
            <div className="font-body text-base font-semibold mb-5 flex justify-between items-center text-brand-black">
              Filters
              <button className="text-brand-black underline text-xs font-medium bg-transparent border-none cursor-pointer">
                Clear All
              </button>
            </div>

            {/* Price Slider */}
            <div className="mb-6">
              <div className="flex justify-between text-xs text-brand-muted mb-2 font-medium">
                <span>Price per night</span>
                <span>₹2,000 - ₹25,000+</span>
              </div>
              <input type="range" min="2000" max="25000" className="w-full h-1 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-black" />
            </div>

            {/* Star Rating */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Star Rating</span>
              {[5, 4, 3].map(star => (
                <label key={star} className="flex items-center gap-3 py-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-brand-border accent-brand-black cursor-pointer" />
                  <span className="text-sm text-brand-muted group-hover:text-brand-black transition-colors flex items-center gap-1">
                    {star} <span className="text-brand-gold">★</span> & above
                  </span>
                </label>
              ))}
            </div>

            {/* Amenities */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Amenities</span>
              {['Free WiFi', 'Swimming Pool', 'Spa', 'Free Breakfast', 'Gym'].map(amenity => (
                <label key={amenity} className="flex items-center gap-3 py-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-brand-border accent-brand-black cursor-pointer" />
                  <span className="text-sm text-brand-muted group-hover:text-brand-black transition-colors">{amenity}</span>
                </label>
              ))}
            </div>

            <button className="bg-brand-black text-white font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 w-full mt-6">
              Apply Filters
            </button>
          </div>
        </aside>

        {/* ── RESULTS ── */}
        <main className="flex-1 fade-up">
          {/* Sort Tabs */}
          <div className="flex gap-2 border-b border-brand-border mb-6">
            {['Recommended', 'Lowest Price', 'Highest Rating'].map((tab, i) => (
              <button key={tab} className={`flex-1 pb-3 text-sm font-medium transition-colors duration-150 cursor-pointer border-b-2 text-center ${i === 0 ? 'border-brand-black text-brand-black' : 'border-transparent text-brand-muted hover:text-brand-black'}`}>
                {tab}
              </button>
            ))}
          </div>

          <p className="text-sm text-brand-muted mb-4">
            {loading ? 'Searching properties...' : `${allHotels.length} properties found`}
            {page > 1 && !loading && ` (showing ${displayedHotels.length})`}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {loading ? (
              // Skeletons
              [1, 2, 3, 4].map(sk => (
                <div key={sk} className="h-64 animate-pulse bg-gray-200/50 rounded-xl border border-brand-border"></div>
              ))
            ) : (
              // Results Grid
              displayedHotels.map((hotel, i) => (
                <div key={i} className="group bg-white border border-brand-border rounded-xl shadow-card overflow-hidden hover:shadow-hover hover:-translate-y-1 transition-all duration-200 flex flex-col">
                  <div className="relative h-48 overflow-hidden shrink-0">
                    <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:scale-110 transition-transform z-10">
                      <Heart size={16} className="text-brand-muted hover:text-brand-danger" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-brand-black">{hotel.name}</h3>
                      <div className="flex items-center gap-1 text-xs text-brand-muted mt-1">{hotel.loc}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-brand-gold text-sm">★</span>
                        <span className="text-2xs font-medium bg-brand-black text-white px-2 py-0.5 rounded">{hotel.rating}</span>
                        <span className="text-xs text-brand-muted text-2xs">({hotel.revs} reviews)</span>
                      </div>
                      <div className="flex gap-2 flex-wrap mt-3">
                        {['Pool', 'Spa', 'WiFi'].map(am => (
                          <span key={am} className="text-2xs border border-brand-border rounded-pill px-2 py-0.5 text-brand-muted">{am}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-end justify-between mt-5 pt-4 border-t border-brand-border">
                      <div>
                        <span className="font-body text-xl font-bold text-brand-black">{hotel.price}</span>
                        <span className="text-xs text-brand-muted block mt-0.5">per night + taxes</span>
                      </div>
                      <Link to={`/hotels/${hotel.id}`} className="bg-brand-black text-white font-body text-xs font-medium px-5 py-2.5 rounded-pill hover:opacity-90 transition-opacity">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Load More */}
          {!loading && hasMore && (
            <div className="flex flex-col items-center gap-4 mt-8">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="bg-brand-black text-white font-body text-sm font-medium px-8 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loadingMore ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>Load More Hotels <ChevronRight size={16} /></>
                )}
              </button>
            </div>
          )}

          {!loading && !hasMore && page > 1 && (
            <p className="text-center text-sm text-brand-muted mt-8">
              You've seen all {allHotels.length} available properties
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default HotelResults;
