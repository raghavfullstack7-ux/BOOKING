import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, ChevronRight } from 'lucide-react';

const FlightCard = ({ flight = {} }) => {
  const navigate = useNavigate();
  // Default mocks for presentation
  const airline = flight.airline || "Indigo";
  const flightCode = flight.flightCode || "6E-1234";
  const departTime = flight.departTime || "06:00";
  const departCity = flight.departCity || "DEL";
  const arriveTime = flight.arriveTime || "08:30";
  const arriveCity = flight.arriveCity || "GOI";
  const duration = flight.duration || "2h 30m";
  const stops = flight.stops || "Non-stop";
  const price = flight.price || "₹5,400";
  const isRefundable = flight.refundable ?? true;

  return (
    <div className="bg-white border border-brand-border rounded-xl shadow-card hover:shadow-hover hover:-translate-y-1 transition-all duration-200 p-5 fade-up">
      <div className="flex flex-col md:flex-row items-center gap-6">
        
        {/* LEFT (airline) */}
        <div className="flex items-center gap-3 w-40 shrink-0">
          <div className="w-10 h-10 rounded-full bg-brand-soft flex items-center justify-center text-xs font-bold text-brand-black">
            {airline.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="font-bold text-sm text-brand-black">{airline}</div>
            <div className="text-xs text-brand-muted">{flightCode}</div>
          </div>
        </div>

        {/* CENTER-LEFT */}
        <div className="text-center">
          <div className="font-display text-2xl font-bold text-brand-black">{departTime}</div>
          <div className="text-sm text-brand-muted mt-1">{departCity}</div>
        </div>

        {/* CENTER */}
        <div className="flex-1 flex flex-col items-center gap-1 w-full md:w-auto">
          <div className="text-xs text-brand-muted">{duration}</div>
          <div className="flex items-center gap-2 w-full">
            <div className="h-px bg-brand-border flex-1"></div>
            <Plane size={14} className="text-brand-light" />
            <div className="h-px bg-brand-border flex-1"></div>
          </div>
          <div className={`text-xs px-3 py-1 rounded-pill font-medium ${stops === 'Non-stop' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
            {stops}
          </div>
        </div>

        {/* CENTER-RIGHT */}
        <div className="text-center">
          <div className="font-display text-2xl font-bold text-brand-black">{arriveTime}</div>
          <div className="text-sm text-brand-muted mt-1">{arriveCity}</div>
        </div>

        {/* RIGHT */}
        <div className="text-right shrink-0 md:ml-auto w-full md:w-auto mt-4 md:mt-0 flex flex-col items-center md:items-end">
          <div className="font-display text-2xl font-bold text-brand-black">{price}</div>
          <div className="text-xs text-brand-muted mt-1">per person</div>
          <button onClick={() => { sessionStorage.setItem('selectedFlight', JSON.stringify(flight)); navigate('/flights/details'); }} className="bg-brand-black text-white font-body text-xs font-medium px-6 py-2 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center gap-2 mt-3">
            View Deal <ChevronRight size={14} />
          </button>
          {isRefundable && (
            <div className="text-2xs px-2 py-0.5 rounded-pill bg-green-50 text-green-700 font-medium mt-2">
              Refundable
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FlightCard;
