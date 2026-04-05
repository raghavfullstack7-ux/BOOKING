import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  User, Plane, Calendar, CreditCard, ChevronRight, 
  Loader2, AlertCircle, Building2, Bus, Train, 
  MapPin, Clock
} from 'lucide-react';
import api from '../../utils/api';

const TYPE_ICONS = {
  flight: <Plane size={24} />,
  hotel: <Building2 size={24} />,
  bus: <Bus size={24} />,
  train: <Train size={24} />,
};

const TYPE_COLORS = {
  flight: 'bg-blue-50 text-blue-600',
  hotel: 'bg-orange-50 text-orange-600',
  bus: 'bg-green-50 text-green-600',
  train: 'bg-purple-50 text-purple-600',
};

export default function MyBookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/');
    } else {
      fetchBookings();
    }
  }, [user, navigate]);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/bookings/my');
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (err) {
      console.error('Fetch bookings error:', err);
      setError('Failed to load bookings from server.');
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter(b => (b.status || 'upcoming').toLowerCase() === activeTab);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Your Trips</h1>
            <p className="text-sm text-gray-400 font-medium mt-1 uppercase tracking-widest">Unified booking history</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {['upcoming', 'completed', 'cancelled'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeTab === tab ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400">
            <Loader2 className="animate-spin mb-4" size={40} />
            <p className="text-[10px] font-bold uppercase tracking-widest">Syncing your journeys...</p>
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredBookings.map(booking => (
              <div 
                key={booking._id} 
                className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-xl hover:border-black/5 transition-all group cursor-pointer"
                onClick={() => navigate(`/bookings/${booking._id}`)}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-inner ${TYPE_COLORS[booking.type] || 'bg-gray-100 text-gray-400'}`}>
                    {TYPE_ICONS[booking.type] || <Plane size={24} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-gray-900 leading-tight">
                      {booking.from} → {booking.to}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight flex items-center gap-1.5">
                        <Calendar size={14} className="text-gray-400" /> {new Date(booking.travelDate).toLocaleDateString()}
                      </p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight flex items-center gap-1.5">
                        <MapPin size={14} className="text-gray-400" /> {booking.providerName}
                      </p>
                      <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">
                        {booking.bookingRef}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-8 pt-5 md:pt-0">
                  <div className="text-right">
                    <p className="text-xl font-black text-gray-900 leading-none tracking-tighter">₹{booking.totalPrice?.toLocaleString('en-IN')}</p>
                    <div className={`text-[9px] font-black uppercase tracking-widest mt-2 px-3 py-1 rounded-full shadow-sm inline-block ${
                      activeTab === 'upcoming' ? 'bg-blue-50 text-blue-600' : 
                      activeTab === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                      {booking.status}
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-all shadow-sm">
                    <ChevronRight size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border-2 border-dashed border-gray-100 rounded-[2.5rem] py-24 flex flex-col items-center justify-center text-center px-12 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <Clock size={40} className="text-gray-200" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No {activeTab} trips found</h3>
            <p className="text-[10px] text-gray-400 font-bold mb-8 max-w-xs uppercase tracking-widest leading-loose">The map of your memories is currently quiet. Let's add a new pin.</p>
            <Link to="/">
              <button className="bg-black text-white text-[10px] font-bold uppercase tracking-widest px-10 py-4 rounded-2xl hover:bg-gray-900 transition-all shadow-2xl active:scale-95">
                Explore Destinations
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
