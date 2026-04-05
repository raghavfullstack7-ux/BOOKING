import React, { useEffect } from 'react';
import { MapPin, Star, Wifi, Coffee, Wind, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const HotelDetails = () => {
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

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* ── IMAGE GALLERY ── */}
      <div className="max-w-content mx-auto px-6 pt-6 pb-8 fade-up">
        <h1 className="font-display text-4xl font-bold text-brand-black mb-2">Taj Ocean Resort</h1>
        <div className="flex items-center gap-4 text-sm text-brand-muted mb-6">
          <span className="flex items-center gap-1"><MapPin size={16} /> Candolim, Goa</span>
          <span className="flex items-center gap-1"><Star size={16} className="text-brand-gold fill-brand-gold" /> 4.9 (342 Reviews)</span>
        </div>

        <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[500px] rounded-2xl overflow-hidden">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920" alt="Main" className="col-span-2 row-span-2 w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=800" alt="Room" className="col-span-1 row-span-1 w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800" alt="Pool" className="col-span-1 row-span-1 w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800" alt="Lobby" className="col-span-1 row-span-1 w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
          <img src="https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=800" alt="Restaurant" className="col-span-1 row-span-1 w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity" />
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 grid lg:grid-cols-3 gap-12">
        {/* ── LEFT DETAILS ── */}
        <div className="lg:col-span-2 fade-up">
          <section className="mb-10">
            <h2 className="font-display text-2xl font-bold text-brand-black mb-4">About this property</h2>
            <p className="text-brand-muted leading-relaxed">
              Experience the ultimate luxury at Taj Ocean Resort. Nestled perfectly along the pristine beaches of Candolim, this 5-star property offers breathtaking views of the Arabian Sea. With world-class amenities, multiple dining options, and an award-winning spa, your stay promises to be unforgettable.
            </p>
          </section>

          <section className="mb-10 py-10 border-y border-brand-border">
            <h2 className="font-display text-2xl font-bold text-brand-black mb-6">Popular Amenities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Free WiFi', icon: Wifi },
                { label: 'Air Conditioning', icon: Wind },
                { label: 'Breakfast Included', icon: Coffee },
                { label: 'Enhanced Cleaning', icon: Shield },
              ].map((am, i) => {
                const Icon = am.icon;
                return (
                  <div key={i} className="flex flex-col items-center justify-center p-4 border border-brand-border rounded-xl">
                    <Icon size={24} className="text-brand-black mb-2" />
                    <span className="text-xs font-medium text-brand-black text-center">{am.label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-brand-black mb-6">Available Rooms</h2>
            
            <div className="flex flex-col gap-6">
              {[
                { name: 'Deluxe Sea View Room', price: '₹12,400', bed: '1 King Bed', size: '450 sq.ft' },
                { name: 'Premium Suite with Balcony', price: '₹18,500', bed: '1 King Bed + Sofa Bed', size: '650 sq.ft' },
              ].map((room, i) => (
                <div key={i} className="border border-brand-border rounded-2xl p-6 flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400" alt="Room" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg text-brand-black mb-1">{room.name}</h3>
                      <p className="text-sm text-brand-muted">{room.bed} • {room.size}</p>
                      <div className="flex items-center gap-2 mt-3 text-sm text-green-700">
                        <CheckCircle size={14} /> Free Cancellation before 23 Apr
                      </div>
                    </div>
                    <div className="flex items-end justify-between mt-4">
                      <div>
                        <span className="font-display text-xl font-bold text-brand-black block">{room.price}</span>
                        <span className="text-xs text-brand-muted">per night</span>
                      </div>
                      <Link to="/hotels/checkout" className="bg-white border border-brand-black text-brand-black px-6 py-2 rounded-pill text-sm font-medium hover:bg-brand-black hover:text-white transition-colors cursor-pointer">
                        Select
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </section>
        </div>

        {/* ── RIGHT (Sticky Booking Widget) ── */}
        <div className="lg:col-span-1 fade-up" style={{ animationDelay: '100ms' }}>
          <div className="sticky top-28 bg-white border border-brand-border rounded-2xl p-6 shadow-card hover:shadow-hover transition-shadow duration-300">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="font-display text-3xl font-bold text-brand-black">₹12,400</span>
              <span className="text-sm text-brand-muted">/ night</span>
            </div>

            <div className="border border-brand-border rounded-xl mb-6 divide-y divide-brand-border">
              <div className="flex">
                <div className="flex-1 p-3 border-r border-brand-border">
                  <span className="block text-2xs font-bold uppercase text-brand-muted mb-1">Check-in</span>
                  <span className="text-sm font-medium">24 Apr 2024</span>
                </div>
                <div className="flex-1 p-3">
                  <span className="block text-2xs font-bold uppercase text-brand-muted mb-1">Check-out</span>
                  <span className="text-sm font-medium">28 Apr 2024</span>
                </div>
              </div>
              <div className="p-3">
                <span className="block text-2xs font-bold uppercase text-brand-muted mb-1">Guests</span>
                <span className="text-sm font-medium text-brand-black">2 Adults, 1 Room</span>
              </div>
            </div>

            <div className="space-y-3 mb-6 border-b border-brand-border pb-6">
              <div className="flex justify-between text-sm">
                <span className="text-brand-muted">₹12,400 x 4 nights</span>
                <span className="font-medium text-brand-black">₹49,600</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-muted">Taxes & Fees</span>
                <span className="font-medium text-brand-black">₹8,928</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-brand-black mb-6">
              <span>Total</span>
              <span>₹58,528</span>
            </div>

            <Link to="/hotels/checkout" className="block text-center bg-brand-black text-white px-6 py-4 rounded-pill font-medium hover:opacity-90 transition-opacity w-full">
              Reserve
            </Link>
            <p className="text-center text-xs text-brand-muted mt-4">You won't be charged yet</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;
