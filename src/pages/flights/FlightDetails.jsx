import React, { useEffect, useState } from 'react';
import { Plane, ChevronDown, Check, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEFAULT_FLIGHT = {
  airline: 'Indigo',
  flightCode: '6E-451',
  departTime: '06:00',
  departCity: 'DEL',
  departName: 'Delhi',
  arriveTime: '08:30',
  arriveCity: 'GOI',
  arriveName: 'Goa',
  duration: '2h 30m',
  stops: 'Non-stop',
  baseFare: 3500,
  taxes: 750,
  discount: 250,
  total: 4000,
};

const FlightDetails = () => {
  const [flight, setFlight] = useState(DEFAULT_FLIGHT);

  useEffect(() => {
    const stored = sessionStorage.getItem('selectedFlight');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFlight({
          ...DEFAULT_FLIGHT,
          ...parsed,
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

  return (
    <div className="bg-brand-soft min-h-screen">
      <div className="max-w-content mx-auto px-6 py-12">
        <div className="mb-8 fade-up">
          <h1 className="font-display text-3xl font-bold text-brand-black mb-2">Review your flight</h1>
          <p className="text-brand-muted text-sm border-l-2 border-brand-black pl-3 ml-1">
            {flight.departCity === 'DEL' ? 'Delhi' : flight.departName} ({flight.departCity}) to {flight.arriveCity === 'GOI' ? 'Goa' : flight.arriveName} ({flight.arriveCity})
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-2 fade-up">
            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6 shadow-card hover:shadow-hover transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-brand-soft flex items-center justify-center font-bold text-brand-black">
                  {flight.airline.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-brand-black">{flight.airline} {flight.flightCode}</h3>
                  <p className="text-xs text-brand-muted">Economy</p>
                </div>
              </div>

              <div className="flex items-start md:items-center justify-between gap-4 flex-col md:flex-row relative">
                <div className="md:hidden absolute left-[23px] top-8 bottom-8 w-[2px] bg-brand-border border-dashed z-0"></div>

                <div className="flex items-center md:flex-col gap-4 md:gap-2 text-left md:text-center z-10 relative bg-white pr-4 md:pr-0">
                  <div className="w-12 h-12 rounded-full border-2 border-brand-black flex items-center justify-center bg-white">
                    <span className="font-display font-bold">{flight.departTime}</span>
                  </div>
                  <div>
                    <p className="font-bold text-brand-black">{flight.departCity === 'DEL' ? 'Delhi' : flight.departName} ({flight.departCity})</p>
                    <p className="text-xs text-brand-muted">Terminal 3</p>
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center pl-16 md:pl-0 z-10 relative w-full md:w-auto my-4 md:my-0">
                  <span className="text-xs text-brand-muted font-medium bg-white px-2 mb-1">{flight.duration}</span>
                  <div className="hidden md:flex items-center w-full">
                    <div className="flex-1 h-[2px] border-t-2 border-dashed border-brand-border"></div>
                    <Plane size={18} className="text-brand-black mx-2" />
                    <div className="flex-1 h-[2px] border-t-2 border-dashed border-brand-border"></div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-pill bg-green-50 text-green-700 font-medium mt-1">{flight.stops}</span>
                </div>

                <div className="flex items-center md:flex-col gap-4 md:gap-2 text-left md:text-center z-10 relative bg-white pr-4 md:pr-0">
                  <div className="w-12 h-12 rounded-full border-2 border-brand-black flex items-center justify-center bg-brand-black text-white">
                    <span className="font-display font-bold">{flight.arriveTime}</span>
                  </div>
                  <div>
                    <p className="font-bold text-brand-black">{flight.arriveCity === 'GOI' ? 'Goa' : flight.arriveName} ({flight.arriveCity})</p>
                    <p className="text-xs text-brand-muted">Terminal 1</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-brand-border rounded-xl p-8 mb-6">
              <h3 className="font-body text-lg font-bold text-brand-black mb-4">Baggage Information</h3>
              <table className="w-full text-sm border-collapse mt-4">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4 bg-brand-soft font-medium text-brand-muted rounded-tl-lg">Type</th>
                    <th className="text-left py-3 px-4 bg-brand-soft font-medium text-brand-muted">Check-in</th>
                    <th className="text-left py-3 px-4 bg-brand-soft font-medium text-brand-muted rounded-tr-lg">Cabin</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-4 px-4 border-t border-brand-border font-medium">Adult</td>
                    <td className="py-4 px-4 border-t border-brand-border">15 Kgs (1 piece)</td>
                    <td className="py-4 px-4 border-t border-brand-border">7 Kgs (1 piece)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-white border border-brand-border rounded-xl p-8">
              <h3 className="font-body text-lg font-bold text-brand-black mb-4">Fare Rules</h3>
              <div className="border border-brand-border rounded-lg overflow-hidden">
                <div className="border-b border-brand-border py-4 px-5 flex justify-between items-center cursor-pointer hover:bg-brand-soft transition-colors">
                  <span className="font-medium text-brand-black">Cancellation</span>
                  <ChevronDown size={18} className="text-brand-muted" />
                </div>
                <div className="py-4 px-5 flex justify-between items-center cursor-pointer hover:bg-brand-soft transition-colors">
                  <span className="font-medium text-brand-black">Date Change</span>
                  <ChevronDown size={18} className="text-brand-muted" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
            <div className="sticky top-32 self-start">
              <div className="bg-white border border-brand-border rounded-xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
                <h3 className="font-display text-xl font-bold text-brand-black mb-6">Fare Summary</h3>

                <div className="flex flex-col gap-3">
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Base Fare</span>
                    <span className="font-medium text-brand-black">&#8377;{flight.baseFare.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm py-1">
                    <span className="text-brand-muted">Taxes &amp; Surcharges</span>
                    <span className="font-medium text-brand-black">&#8377;{flight.taxes.toLocaleString()}</span>
                  </div>
                  {flight.discount > 0 && (
                    <div className="flex justify-between text-sm py-1 text-green-700">
                      <span>Discount</span>
                      <span className="font-medium">-&#8377;{flight.discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between font-bold text-xl border-t border-brand-border pt-5 mt-5">
                  <span className="font-display text-brand-black">Total</span>
                  <span className="font-display text-brand-black">&#8377;{flight.total.toLocaleString()}</span>
                </div>

                <Link to="/flights/review" className="bg-brand-black text-white font-body text-base font-medium px-7 py-4 rounded-pill border-none transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 w-full mt-8">
                  Proceed to Book
                </Link>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="text-center flex flex-col items-center gap-1">
                    <ShieldCheck size={20} className="text-brand-success" />
                    <span className="text-xs text-brand-muted uppercase tracking-wider">Secure</span>
                  </div>
                  <div className="text-center flex flex-col items-center gap-1 border-l border-brand-border pl-3">
                    <Check size={20} className="text-brand-success" />
                    <span className="text-xs text-brand-muted uppercase tracking-wider">Verified</span>
                  </div>
                  <div className="text-center flex flex-col items-center gap-1 border-l border-brand-border pl-3">
                    <Check size={20} className="text-brand-success" />
                    <span className="text-xs text-brand-muted uppercase tracking-wider">Refund</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;
