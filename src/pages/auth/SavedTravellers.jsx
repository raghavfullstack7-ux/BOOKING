import { useState, useEffect } from 'react';
import { 
  Plus, Users, Edit2, Trash2, ShieldCheck, 
  UserPlus, Mail, Phone, Calendar, Info, Loader2, X
} from 'lucide-react';
import api from '../../utils/api';
import Button from '../../components/common/Button';

export default function SavedTravellers() {
  const [travellers, setTravellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: ''
  });

  useEffect(() => {
    fetchTravellers();
  }, []);

  const fetchTravellers = async () => {
    try {
      const res = await api.get('/passengers');
      setTravellers(res.data.passengers || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post('/passengers', formData);
      setShowAddModal(false);
      setFormData({ firstName: '', lastName: '', email: '', mobile: '' });
      fetchTravellers();
    } catch (err) {
      alert('Error adding traveller');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await api.delete(`/passengers/${id}`);
      fetchTravellers();
    } catch (err) {
      alert('Error deleting traveller');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Saved Travellers</h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Faster checkout for your family & friends</p>
          </div>
          <Button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-gray-900 shadow-xl transition-all"
          >
            <UserPlus size={16} /> Add Traveller
          </Button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="text-[10px] font-bold uppercase tracking-widest">Retrieving travellers...</p>
          </div>
        ) : travellers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {travellers.map((t) => (
              <div key={t._id} className="bg-white border border-gray-100 rounded-3xl p-6 flex items-start justify-between group hover:shadow-xl hover:border-black/5 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-lg shadow-inner">
                    {t.firstName[0]}{t.lastName[0]}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900">{t.firstName} {t.lastName}</h3>
                    <div className="space-y-1 mt-2">
                       <p className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                         <Mail size={12} /> {t.email || '--'}
                       </p>
                       <p className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                         <Phone size={12} /> {t.mobile || '--'}
                       </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button 
                     onClick={() => handleDelete(t._id)}
                     className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                   >
                     <Trash2 size={16} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-gray-100 rounded-[2.5rem] py-24 flex flex-col items-center justify-center text-center px-12 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <Users size={40} className="text-gray-200" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No travellers saved yet</h3>
            <p className="text-[10px] text-gray-400 font-bold mb-8 max-w-xs uppercase tracking-widest leading-loose">Add your travel buddies once and skip typing their details during booking.</p>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-12 bg-blue-50/50 border border-blue-100 rounded-[2rem] p-8 flex items-start gap-4">
          <ShieldCheck size={24} className="text-blue-600 mt-1" />
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-blue-900 mb-2">Privacy & Security</h4>
            <p className="text-[10px] text-blue-600/80 font-bold leading-relaxed uppercase tracking-tight">
              We store passenger data securely and only use it for booking completion. Your data is encrypted and never shared with unauthorized third parties.
            </p>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden">
             <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-xl font-black text-gray-900 tracking-tight">New Traveller</h2>
                <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                  <X size={20} />
                </button>
             </div>
             <form onSubmit={handleAdd} className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">First Name</label>
                    <input 
                       required
                       type="text" 
                       className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all"
                       value={formData.firstName}
                       onChange={e => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Last Name</label>
                    <input 
                       required
                       type="text" 
                       className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all"
                       value={formData.lastName}
                       onChange={e => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Email Address</label>
                  <input 
                     type="email" 
                     className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all"
                     value={formData.email}
                     onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Mobile Number</label>
                  <input 
                     type="tel" 
                     className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:border-black transition-all"
                     value={formData.mobile}
                     onChange={e => setFormData({...formData, mobile: e.target.value})}
                  />
                </div>
                <Button className="w-full bg-black text-white font-black uppercase tracking-widest py-4 rounded-xl shadow-xl hover:bg-gray-900 transition-all">Save Traveller</Button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
