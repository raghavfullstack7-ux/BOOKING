import { useState } from 'react';
import { 
  CreditCard, Plus, Trash2, ShieldCheck, 
  Lock, Wallet, Info, ChevronRight, X
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function SavedPayments() {
  const [cards, setCards] = useState([
    { id: 1, last4: '4242', brand: 'visa', name: 'John Doe', expiry: '12/25' },
    { id: 2, last4: '5555', brand: 'mastercard', name: 'John Doe', expiry: '06/26' }
  ]);
  const [showAdd, setShowAdd] = useState(false);

  const handleDelete = (id) => {
    if (!window.confirm('Remove this card?')) return;
    setCards(cards.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Saved Payments</h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Faster and secure checkouts</p>
          </div>
          <Button 
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-gray-900 shadow-xl transition-all"
          >
            <Plus size={16} /> Add New Card
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map(card => (
            <div key={card.id} className="relative group overflow-hidden bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm hover:shadow-xl transition-all hover:border-black/5">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-gray-50 rounded-full blur-2xl group-hover:bg-blue-50 transition-all opacity-50" />
              
              <div className="flex items-start justify-between mb-10 relative z-10">
                <div className={`w-12 h-8 rounded-md flex items-center justify-center font-black text-[10px] uppercase tracking-tighter text-white shadow-sm ${
                  card.brand === 'visa' ? 'bg-blue-600' : 'bg-red-600'
                }`}>
                  {card.brand}
                </div>
                <button 
                  onClick={() => handleDelete(card.id)}
                  className="p-2 text-gray-200 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="relative z-10">
                <p className="text-xl font-bold text-gray-900 tracking-widest mb-1">•••• •••• •••• {card.last4}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-0.5">Card Holder</p>
                    <p className="text-sm font-extrabold text-gray-700 uppercase">{card.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mb-0.5">Expires</p>
                    <p className="text-sm font-extrabold text-gray-700">{card.expiry}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {cards.length === 0 && (
            <div className="md:col-span-2 bg-white border-2 border-dashed border-gray-100 rounded-[2.5rem] py-24 flex flex-col items-center justify-center text-center px-12">
               <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                 <Wallet size={40} className="text-gray-200" />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">No payment methods saved</h3>
               <p className="text-[10px] text-gray-400 font-bold mb-8 max-w-xs uppercase tracking-widest leading-loose">Save your credit or debit cards for a lightning-fast booking experience.</p>
            </div>
          )}
        </div>

        {/* Security Badge */}
        <div className="mt-12 bg-green-50/50 border border-green-100 rounded-[2rem] p-8 flex items-start gap-4">
          <Lock size={24} className="text-green-600 mt-1" />
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-green-900 mb-2">Military-Grade Encryption</h4>
            <p className="text-[10px] text-green-600/80 font-bold leading-relaxed uppercase tracking-tight">
              We never store your CVV. All card data is stored in bank-grade secure vaults compliant with PCI-DSS standards.
            </p>
          </div>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAdd(false)} />
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden">
             <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-black text-gray-900 tracking-tight">Add New Card</h2>
                <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                  <X size={20} />
                </button>
             </div>
             <div className="p-8 space-y-6">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                  Note: This is a demonstration UI. Real card addition would initiate a small verification charge.
                </p>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Card Number</label>
                    <div className="relative">
                      <input type="text" placeholder="#### #### #### ####" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all" />
                      <CreditCard size={18} className="absolute right-4 top-3.5 text-gray-300" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Expiry Date</label>
                      <input type="text" placeholder="MM / YY" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">CVV</label>
                      <input type="password" placeholder="•••" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all" />
                    </div>
                  </div>
                </div>
                <Button onClick={() => setShowAdd(false)} className="w-full bg-black text-white font-black uppercase tracking-widest py-4 rounded-xl shadow-xl hover:bg-gray-900 transition-all">Securely Save Card</Button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
