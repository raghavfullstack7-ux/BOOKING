import { useState, useEffect, useCallback } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Train as TrainIcon, Clock, SlidersHorizontal, ChevronDown, CheckCircle2, MapPin, Calendar, Search, Loader2, ChevronLeft } from 'lucide-react'
import api from '../../utils/api'

export default function TrainResults() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [trains, setTrains] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [page, setPage] = useState(1)

  // URL params
  const from = searchParams.get('from') || 'Delhi'
  const to = searchParams.get('to') || 'Mumbai'
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0]

  // Search States
  const [fromCity, setFromCity] = useState(from)
  const [toCity, setToCity] = useState(to)
  const [departDate, setDepartDate] = useState(date)
  const [trainClass, setTrainClass] = useState(searchParams.get('class') || 'All Classes')

  const fetchTrains = useCallback(async (params) => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/train/search', {
        params: {
          from: params.from,
          to: params.to,
          date: params.date
        }
      })

      if (res.data.success) {
        const mappedTrains = (res.data.data || []).map(t => ({
          id: t._id || t.id || Math.random(),
          name: t.trainName || t.name || 'Express Train',
          number: t.trainNumber || t.number || '12000',
          departure: t.departureTime ? new Date(t.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) : (t.departure || '--:--'),
          arrival: t.arrivalTime ? new Date(t.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }) : (t.arrival || '--:--'),
          duration: t.duration || '10h 00m',
          classes: (t.classes || []).map(c => ({
            type: c.className || c.type || 'SL',
            status: c.availability > 0 ? `AVL ${c.availability}` : (c.status || 'WL 10'),
            price: c.price || 500,
            color: c.availability > 0 ? 'text-green-600' : 'text-amber-600',
            bg: c.availability > 0 ? 'bg-green-50' : 'bg-amber-50'
          }))
        }))
        setTrains(mappedTrains)
      } else {
        setError(res.data.message || 'No trains found')
      }
    } catch (err) {
      console.error('Fetch trains error:', err)
      setError('Failed to load trains. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Sync with URL params and re-fetch
  useEffect(() => {
    const params = {
      from: searchParams.get('from') || 'Delhi',
      to: searchParams.get('to') || 'Mumbai',
      date: searchParams.get('date') || new Date().toISOString().split('T')[0]
    }

    setFromCity(params.from)
    setToCity(params.to)
    setDepartDate(params.date)

    fetchTrains(params)
  }, [searchParams, fetchTrains])

  const handleSearch = () => {
    const qs = new URLSearchParams({
      from: fromCity,
      to: toCity,
      date: departDate,
      class: trainClass
    }).toString()
    navigate(`/trains/results?${qs}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-12">

      {/* ─── Top Bar with Premium Search Card ─── */}
      <div className="bg-white border-b border-gray-100 sticky top-14 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 pt-6 pb-4">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">

            {/* Tab row */}
            <div className="flex items-center gap-1 mb-4">
              {['Flights', 'Hotels', 'Buses', 'Trains'].map((t) => (
                <button
                  key={t}
                  onClick={() => navigate(`/${t.toLowerCase()}`)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    t === 'Trains'
                      ? 'bg-black text-white'
                      : 'text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Fields row */}
            <div className="flex flex-col md:flex-row items-stretch md:items-end gap-3">

              {/* From */}
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-400">From</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 h-10 focus-within:border-black transition-colors bg-white">
                  <MapPin size={14} className="text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Source station"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="flex-1 text-sm outline-none placeholder-gray-300 bg-transparent"
                  />
                </div>
              </div>

              {/* To */}
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-400">To</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 h-10 focus-within:border-black transition-colors bg-white">
                  <MapPin size={14} className="text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Destination station"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="flex-1 text-sm outline-none placeholder-gray-300 bg-transparent"
                  />
                </div>
              </div>

              {/* Date */}
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-400">Travel Date</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 h-10 focus-within:border-black transition-colors bg-white">
                  <Calendar size={14} className="text-gray-400 shrink-0" />
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    className="flex-1 text-sm outline-none bg-transparent text-gray-700"
                  />
                </div>
              </div>

              {/* Class */}
              <div className="w-48 flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-400">Quota / Class</label>
                <select
                  value={trainClass}
                  onChange={(e) => setTrainClass(e.target.value)}
                  className="border border-gray-200 rounded-xl px-3 h-10 text-sm text-gray-700 outline-none focus:border-black transition-colors bg-white cursor-pointer"
                >
                  {['All Classes', 'Anubhuti Class (EA)', 'AC First Class (1A)', 'Vistadome AC (EV)', 'Exec. Chair Car (EC)', 'AC 2 Tier (2A)', 'First Class (FC)', 'AC 3 Tier (3A)', 'AC 3 Economy (3E)', 'VC (VC)', 'AC Chair car (CC)'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 px-6 h-10 bg-black text-white text-sm font-medium rounded-xl hover:bg-gray-900 transition-colors shrink-0 md:self-end"
              >
                <Search size={14} />
                Search
              </button>

            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">{from} to {to} Trains</h1>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-tight mt-0.5">
              {loading ? 'Searching...' : `${trains.length} trains found`} · {date}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex items-center gap-1.5 text-xs font-bold border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 uppercase tracking-tight"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase">Sort:</span>
              <button className="text-xs font-bold text-gray-900 border border-gray-200 rounded-lg px-3 py-1.5 flex items-center gap-1 bg-white hover:bg-gray-50 uppercase tracking-tight">
                Departure <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6 items-start">

          {/* ─── Sidebar ─── */}
          <aside className={`w-56 shrink-0 transition-transform lg:block ${sidebarOpen ? 'fixed inset-y-0 left-0 z-50 bg-white p-4 shadow-2xl overflow-y-auto w-72' : 'hidden sticky top-36'}`}>
            {sidebarOpen && (
              <div className="flex justify-between items-center mb-4 lg:hidden">
                <h2 className="font-bold text-gray-900">Filters</h2>
                <button onClick={() => setSidebarOpen(false)} className="text-blue-600 text-sm font-bold">Done</button>
              </div>
            )}

            <div className="space-y-8">
              {/* Quota */}
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Quota</h3>
                <select className="w-full border border-gray-100 rounded-lg p-2 text-[11px] font-bold uppercase tracking-tight bg-white focus:outline-none focus:border-black cursor-pointer shadow-sm">
                  <option>General</option>
                  <option>Tatkal</option>
                  <option>Ladies</option>
                </select>
              </div>

              {/* Class */}
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Classes</h3>
                <div className="grid grid-cols-2 gap-1.5 ml-1">
                  {['1A', '2A', '3A', 'SL', 'CC', 'EC'].map(cls => (
                    <label key={cls} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-3.5 h-3.5 accent-black rounded border-gray-200" />
                      <span className="text-[10px] font-bold text-gray-400 group-hover:text-black uppercase tracking-tight transition-colors">{cls}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Train Type */}
              <div>
                <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Train Type</h3>
                <div className="space-y-1.5 ml-1">
                  {['Rajdhani', 'Shatabdi', 'Duronto', 'Express'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input type="checkbox" className="w-3.5 h-3.5 accent-black rounded border-gray-200" />
                      <span className="text-[10px] font-bold text-gray-400 group-hover:text-black uppercase tracking-tight transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

          {/* ─── Results Main ─── */}
          <div className="flex-1 space-y-4">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 text-gray-400">
                <Loader2 className="animate-spin mb-4" size={40} />
                <p className="text-lg font-medium">Searching for trains...</p>
              </div>
            ) : error ? (
              <div className="text-center py-32 text-red-500">
                <p className="text-lg font-bold">{error}</p>
                <button onClick={() => fetchTrains({ from, to, date })} className="mt-4 text-blue-600 font-bold hover:underline">Try Again</button>
              </div>
            ) : (
              <>
                {trains.map((train) => (
                  <div key={train.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 tracking-tight leading-tight">{train.name}</h3>
                        <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">#{train.number}</p>
                      </div>

                      <div className="flex items-center gap-5 mt-4 sm:mt-0 w-full sm:w-auto">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-900">{train.departureTime || train.departure}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight italic">{fromCity}</p>
                        </div>
                        <div className="flex flex-col items-center">
                          <p className="text-[9px] uppercase font-bold text-gray-300 mb-1">{train.duration}</p>
                          <div className="w-20 sm:w-16 border-t border-dashed border-gray-200 relative">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-1">
                              <TrainIcon size={12} className="text-gray-200" />
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-900">{train.arrivalTime || train.arrival}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight italic">{toCity}</p>
                        </div>
                      </div>
                    </div>

                    {/* Class Availability Grid */}
                    <div>
                      <h4 className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Availability</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                        {train.classes.map(cls => (
                          <Link key={cls.type} to="/trains/checkout" className={`border rounded-xl p-2.5 cursor-pointer hover:border-black transition-all flex flex-col justify-between h-[68px] group ${cls.bg || 'bg-white'} border-gray-100/50 shadow-sm`}>
                            <div className="flex justify-between items-center mb-0.5">
                              <span className="font-bold text-gray-900 text-xs">{cls.type}</span>
                              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm uppercase ${cls.color || 'text-gray-600'} bg-white/90`}>
                                {cls.status}
                              </span>
                            </div>
                            <div className="flex justify-between items-end">
                              <span className="font-bold text-gray-900 text-xs">₹{cls.price}</span>
                              <span className="text-[8px] font-bold text-gray-400 uppercase group-hover:text-black tracking-widest">Book Now</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-50 flex items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-tight">
                      <span className="flex items-center gap-1.5"><CheckCircle2 size={12} className="text-green-500" /> Cancel Policy</span>
                      <span className="flex items-center gap-1.5"><Clock size={12} className="text-blue-500" /> 89% CNF Probability</span>
                    </div>
                  </div>
                ))}
                {trains.length === 0 && !loading && (
                  <div className="text-center py-20 text-gray-400">
                    <p className="text-lg font-semibold">No trains found for this route</p>
                    <button onClick={() => navigate('/trains')} className="mt-4 text-blue-600 font-bold hover:underline">Try a different route</button>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
