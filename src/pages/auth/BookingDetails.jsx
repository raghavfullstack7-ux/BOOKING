import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Plane, MapPin, Calendar, Users, 
  CreditCard, ShieldCheck, Download, Printer, 
  XCircle, RefreshCw, Loader2, Building2, Bus, Train,
  CheckCircle2, Info
} from 'lucide-react';
import api from '../../utils/api';
import Button from '../../components/common/Button';

const TYPE_ICONS = {
  flight: <Plane size={24} />,
  hotel: <Building2 size={24} />,
  bus: <Bus size={24} />,
  train: <Train size={24} />,
};

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/bookings/${id}`);
      if (res.data.success) {
        setBooking(res.data.booking);
      } else {
        setError('Booking not found.');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load booking details.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRequest = () => {
    alert('Cancellation request submitted. Our support team will contact you within 24 hours.');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50/50">
        <Loader2 className="animate-spin text-gray-400 mb-4" size={40} />
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Loading trip details...</p>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50/50 p-6 text-center">
        <XCircle className="text-red-100 mb-4" size={64} />
        <h2 className="text-xl font-bold text-gray-900 mb-2">{error || 'Something went wrong'}</h2>
        <Button variant="outline" onClick={() => navigate('/my-bookings')}>Go to My Bookings</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/my-bookings')}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft size={14} /> Back to Trips
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${
              booking.type === 'flight' ? 'bg-blue-50 text-blue-600' : 
              booking.type === 'hotel' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
            }`}>
              {TYPE_ICONS[booking.type] || <Plane size={28} />}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">{booking.from} to {booking.to}</h1>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm ${
                  booking.status === 'confirmed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {booking.status}
                </span>
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Booking Reference: <span className="text-blue-600">{booking.bookingRef}</span>
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="p-3 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors shadow-sm" title="Download Ticket">
              <Download size={18} className="text-gray-600" />
            </button>
            <button className="p-3 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors shadow-sm" title="Print E-Ticket">
              <Printer size={18} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            
            {/* Itinerary Details */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                {TYPE_ICONS[booking.type]}
              </div>
              
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 border-b border-gray-50 pb-4 flex items-center gap-2">
                <Clock size={14} /> Journey Details
              </h3>

              <div className="flex items-center justify-between relative mb-12">
                <div className="z-10">
                  <p className="text-3xl font-black text-gray-900 leading-none mb-2">{booking.details?.departure || '--:--'}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{booking.fromCode || booking.from}</p>
                </div>
                
                <div className="flex-1 px-8 flex flex-col items-center">
                  <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mb-2 italic">{booking.details?.duration || '1h 20m'}</p>
                  <div className="w-full flex items-center justify-center relative">
                    <div className="h-[2px] bg-gray-100 w-full rounded-full" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-gray-200 rounded-full border-2 border-white shadow-sm" />
                    </div>
                  </div>
                </div>

                <div className="text-right z-10">
                  <p className="text-3xl font-black text-gray-900 leading-none mb-2">{booking.details?.arrival || '--:--'}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{booking.toCode || booking.to}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 bg-gray-50/50 rounded-2xl p-6">
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Travel Date</p>
                  <p className="text-sm font-extrabold text-gray-900">{new Date(booking.travelDate).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">{booking.type === 'flight' ? 'Airline' : 'Provider'}</p>
                  <p className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
                     <span className="w-5 h-5 bg-white border border-gray-100 rounded-md flex items-center justify-center text-[8px]">{booking.providerName?.[0]}</span>
                     {booking.providerName}
                  </p>
                </div>
              </div>
            </div>

            {/* Passenger List */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 border-b border-gray-50 pb-4 flex items-center gap-2">
                <Users size={14} /> Passenger Information
              </h3>
              
              <div className="space-y-4">
                {booking.passengers?.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-xs font-black text-gray-400 shadow-sm uppercase">
                        {p.firstName?.[0] || 'T'}{p.lastName?.[0] || ''}
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-gray-900">{p.firstName} {p.lastName}</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{p.email || 'No email provided'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">Primary</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="space-y-6">
            {/* Payment Summary */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-8">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 border-b border-gray-50 pb-4 flex items-center gap-2">
                <CreditCard size={14} /> Payment Info
              </h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-tight">
                  <span className="text-gray-400">Total Paid</span>
                  <span className="text-gray-900">₹{booking.totalPrice?.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-bold uppercase tracking-tight">
                  <span className="text-gray-400">Payment ID</span>
                  <span className="text-blue-600 font-extrabold truncate ml-4" title={booking.paymentDetails?.paymentId}>{booking.paymentDetails?.paymentId?.substring(0, 10)}...</span>
                </div>
              </div>

              <div className="p-4 bg-green-50/50 border border-green-100 rounded-2xl flex items-start gap-3">
                <ShieldCheck size={16} className="text-green-600 shrink-0 mt-0.5" />
                <p className="text-[10px] font-bold text-green-700 leading-relaxed uppercase tracking-tight">
                  This transaction is secured with SSL encryption and verified by Razorpay.
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm p-4 space-y-2">
              <button 
                onClick={() => alert('Support form opening soon...')}
                className="w-full flex items-center justify-between p-4 hover:bg-blue-50 rounded-2xl transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <RefreshCw size={14} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-700">Reschedule Trip</span>
                </div>
                <ChevronRight size={14} className="text-gray-300" />
              </button>

              <button 
                onClick={handleCancelRequest}
                className="w-full flex items-center justify-between p-4 hover:bg-red-50 rounded-2xl transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <XCircle size={14} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-700">Cancel Booking</span>
                </div>
                <ChevronRight size={14} className="text-gray-300" />
              </button>
            </div>

            {/* Assistance Card */}
            <div className="bg-black rounded-[2rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
              <Info size={24} className="text-blue-400 mb-6" />
              <h4 className="text-sm font-black uppercase tracking-widest mb-2">Need Assistance?</h4>
              <p className="text-[10px] text-gray-400 leading-relaxed mb-6 uppercase font-bold tracking-tight">Our 24/7 support experts are ready to help with your journey.</p>
              <Button size="sm" className="w-full bg-white text-black font-black uppercase tracking-widest text-[9px] py-3 rounded-xl">Contact Support</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
