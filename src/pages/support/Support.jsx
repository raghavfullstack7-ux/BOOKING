import React, { useEffect } from 'react';
import { Search, Mail, Phone, MessageCircle, ChevronDown } from 'lucide-react';

const Support = () => {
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
          <h1 className="font-display text-4xl font-bold text-brand-black mb-6">How can we help?</h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-light" size={20} />
            <input 
              type="text" 
              placeholder="Search for help..." 
              className="w-full h-14 pl-12 pr-4 rounded-xl border border-brand-border outline-none focus:border-brand-black shadow-sm transition-colors text-base"
            />
          </div>
        </div>
      </div>

      {/* ── CONTACT CARDS ── */}
      <div className="max-w-content mx-auto px-6 mt-16 mb-24 fade-up">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Mail, title: "Email Support", desc: "Get a response within 24 hours.", btn: "support@travelease.com" },
            { icon: Phone, title: "Call Us", desc: "Available Mon-Fri, 9AM-6PM.", btn: "+1 (800) 123-4567" },
            { icon: MessageCircle, title: "Live Chat", desc: "Chat with an agent in real-time.", btn: "Start Chat" }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="bg-white border border-brand-border rounded-xl p-8 text-center shadow-card hover:shadow-hover transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-brand-soft flex items-center justify-center mx-auto mb-6">
                  <Icon className="text-brand-black" size={24} />
                </div>
                <h3 className="font-bold text-brand-black text-xl mb-2">{item.title}</h3>
                <p className="text-sm text-brand-muted mb-6">{item.desc}</p>
                <button className="bg-black text-white font-medium text-sm px-6 py-2.5 rounded-pill w-full hover:opacity-90">
                  {item.btn}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── FAQS ── */}
      <div className="max-w-3xl mx-auto px-6 fade-up">
        <h2 className="font-display text-3xl font-bold text-brand-black text-center mb-10">Frequently Asked Questions</h2>
        
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          {['General', 'Bookings', 'Cancellations', 'Payments'].map((tab, i) => (
            <button key={tab} className={`px-5 py-2 text-sm font-medium rounded-pill whitespace-nowrap transition-colors ${i === 0 ? 'bg-brand-black text-white' : 'bg-brand-soft text-brand-muted hover:text-brand-black'}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="border border-brand-border rounded-xl overflow-hidden divide-y divide-brand-border">
          {[
            { q: "How do I cancel my booking?", a: "You can cancel your booking from the 'My Trips' section in your account. Cancellation policies vary by ticket." },
            { q: "Can I change my flight date?", a: "Yes, date changes are permitted on most tickets subject to a change fee and fare difference." },
            { q: "Where is my refund?", a: "Refunds typically take 5-7 business days to reflect in your original payment method." },
            { q: "How much baggage is allowed?", a: "Standard economy allows 15kg check-in and 7kg cabin baggage, but this varies by airline." }
          ].map((faq, i) => (
            <div key={i} className="p-5 flex justify-between items-start cursor-pointer hover:bg-brand-soft transition-colors">
              <div>
                <h4 className="font-bold text-brand-black mb-2">{faq.q}</h4>
                {i === 0 && <p className="text-sm text-brand-muted mt-2">{faq.a}</p>}
              </div>
              <ChevronDown size={20} className={`text-brand-muted ${i === 0 ? 'rotate-180' : ''}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;
