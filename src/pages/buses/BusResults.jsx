import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Bus as BusIcon, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';

const BusResults = () => {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Read search params
  const from = searchParams.get('from') || 'Bangalore';
  const to = searchParams.get('to') || 'Goa';
  const date = searchParams.get('date') || '24 Apr';
  const passengers = searchParams.get('passengers') || '1 Ticket';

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

  const allBuses = [
    { id: 1, op: "Intercity SmartBus", type: "A/C Sleeper (2+1)", dep: "21:00", arr: "06:30", dur: "9h 30m", from: "Majestic", to: "Panjim", price: "₹1,250", seats: 12 },
    { id: 2, op: "VRL Travels", type: "Volvo Multi-Axle A/C Semi Sleeper", dep: "21:30", arr: "07:15", dur: "9h 45m", from: "Anand Rao Circle", to: "Mapusa", price: "₹950", seats: 4 },
    { id: 3, op: "KSRTC Airavat", type: "AC Classic Seater", dep: "22:00", arr: "08:00", dur: "10h 00m", from: "Shanti Nagar", to: "Panjim Bus Stand", price: "₹850", seats: 21 },
    { id: 4, op: "Sugama Tourists", type: "Non-AC Sleeper", dep: "20:00", arr: "05:30", dur: "9h 30m", from: "Majestic", to: "Margao", price: "₹650", seats: 18 },
    { id: 5, op: "Shimla Express", type: "Volvo A/C Seater", dep: "23:00", arr: "08:30", dur: "9h 30m", from: "Kalasipalyam", to: "Panjim", price: "₹1,100", seats: 8 },
    { id: 6, op: "Orange Travels", type: "A/C Sleeper (2+2)", dep: "21:45", arr: "07:00", dur: "9h 15m", from: "Electronic City", to: "Vasco", price: "₹1,050", seats: 15 },
    { id: 7, op: "Bharat Benz", type: "AC Seater", dep: "20:30", arr: "06:15", dur: "9h 45m", from: "Hebbal", to: "Panjim", price: "₹750", seats: 25 },
    { id: 8, op: "KPN Travels", type: "Volvo Multi-Axle", dep: "22:30", arr: "08:00", dur: "9h 30m", from: "Mysore Road", to: "Mapusa", price: "₹1,350", seats: 6 },
  ];

  const resultsPerPage = 4;
  const displayedBuses = allBuses.slice(0, page * resultsPerPage);
  const hasMore = displayedBuses.length < allBuses.length;

  return (
    <div className="bg-brand-soft min-h-screen pb-32">
      {/* ── TOP STICKY BAR ── */}
      <div className="sticky top-18 z-40 bg-white border-b border-brand-border py-4 fade-up">
        <div className="max-w-content mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BusIcon size={18} className="text-brand-muted" />
            <h1 className="font-display text-xl font-bold text-brand-black">{from} → {to}</h1>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3 hidden sm:block">{date}</span>
            <span className="text-sm text-brand-muted border-l border-brand-border pl-3 hidden md:block">{passengers}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/buses"
              className="text-brand-muted text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer bg-transparent border-none flex items-center gap-1"
            >
              <ChevronLeft size={14} /> Modify Search
            </Link>
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center gap-1.5 text-xs font-bold border border-brand-border rounded-lg px-3 py-1.5 hover:bg-brand-soft transition-colors"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 max-w-content mx-auto px-6 pt-8">

        {/* ── SIDEBAR ── */}
        <aside className={`w-64 shrink-0 sticky top-40 self-start fade-up transition-transform lg:block ${sidebarOpen ? 'fixed inset-y-0 left-0 z-50 bg-white p-5 shadow-2xl overflow-y-auto w-72' : 'hidden'}`}>
          {sidebarOpen && (
            <div className="flex justify-between items-center mb-4 lg:hidden">
              <h2 className="font-bold text-brand-black">Filters</h2>
              <button onClick={() => setSidebarOpen(false)} className="text-brand-black text-sm font-bold">Done</button>
            </div>
          )}
          <div className="bg-white border border-brand-border rounded-xl p-5 shadow-card">
            <div className="font-body text-base font-semibold mb-5 flex justify-between items-center text-brand-black">
              Filters
              <button className="text-brand-black underline text-xs font-medium bg-transparent border-none cursor-pointer">
                Clear All
              </button>
            </div>

            {/* Bus Type */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Bus Type</span>
              {['AC', 'Non-AC', 'Sleeper', 'Seater', 'Volvo'].map(type => (
                <label key={type} className="flex items-center gap-3 py-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-brand-border accent-brand-black cursor-pointer" />
                  <span className="text-sm text-brand-muted group-hover:text-brand-black transition-colors">{type}</span>
                </label>
              ))}
            </div>

            {/* Departure Time */}
            <div className="mt-6 border-t border-brand-border pt-5">
              <span className="text-xs font-bold text-brand-black uppercase tracking-wide mb-3 block">Departure Time</span>
              <div className="grid grid-cols-2 gap-2">
                {['Morning', 'Afternoon', 'Evening', 'Night'].map((time, i) => (
                  <div key={time} className={`border rounded-lg p-3 text-center cursor-pointer text-xs transition-colors duration-150 ${i === 0 ? 'border-brand-black bg-brand-soft text-brand-black font-semibold' : 'border-brand-border hover:border-brand-black text-brand-muted'}`}>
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

        {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

        {/* ── RESULTS ── */}
        <main className="flex-1 fade-up">
          <div className="flex gap-2 border-b border-brand-border mb-6 overflow-x-auto scrollbar-hide">
            {['Cheapest', 'Earliest Bus', 'Top Rated'].map((tab, i) => (
              <button key={tab} className={`flex-1 min-w-[100px] pb-3 text-sm font-medium transition-colors duration-150 cursor-pointer border-b-2 text-center ${i === 0 ? 'border-brand-black text-brand-black' : 'border-transparent text-brand-muted hover:text-brand-black'}`}>
                {tab}
              </button>
            ))}
          </div>

          <p className="text-sm text-brand-muted mb-4">
            {loading ? 'Searching routes...' : `${allBuses.length} buses found`}
            {page > 1 && !loading && ` (showing ${displayedBuses.length})`}
          </p>

          <div className="flex flex-col gap-4">
            {loading ? (
              [1, 2, 3].map(sk => (
                <div key={sk} className="h-28 animate-pulse bg-gray-200/50 rounded-xl border border-brand-border"></div>
              ))
            ) : (
              displayedBuses.map((bus) => (
                <div key={bus.id} className="bg-white border border-brand-border rounded-xl shadow-card p-5 fade-up hover:shadow-hover hover:-translate-y-1 transition-all duration-200">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="w-40 shrink-0">
                      <h3 className="font-bold text-brand-black text-sm">{bus.op}</h3>
                      <p className="text-xs text-brand-muted mt-0.5">{bus.type}</p>
                    </div>

                    <div className="text-center">
                      <div className="font-display text-2xl font-bold text-brand-black">{bus.dep}</div>
                      <div className="text-xs text-brand-muted mt-1">{bus.from}</div>
                    </div>

                    <div className="flex-1 flex flex-col items-center gap-1 w-full md:w-auto">
                      <div className="text-xs text-brand-muted">{bus.dur}</div>
                      <div className="flex items-center gap-2 w-full">
                        <div className="h-[2px] bg-brand-border border-dashed flex-1"></div>
                        <BusIcon size={14} className="text-brand-light" />
                        <div className="h-[2px] bg-brand-border border-dashed flex-1"></div>
                      </div>
                    </div>

                    <div className="text-center">
                      <div className="font-display text-2xl font-bold text-brand-black">{bus.arr}</div>
                      <div className="text-xs text-brand-muted mt-1">{bus.to}</div>
                    </div>

                    <div className="text-right shrink-0 md:ml-auto w-full md:w-auto mt-4 md:mt-0 flex flex-col items-center md:items-end">
                      <div className={`text-xs font-medium mb-1 border tracking-wide rounded px-1.5 py-0.5 ${bus.seats > 10 ? 'border-green-200 text-green-600 bg-green-50' : 'border-brand-danger/20 text-brand-danger bg-red-50'}`}>
                        {bus.seats} seats left
                      </div>
                      <div className="font-display text-2xl font-bold text-brand-black">{bus.price}</div>
                      <Link to="/buses/checkout" className="bg-brand-black text-white font-body text-xs font-medium px-6 py-2 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 text-center mt-2 w-full sm:w-auto block">
                        Select Seats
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
                  <>Load More Buses <ChevronRight size={16} /></>
                )}
              </button>
            </div>
          )}

          {!loading && !hasMore && page > 1 && (
            <p className="text-center text-sm text-brand-muted mt-8">
              You've seen all {allBuses.length} available buses
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default BusResults;
