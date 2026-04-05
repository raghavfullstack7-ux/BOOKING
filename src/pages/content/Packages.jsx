import React, { useEffect } from 'react';
import { Camera, Map, Sun, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

const Packages = () => {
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
    <div className="bg-white min-h-screen pb-32">
      {/* ── HERO ── */}
      <div className="bg-brand-soft py-20 text-center border-b border-brand-border fade-up">
        <div className="max-w-2xl mx-auto px-6">
          <h1 className="font-display text-5xl font-bold text-brand-black mb-4">Curated Holiday Packages</h1>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Hassle-free, all-inclusive trips designed by travel experts.
          </p>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 mt-16">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { tag: "Bestseller", title: "Maldives Honeymoon Special", dur: "4N / 5D", inc: "Flights, Hotel, Transfers", price: "₹85,000", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800" },
            { tag: "Family", title: "Classic Europe Tour", dur: "9N / 10D", inc: "Flights, Hotel, Rail, Visa", price: "₹1,45,000", img: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800" },
            { tag: "Adventure", title: "Himachal Expedition", dur: "6N / 7D", inc: "Hotel, Cabs, Sightseeing", price: "₹24,000", img: "https://images.unsplash.com/photo-1512343879784-a95e0c52187b?w=800" },
            { tag: "Cultural", title: "Golden Triangle India", dur: "5N / 6D", inc: "Hotel, Cabs, Guide", price: "₹18,500", img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800" },
            { tag: "Beach", title: "Bali Getaway", dur: "5N / 6D", inc: "Flights, Hotel, Breakfast", price: "₹45,000", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800" },
            { tag: "Weekend", title: "Goa Weekend Chill", dur: "2N / 3D", inc: "Hotel, Breakfast", price: "₹8,999", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" }
          ].map((pkg, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border hover:shadow-hover hover:-translate-y-1 transition-all duration-300 group fade-up">
              <div className="relative h-60 overflow-hidden">
                <img src={pkg.img} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-brand-black text-white px-3 py-1 text-2xs font-bold uppercase tracking-wide rounded-sm shadow-sm">
                  {pkg.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h2 className="font-display text-xl font-bold text-brand-black leading-tight max-w-[70%]">
                    {pkg.title}
                  </h2>
                  <span className="bg-brand-soft text-brand-black text-xs font-bold px-2 py-1 rounded">
                    {pkg.dur}
                  </span>
                </div>
                <div className="flex items-start gap-2 text-xs text-brand-muted mb-6 bg-brand-soft p-3 rounded-xl border border-brand-border">
                  <Info size={14} className="mt-0.5 shrink-0" />
                  <span>Includes: {pkg.inc}</span>
                </div>
                <div className="flex items-end justify-between mt-auto">
                  <div>
                    <span className="font-body text-xl font-bold text-brand-black block">{pkg.price}</span>
                    <span className="text-xs text-brand-muted">per person</span>
                  </div>
                  <Link to="/" className="bg-white border border-brand-black text-brand-black px-6 py-2 rounded-pill text-sm font-medium hover:bg-brand-black hover:text-white transition-colors cursor-pointer text-center">
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
