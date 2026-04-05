import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, Mail, Phone, MapPin, Calendar, 
  Camera, CheckCircle, ChevronRight, Loader2, Edit3, Save, X,
  CreditCard
} from 'lucide-react';
import api from '../../utils/api';
import Button from '../../components/common/Button';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    location: user?.location || '',
    bio: user?.bio || ''
  });

  useEffect(() => {
    if (!user) navigate('/');
  }, [user, navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (updateProfile) {
        await updateProfile(formData);
      } else {
        // Fallback if updateProfile not in context
        await api.patch('/user/profile', formData);
      }
      setIsEditing(false);
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24 text-gray-900">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left: Sidebar */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 text-center shadow-sm">
            <div className="relative inline-block mb-6">
              {user.avatar ? (
                <img 
                  src={user.avatar} 
                  alt={user.first_name} 
                  className="w-24 h-24 rounded-[2rem] object-cover border-4 border-gray-50 shadow-inner" 
                  referrerPolicy="no-referrer" 
                />
              ) : (
                <div className="w-24 h-24 rounded-[2rem] bg-black text-white flex items-center justify-center text-3xl font-black shadow-xl">
                  {user.first_name?.[0]?.toUpperCase()}
                </div>
              )}
              <button className="absolute -bottom-2 -right-2 p-2.5 bg-white rounded-xl border border-gray-100 shadow-xl hover:bg-gray-50 transition-all text-gray-400 hover:text-black">
                <Camera size={16} />
              </button>
            </div>
            
            <h1 className="text-xl font-black tracking-tight">{user.first_name} {user.last_name}</h1>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">Frequent Traveller</p>
            
            <div className="mt-8 pt-6 border-t border-gray-50 space-y-2">
              <button 
                onClick={() => navigate('/my-bookings')}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-gray-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-gray-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-700">My Journeys</span>
                </div>
                <ChevronRight size={14} className="text-gray-200 group-hover:text-black transition-colors" />
              </button>
              <button 
                onClick={() => navigate('/travellers')}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-gray-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <User size={16} className="text-gray-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Travellers</span>
                </div>
                <ChevronRight size={14} className="text-gray-200 group-hover:text-black transition-colors" />
              </button>
              <button 
                onClick={() => navigate('/payments')}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-gray-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <CreditCard size={16} className="text-gray-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-700">Payments</span>
                </div>
                <ChevronRight size={14} className="text-gray-200 group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>

          <div className="p-4">
             <button 
              onClick={async () => { await logout(); navigate('/'); }}
              className="w-full py-4 text-red-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] hover:bg-red-50 transition-all"
             >
                Sign Out
             </button>
          </div>
        </div>

        {/* Right: Profile Details */}
        <div className="md:col-span-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm p-10 overflow-hidden">
          <div className="flex items-center justify-between mb-10 pb-6 border-b border-gray-50">
            <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse" /> Personal Information
            </h2>
            {!isEditing ? (
              <button 
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 px-4 py-2 border border-blue-100 rounded-xl hover:bg-blue-50/50 transition-all"
              >
                <Edit3 size={12} /> Edit Details
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X size={18} />
                </button>
                <button 
                  onClick={handleUpdate}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-green-600 px-4 py-2 border border-green-100 rounded-xl hover:bg-green-50 transition-all"
                  disabled={loading}
                >
                  {loading ? <Loader2 size={12} className="animate-spin" /> : <><Save size={12} /> Save Changes</>}
                </button>
              </div>
            )}
          </div>

          <form className="space-y-8" onSubmit={handleUpdate}>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">First Name</label>
                {isEditing ? (
                   <input 
                    type="text" 
                    value={formData.first_name}
                    onChange={e => setFormData({...formData, first_name: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:border-black transition-all" 
                   />
                ) : (
                   <p className="px-5 py-3.5 text-sm font-extrabold text-gray-900 border border-transparent">{user.first_name}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Last Name</label>
                {isEditing ? (
                   <input 
                    type="text" 
                    value={formData.last_name}
                    onChange={e => setFormData({...formData, last_name: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:border-black transition-all" 
                   />
                ) : (
                   <p className="px-5 py-3.5 text-sm font-extrabold text-gray-900 border border-transparent">{user.last_name}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Email</label>
                <p className="px-5 py-3.5 text-sm font-extrabold text-gray-400 flex items-center gap-3">
                  <Mail size={14} className="text-gray-300" />
                  {user.email}
                  <CheckCircle size={14} className="text-green-500 ml-auto" />
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Mobile</label>
                {isEditing ? (
                   <input 
                    type="tel" 
                    value={formData.mobile}
                    onChange={e => setFormData({...formData, mobile: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:border-black transition-all" 
                   />
                ) : (
                   <p className="px-5 py-3.5 text-sm font-extrabold text-gray-900 flex items-center gap-3">
                      <Phone size={14} className="text-gray-300" />
                      {user.mobile || '--'}
                   </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Member Since</label>
                <div className="px-5 py-3.5 text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-3">
                   <Calendar size={14} className="text-gray-300" />
                   {new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Location</label>
                {isEditing ? (
                   <input 
                    type="text" 
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Mumbai, India"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:border-black transition-all" 
                   />
                ) : (
                   <p className="px-5 py-3.5 text-sm font-extrabold text-gray-900 flex items-center gap-3 uppercase tracking-tight">
                      <MapPin size={14} className="text-gray-300" />
                      {user.location || '--'}
                   </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Short Bio</label>
              {isEditing ? (
                 <textarea 
                  value={formData.bio}
                  onChange={e => setFormData({...formData, bio: e.target.value})}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 text-sm font-bold focus:outline-none focus:border-black transition-all resize-none" 
                 />
              ) : (
                 <p className="px-5 py-3.5 text-sm font-medium text-gray-500 leading-relaxed italic">{user.bio || 'Add a bio to showcase your travel spirit.'}</p>
              )}
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
