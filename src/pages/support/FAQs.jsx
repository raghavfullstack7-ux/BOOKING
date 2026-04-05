import { useState } from 'react';
import { 
  Plus, Minus, Search, HelpCircle, 
  MessageCircle, LifeBuoy, Zap, ChevronRight,
  ShieldAlert, CreditCard, RefreshCcw, User
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState('General');
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (category, index) => {
    setOpenItems(prev => ({
      ...prev,
      [`${category}-${index}`]: !prev[`${category}-${index}`]
    }));
  };

  const categories = [
    { name: 'General', icon: <Zap size={14} /> },
    { name: 'Booking', icon: <HelpCircle size={14} /> },
    { name: 'Payment', icon: <CreditCard size={14} /> },
    { name: 'Refunds', icon: <RefreshCcw size={14} /> },
    { name: 'Account', icon: <User size={14} /> }
  ];

  const faqData = {
    General: [
      { q: "How do I book a trip with Travelsaathi?", a: "Simply search for your destination, choose a flight or hotel, select your fare, and complete the payment using Razorpay." },
      { q: "Is it safe to use my card on this platform?", a: "Absolutely. We use bank-grade encryption and partner with Razorpay, a PCI-compliant payment gateway." }
    ],
    Booking: [
      { q: "Can I book for multiple people?", a: "Yes, you can add multiple adult and child travelers during the booking process." },
      { q: "How do I get my E-Ticket?", a: "Your E-Ticket is automatically sent to your email and is also available in your 'My Bookings' dashboard." }
    ],
    Payment: [
      { q: "What payment methods are supported?", a: "We support Credit/Debit Cards, UPI, Net Banking, and popular Wallets via Razorpay." }
    ],
    Refunds: [
      { q: "How long does a refund take?", a: "Refunds typically take 5-7 business days to reflect in your original payment method after approval." }
    ],
    Account: [
      { q: "How do I change my password?", a: "You can update your password and other details in the 'Profile Settings' section." }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24 text-gray-900">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-20 text-center">
          <div className="inline-block p-4 bg-blue-50 rounded-[2rem] text-blue-600 mb-6 shadow-sm">
             <LifeBuoy size={32} />
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none uppercase">Help <span className="text-blue-600">Center</span></h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] italic mb-10 decoration-blue-500/20 underline underline-offset-8">Answers to everything you need to know about Travelsaathi</p>
          
          <div className="max-w-xl mx-auto relative group">
             <input 
               type="text" 
               placeholder="SEARCH FOR TOPICS, E.G. 'REFUND'" 
               className="w-full bg-white border border-gray-100 rounded-2xl px-14 py-5 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-blue-500/50 focus:shadow-2xl transition-all shadow-sm italic"
             />
             <Search size={18} className="absolute left-6 top-5 text-gray-300 group-focus-within:text-blue-600 transition-colors" />
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map(cat => (
            <button 
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeCategory === cat.name ? 'bg-black text-white shadow-2xl skew-x-[-2deg]' : 'bg-white border border-gray-100 text-gray-400 hover:text-black'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqData[activeCategory].map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button 
                onClick={() => toggleItem(activeCategory, idx)}
                className="w-full flex items-center justify-between p-8 text-left focus:outline-none group"
              >
                <span className="text-sm font-extrabold text-gray-900 uppercase tracking-tight group-hover:text-blue-600 transition-colors">{item.q}</span>
                <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                  openItems[`${activeCategory}-${idx}`] ? 'bg-black text-white' : 'bg-gray-50 text-gray-400'
                }`}>
                  {openItems[`${activeCategory}-${idx}`] ? <Minus size={14} /> : <Plus size={14} />}
                </div>
              </button>
              
              {openItems[`${activeCategory}-${idx}`] && (
                <div className="px-8 pb-8 animate-in slide-in-from-top-4 duration-300">
                  <div className="h-px bg-gray-50 mb-6" />
                  <p className="text-sm font-medium text-gray-500 leading-relaxed italic border-l-4 border-blue-100 pl-6">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 pt-20 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-12">
           <div className="max-w-sm">
             <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Still need help?</h3>
             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic leading-loose">If you couldn't find your answer here, our team is just a message away.</p>
           </div>
           <div className="flex gap-4">
              <Button onClick={() => navigate('/contact')} className="bg-black text-white font-black uppercase tracking-widest text-[9px] px-10 py-4 rounded-xl shadow-xl hover:bg-gray-900 transition-all">Support Chat</Button>
              <Button variant="outline" className="border-gray-200 text-gray-900 font-black uppercase tracking-widest text-[9px] px-10 py-4 rounded-xl hover:bg-gray-50 transition-all">Email Support</Button>
           </div>
        </div>

        {/* Important Warning */}
        <div className="mt-24 p-10 bg-red-50 border border-red-100 rounded-[3rem] flex items-start gap-6 group">
           <div className="shrink-0 w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-red-500 shadow-sm animate-pulse">
              <ShieldAlert size={32} />
           </div>
           <div>
              <h4 className="text-xs font-black uppercase tracking-widest text-red-900 mb-2">Scam Alert</h4>
              <p className="text-[10px] text-red-600/80 font-bold uppercase tracking-tight leading-loose italic max-w-2xl">
                 Travelsaathi will never ask for your password, OTP, or CVV over the phone. Always verify the source and never click on suspicious links claiming to be for refunds. Stay vigilant!
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
