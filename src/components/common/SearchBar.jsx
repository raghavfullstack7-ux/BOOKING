import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Building2, Bus, Train, MapPin, Calendar, Users, Briefcase, Search, ArrowRightLeft } from 'lucide-react';

const SearchBar = () => {
  const [activeTab, setActiveTab] = useState('flights');
  const [rotated, setRotated] = useState(false);
  const navigate = useNavigate();

  const tabs = [
    { id: 'flights', label: 'Flights', icon: Plane },
    { id: 'hotels', label: 'Hotels', icon: Building2 },
    { id: 'buses', label: 'Buses', icon: Bus },
    { id: 'trains', label: 'Trains', icon: Train },
  ];

  // Search form state
  const [flightFrom, setFlightFrom] = useState('');
  const [flightTo, setFlightTo] = useState('');
  const [flightDate, setFlightDate] = useState('');
  const [flightReturn, setFlightReturn] = useState('');
  const [flightTravelers, setFlightTravelers] = useState('1 Adult');

  const [hotelCity, setHotelCity] = useState('');
  const [hotelCheckin, setHotelCheckin] = useState('');
  const [hotelCheckout, setHotelCheckout] = useState('');
  const [hotelGuests, setHotelGuests] = useState('2 Adults, 1 Room');

  const [busFrom, setBusFrom] = useState('');
  const [busTo, setBusTo] = useState('');
  const [busDate, setBusDate] = useState('');
  const [busPassengers, setBusPassengers] = useState('1 Ticket');

  const [trainFrom, setTrainFrom] = useState('');
  const [trainTo, setTrainTo] = useState('');
  const [trainDate, setTrainDate] = useState('');
  const [trainClass, setTrainClass] = useState('All Classes');

  const handleSearch = () => {
    if (activeTab === 'flights') {
      const params = new URLSearchParams();
      if (flightFrom) params.set('from', flightFrom);
      if (flightTo) params.set('to', flightTo);
      if (flightDate) params.set('date', flightDate);
      if (flightReturn) params.set('return', flightReturn);
      if (flightTravelers) params.set('travelers', flightTravelers);
      navigate(`/flights/results?${params.toString()}`);
    } else if (activeTab === 'hotels') {
      const params = new URLSearchParams();
      if (hotelCity) params.set('city', hotelCity);
      if (hotelCheckin) params.set('checkin', hotelCheckin);
      if (hotelCheckout) params.set('checkout', hotelCheckout);
      if (hotelGuests) params.set('guests', hotelGuests);
      navigate(`/hotels/results?${params.toString()}`);
    } else if (activeTab === 'buses') {
      const params = new URLSearchParams();
      if (busFrom) params.set('from', busFrom);
      if (busTo) params.set('to', busTo);
      if (busDate) params.set('date', busDate);
      if (busPassengers) params.set('passengers', busPassengers);
      navigate(`/buses/results?${params.toString()}`);
    } else if (activeTab === 'trains') {
      const params = new URLSearchParams();
      if (trainFrom) params.set('from', trainFrom);
      if (trainTo) params.set('to', trainTo);
      if (trainDate) params.set('date', trainDate);
      if (trainClass) params.set('class', trainClass);
      navigate(`/trains/results?${params.toString()}`);
    }
  };

  const InputField = ({ label, icon: Icon, placeholder, type = 'text', value, onChange, className = "" }) => (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-xs font-medium text-brand-muted uppercase tracking-wide">
        {label}
      </label>
      <div className="relative">
        <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-light" />
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-brand-border rounded-lg pl-9 pr-4 py-3 text-base font-body text-brand-black outline-none focus:border-brand-black transition-colors duration-150 placeholder:text-brand-light bg-white"
        />
      </div>
    </div>
  );

  return (
    <div className="w-full animate-fade-in">
      {/* TABS */}
      <div className="flex gap-0 border-b border-brand-border mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-colors duration-150 cursor-pointer border-b-2 ${
                isActive ? 'border-brand-black text-brand-black' : 'border-transparent text-brand-muted hover:text-brand-black'
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* FORMS */}
      <div className="transition-all duration-300">
        {activeTab === 'flights' && (
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 items-end">
            <InputField label="From" icon={MapPin} placeholder="Delhi (DEL)" value={flightFrom} onChange={setFlightFrom} className="md:col-span-1" />

            <div className="flex items-center justify-center h-[50px] mb-[1px]">
              <button
                onClick={() => {
                  // Swap from and to
                  const temp = flightFrom;
                  setFlightFrom(flightTo);
                  setFlightTo(temp);
                  setRotated(!rotated);
                }}
                className={`w-9 h-9 rounded-full border border-brand-border flex items-center justify-center cursor-pointer hover:bg-brand-soft transition-transform duration-300 ${rotated ? 'rotate-180' : 'rotate-0'}`}
              >
                <ArrowRightLeft size={16} className="text-brand-black" />
              </button>
            </div>

            <InputField label="To" icon={MapPin} placeholder="Goa (GOX)" value={flightTo} onChange={setFlightTo} className="md:col-span-1" />

            <InputField label="Depart" icon={Calendar} placeholder="24 Apr" value={flightDate} onChange={setFlightDate} />
            <InputField label="Return" icon={Calendar} placeholder="28 Apr" value={flightReturn} onChange={setFlightReturn} />
            <InputField label="Travelers" icon={Users} placeholder="1 Adult" value={flightTravelers} onChange={setFlightTravelers} />

            <button
              onClick={handleSearch}
              className="bg-brand-black text-white font-body text-sm font-medium px-7 h-[50px] rounded-lg border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 md:col-span-1"
            >
              <Search size={18} />
              Search
            </button>
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
            <InputField label="City" icon={Building2} placeholder="Goa, India" value={hotelCity} onChange={setHotelCity} />
            <InputField label="Check-in" icon={Calendar} placeholder="24 Apr" value={hotelCheckin} onChange={setHotelCheckin} />
            <InputField label="Check-out" icon={Calendar} placeholder="28 Apr" value={hotelCheckout} onChange={setHotelCheckout} />
            <InputField label="Guests" icon={Users} placeholder="2 Adults, 1 Room" value={hotelGuests} onChange={setHotelGuests} />
            <button
              onClick={handleSearch}
              className="bg-brand-black text-white font-body text-sm font-medium h-12 rounded-lg hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
            >
              <Search size={18} />
              Search
            </button>
          </div>
        )}

        {activeTab === 'buses' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
            <InputField label="From" icon={MapPin} placeholder="Bangalore" value={busFrom} onChange={setBusFrom} />
            <InputField label="To" icon={MapPin} placeholder="Mysore" value={busTo} onChange={setBusTo} />
            <InputField label="Date" icon={Calendar} placeholder="24 Apr" value={busDate} onChange={setBusDate} />
            <InputField label="Passengers" icon={Users} placeholder="1 Ticket" value={busPassengers} onChange={setBusPassengers} />
            <button
              onClick={handleSearch}
              className="bg-brand-black text-white font-body text-sm font-medium h-12 rounded-lg hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
            >
              <Search size={18} />
              Search
            </button>
          </div>
        )}

        {activeTab === 'trains' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
            <InputField label="From" icon={MapPin} placeholder="Delhi" value={trainFrom} onChange={setTrainFrom} />
            <InputField label="To" icon={MapPin} placeholder="Mumbai" value={trainTo} onChange={setTrainTo} />
            <InputField label="Date" icon={Calendar} placeholder="24 Apr" value={trainDate} onChange={setTrainDate} />
            <InputField label="Class" icon={Briefcase} placeholder="All Classes" value={trainClass} onChange={setTrainClass} />
            <button
              onClick={handleSearch}
              className="bg-brand-black text-white font-body text-sm font-medium h-12 rounded-lg hover:opacity-90 active:scale-95 flex items-center justify-center gap-2 cursor-pointer transition-all duration-150"
            >
              <Search size={18} />
              Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
