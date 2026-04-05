import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Users, ShieldCheck, Mail, Phone, Train, Calendar, FileText } from 'lucide-react'
import Button from '../../components/common/Button'

export default function TrainCheckout() {
  const [passengers, setPassengers] = useState([{ id: 1, name: '', age: '', gender: '', berth: '' }])
  const [insurance, setInsurance] = useState(true)

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { id: Date.now(), name: '', age: '', gender: '', berth: '' }])
    }
  }

  const removePassenger = (id) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter(p => p.id !== id))
    }
  }

  const baseFare = 2850
  const passengerCount = passengers.length
  const totalFare = (baseFare * passengerCount) + (insurance ? (35 * passengerCount) : 0)

  return (
    <div className="min-h-screen bg-gray-50 py-10 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">Review your Train Booking</h1>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* ────── LEFT COLUMN (Form) ────── */}
          <div className="flex-1 space-y-6 lg:min-w-[65%]">

            {/* Train Summary Block */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="w-full sm:w-auto">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit mb-2">
                  <Train size={12} /> Rajdhani Express · 12951
                </div>
                <div className="flex items-center gap-4 text-sm font-bold text-gray-900 mb-2">
                  <span>16:25 <span className="font-medium text-xs text-gray-500">NDLS</span></span>
                  <span className="w-16 border-t-2 border-dashed border-gray-300" />
                  <span>08:35 <span className="font-medium text-xs text-gray-500">BCT</span></span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-600">
                  <span className="flex items-center gap-1"><Calendar size={14} className="text-gray-400" /> 27 Mar 2026</span>
                  <span className="flex items-center gap-1"><Users size={14} className="text-gray-400" /> {passengerCount} Passenger(s)</span>
                  <span className="flex items-center gap-1"><FileText size={14} className="text-gray-400" /> Class: 2A</span>
                </div>
              </div>
              
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 w-full sm:w-auto text-center shrink-0">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-1">Availability</p>
                <p className="text-xl font-extrabold text-green-600">AVL 04</p>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-orange-50/50 border-b border-orange-100 p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">IRCTC Connect</h3>
                  <p className="text-xs text-gray-500">Your IRCTC user ID is required to book trains.</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-500">User ID</p>
                  <p className="text-sm font-extrabold text-black uppercase">IRCTC_RAGHAV</p>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900">Passenger Details</h2>
                  <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{passengerCount}/6</span>
                </div>
                
                {passengers.map((p, idx) => (
                  <div key={p.id} className="border border-gray-200 rounded-xl p-5 relative mt-4">
                    <div className="absolute -top-3 left-4 bg-white px-2 font-bold text-xs text-gray-500 flex items-center gap-2">
                       Passenger {idx + 1} 
                       {idx > 0 && <button onClick={() => removePassenger(p.id)} className="text-red-500 hover:underline">Remove</button>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Full Name</label>
                        <input type="text" placeholder="As per Govt ID" className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Age</label>
                        <input type="number" placeholder="Years" className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Gender</label>
                        <select className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white">
                          <option>Male</option>
                          <option>Female</option>
                          <option>Transgender</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Berth Preference</label>
                        <select className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-black transition-colors bg-white">
                          <option>No Preference</option>
                          <option>Lower</option>
                          <option>Middle</option>
                          <option>Upper</option>
                          <option>Side Lower</option>
                          <option>Side Upper</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}

                {passengers.length < 6 && (
                  <button onClick={addPassenger} className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                    <Plus size={16} /> Add Another Passenger
                  </button>
                )}
                
                <hr className="border-gray-100" />

                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-4">Contact Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                      <div className="p-3 bg-white border-r border-gray-200">
                        <Phone size={16} className="text-gray-400" />
                      </div>
                      <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-3 text-sm focus:outline-none bg-transparent" />
                    </div>
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
                      <div className="p-3 bg-white border-r border-gray-200">
                        <Mail size={16} className="text-gray-400" />
                      </div>
                      <input type="email" placeholder="Email Address" className="w-full px-4 py-3 text-sm focus:outline-none bg-transparent" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Your ticket and SMS will be sent to these details.</p>
                </div>

                <hr className="border-gray-100" />

                {/* Insurance */}
                <div>
                  <h3 className="font-bold text-gray-900 text-sm mb-4 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-green-600" /> Travel Insurance
                  </h3>
                  <div className="bg-white border text-sm border-green-200 rounded-xl p-4">
                    <p className="font-bold text-gray-900 mb-1">Secure your trip with comprehensive coverage</p>
                    <p className="text-xs text-gray-600 mb-4">Coverage up to ₹1,000,000 incase of accidents or cancellations.</p>
                    <div className="space-y-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="radio" name="ins" className="w-4 h-4 accent-black" checked={insurance} onChange={() => setInsurance(true)} />
                        <span className="font-semibold text-gray-800">Yes, secure my trip at ₹35 / person</span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="radio" name="ins" className="w-4 h-4 accent-black" checked={!insurance} onChange={() => setInsurance(false)} />
                        <span className="font-semibold text-gray-800">No, I will take the risk</span>
                      </label>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>


          {/* ────── RIGHT COLUMN (Fare Summary) ────── */}
          <div className="w-full lg:w-[320px] shrink-0 space-y-5">
            
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3 mb-4">Fare Breakdown</h2>
              
              <div className="space-y-3 text-sm mb-4 border-b border-gray-100 pb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Ticket Fare ({passengerCount} x ₹{baseFare})</span>
                  <span className="font-semibold text-gray-900">₹{(baseFare * passengerCount).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">IRCTC Convenience Fee</span>
                  <span className="font-semibold text-gray-900">₹30</span>
                </div>
                {insurance && (
                  <div className="flex justify-between text-green-700">
                    <span className="font-medium">Travel Insurance</span>
                    <span className="font-bold">₹{35 * passengerCount}</span>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-end mb-6">
                <span className="font-bold text-gray-900 text-base">Total Amount</span>
                <span className="font-extrabold text-2xl text-gray-900 tracking-tight">₹{(totalFare + 30).toLocaleString('en-IN')}</span>
              </div>

              <Link to="/flights/payment">
                <Button size="lg" rounded="rounded-xl" className="w-full py-4 text-base shadow-md">
                  Proceed to Pay
                </Button>
              </Link>
              <p className="text-center text-xs text-gray-400 mt-4 leading-tight">By clicking Proceed to Pay, you agree to our Terms and IRCTC policies.</p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
