import React, { useEffect } from 'react';
import { Tag, ArrowRight } from 'lucide-react';

const Offers = () => {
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
    <div className="bg-brand-soft min-h-screen">
      <div className="bg-brand-black text-white py-20 fade-up">
        <div className="max-w-content mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold mb-4">Special Offers</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Exclusive discounts and seasonal promotions for TravelEase members.
          </p>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { img: "https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=800", badge: "FLIGHTS", title: "Up to 20% off Domestic Flights", desc: "Use code DOM20 on checkout to avail this offer.", code: "DOM20" },
            { img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800", badge: "HOTELS", title: "Flat 15% off on Luxury Stays", desc: "Valid on all 5-star properties in India and Maldives.", code: "LUX15" },
            { img: "https://images.unsplash.com/photo-1512343879784-a95e0c52187b?w=800", badge: "PACKAGES", title: "Buy 1 Get 1 on Goa Packages", desc: "Book a 3N/4D Goa package and your companion travels free.", code: "BOGO" },
            { img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800", badge: "BUSES", title: "Cashback on Bus Tickets", desc: "Get flat ₹200 wallet cashback on all bus bookings over ₹1000.", code: "BUS200" }
          ].map((offer, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border hover:shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col sm:flex-row group fade-up">
              <div className="w-full sm:w-2/5 h-48 sm:h-auto shrink-0 relative">
                <img src={offer.img} alt={offer.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-brand-black text-white text-2xs font-bold px-2 py-1 uppercase tracking-wide rounded-sm">{offer.badge}</div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-brand-black mb-2">{offer.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed mb-4">{offer.desc}</p>
                </div>
                <div className="flex items-center justify-between border-t border-brand-border pt-4 mt-auto">
                  <div className="flex items-center gap-2 border border-brand-border border-dashed bg-brand-soft px-3 py-1.5 rounded text-sm font-bold text-brand-black">
                    <Tag size={14} className="text-brand-muted" /> {offer.code}
                  </div>
                  <button className="text-brand-black hover:text-brand-muted transition-colors font-medium.text-sm">
                    Grab Deal <ArrowRight size={14} className="inline ml-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offers;
