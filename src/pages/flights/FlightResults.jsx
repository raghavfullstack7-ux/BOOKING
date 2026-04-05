import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Plane, ChevronLeft, ChevronRight } from 'lucide-react';
import FlightCard from '../../components/flight/FlightCard';

const FlightResults = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  // Read search params
  const from = searchParams.get('from') || 'Delhi';
  const to = searchParams.get('to') || 'Goa';
  const date = searchParams.get('date') || '15 Apr';
  const travelers = searchParams.get('travelers') || '1 Adult';

  const resultsPerPage = 5;
  const totalResults = 12;

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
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
    // Simulate loading more results
    await new Promise(resolve => setTimeout(resolve, 1000));
    setPage(p => p + 1);
    setLoadingMore(false);
  };

  const allFlights = [
    { airline: "IndiGo", flightCode: "6E-451", departTime: "06:00", departCity: "DEL", departName: "Delhi", arriveTime: "08:30", arriveCity: "GOI", arriveName: "Goa", duration: "2h 30m", stops: "Non-stop", price: "₹4,250", baseFare: 3500, taxes: 750, discount: 0, total: 4250 },
    { airline: "Air India", flightCode: "AI-102", departTime: "09:15", departCity: "DEL", departName: "Delhi", arriveTime: "11:50", arriveCity: "GOI", arriveName: "Goa", duration: "2h 35m", stops: "Non-stop", price: "₹4,800", baseFare: 4000, taxes: 800, discount: 0, total: 4800 },
    { airline: "Vistara", flightCode: "UK-991", departTime: "14:00", departCity: "DEL", departName: "Delhi", arriveTime: "18:45", arriveCity: "GOI", arriveName: "Goa", duration: "4h 45m", stops: "1 Stop", price: "₹5,100", baseFare: 4300, taxes: 800, discount: 0, total: 5100 },
    { airline: "SpiceJet", flightCode: "SG-234", departTime: "07:30", departCity: "DEL", departName: "Delhi", arriveTime: "10:00", arriveCity: "GOI", arriveName: "Goa", duration: "2h 30m", stops: "Non-stop", price: "₹3,900", baseFare: 3200, taxes: 700, discount: 0, total: 3900 },
    { airline: "Air India Express", flightCode: "IX-876", departTime: "11:00", departCity: "DEL", departName: "Delhi", arriveTime: "14:30", arriveCity: "GOI", arriveName: "Goa", duration: "3h 30m", stops: "1 Stop", price: "₹4,500", baseFare: 3700, taxes: 800, discount: 0, total: 4500 },
    { airline: "IndiGo", flightCode: "6E-712", departTime: "16:30", departCity: "DEL", departName: "Delhi", arriveTime: "19:00", arriveCity: "GOI", arriveName: "Goa", duration: "2h 30m", stops: "Non-stop", price: "₹4,650", baseFare: 3850, taxes: 800, discount: 0, total: 4650 },
    { airline: "Vistara", flightCode: "UK-445", departTime: "19:45", departCity: "DEL", departName: "Delhi", arriveTime: "23:15", arriveCity: "GOI", arriveName: "Goa", duration: "3h 30m", stops: "1 Stop", price: "₹5,800", baseFare: 4900, taxes: 900, discount: 0, total: 5800 },
    { airline: "Air India", flightCode: "AI-887", departTime: "21:00", departCity: "DEL", departName: "Delhi", arriveTime: "23:30", arriveCity: "GOI", arriveName: "Goa", duration: "2h 30m", stops: "Non-stop", price: "₹5,200", baseFare: 4350, taxes: 850, discount: 0, total: 5200 },
  ];

  const displayedFlights = allFlights.slice(0, page * resultsPerPage);
  const hasMore = displayedFlights.length < allFlights.length;

  return (
    <div className="bg-brand-soft min-h-screen pb-32">
      {/* ── TOP STICKY BAR ── */}
      <div className="sticky top-18 z-40 bg-white border-b border-brand-border py-4 fade-up">
        <div className="max-w-content mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane size={18} className="text-brand-muted" />
            <h1 className="font-display text-xl font-bold text-brand-black">{from} → {to}</h1>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3">{date}</span>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3 hidden sm:block">{travelers}</span>
          </div>
          <Link
            to="/flights"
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
                <span>Price</span>
                <span>₹3,000 - ₹15,000</span>
              </div>
              <input type="range" min="3000" max="15000" className="w-full h-1 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-black" />
            </div>

            {/* Stops */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Stops</span>
              {['Non-Stop', '1 Stop', '2+ Stops'].map(stop => (
                <label key={stop} className="flex items-center gap-3 py-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-brand-border accent-brand-black cursor-pointer" />
                  <span className="text-sm text-brand-muted group-hover:text-brand-black transition-colors">{stop}</span>
                </label>
              ))}
            </div>

            {/* Departure */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Departure Time</span>
              <div className="grid grid-cols-2 gap-2">
                {['00-06', '06-12', '12-18', '18-00'].map((time, i) => (
                  <div key={time} className={`border rounded-lg p-3 text-center cursor-pointer text-xs transition-colors duration-150 ${i === 1 ? 'border-brand-black bg-brand-soft text-brand-black font-semibold' : 'border-brand-border hover:border-brand-black text-brand-muted'}`}>
                    {time}
                  </div>
                ))}
              </div>
            </div>

            <button className="bg-brand-black text-white font-body text-sm font-medium px-7 py-3 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 w-full mt-6">
              Apply Filters
            </button>
          </div>
        </aside>

        {/* ── RESULTS ── */}
        <main className="flex-1 fade-up">
          {/* Sort Tabs */}
          <div className="flex gap-2 border-b border-brand-border mb-6 overflow-x-auto scrollbar-hide">
            {['Cheapest', 'Fastest', 'Earliest', 'Best'].map((tab, i) => (
              <button key={tab} className={`flex-1 min-w-[100px] pb-3 text-sm font-medium transition-colors duration-150 cursor-pointer border-b-2 text-center ${i === 0 ? 'border-brand-black text-brand-black' : 'border-transparent text-brand-muted hover:text-brand-black'}`}>
                {tab}
              </button>
            ))}
          </div>

          <p className="text-sm text-brand-muted mb-4">
            {loading ? 'Searching...' : `${totalResults} flights found`}
            {page > 1 && !loading && ` (showing ${displayedFlights.length})`}
          </p>

          <div className="flex flex-col gap-4">
            {loading ? (
              // Skeletons
              [1, 2, 3].map(sk => (
                <div key={sk} className="h-28 animate-pulse bg-gray-200/50 rounded-xl border border-brand-border"></div>
              ))
            ) : (
              // Results
              displayedFlights.map((flight, i) => (
                <FlightCard key={i} flight={flight} />
              ))
            )}
          </div>

          {/* Pagination */}
          {!loading && hasMore && (
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-sm text-brand-muted hover:text-brand-black transition-colors cursor-pointer bg-transparent border-none"
                >
                  Showing {displayedFlights.length} of {allFlights.length} flights
                </button>
              </div>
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
                  <>
                    Load More Flights <ChevronRight size={16} />
                  </>
                )}
              </button>
            </div>
          )}

          {!loading && !hasMore && page > 1 && (
            <p className="text-center text-sm text-brand-muted mt-8">
              You've seen all {allFlights.length} available flights
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default FlightResults;
