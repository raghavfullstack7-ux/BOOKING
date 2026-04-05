import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, ChevronRight, Heart, ExternalLink,
  Star, MapPin, CheckCircle, Headphones, Zap,
  Plane, Building2, Bus, Train, Tag, ShieldCheck,
  ArrowUpRight, Users, Globe, Clock
} from 'lucide-react'
import SearchBar from '../components/common/SearchBar'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
}

const TABS = ['Flights', 'Hotels', 'Buses', 'Trains']

const HOTELS = [
  { id: 1, name: 'The Grand Meridian', location: 'London, UK', price: 320, rating: 4.8, reviews: 2341, img: 'https://picsum.photos/seed/hotel1/600/400' },
  { id: 2, name: 'Villa Amalfi', location: 'Amalfi Coast, Italy', price: 480, rating: 4.9, reviews: 1120, img: 'https://picsum.photos/seed/hotel2/600/400' },
  { id: 3, name: 'Santorini Blu', location: 'Santorini, Greece', price: 395, rating: 4.7, reviews: 876, img: 'https://picsum.photos/seed/hotel3/600/400' },
  { id: 4, name: 'Raffles Singapore', location: 'Singapore', price: 620, rating: 4.9, reviews: 3201, img: 'https://picsum.photos/seed/hotel4/600/400' },
]

const DESTINATIONS = [
  { name: 'Goa', price: 'from ₹2,199', img: 'https://picsum.photos/seed/goa2/400/300', tag: 'Beach' },
  { name: 'Kerala', price: 'from ₹3,899', img: 'https://picsum.photos/seed/kerala2/400/300', tag: 'Nature' },
  { name: 'Manali', price: 'from ₹4,299', img: 'https://picsum.photos/seed/mountain2/400/300', tag: 'Adventure' },
  { name: 'Rajasthan', price: 'from ₹2,799', img: 'https://picsum.photos/seed/desert2/400/300', tag: 'Culture' },
]

const ROUTES = [
  { from: 'DEL', to: 'BLR', fromCity: 'New Delhi', toCity: 'Bengaluru', price: '₹3,499', tag: 'Popular' },
  { from: 'DEL', to: 'BOM', fromCity: 'New Delhi', toCity: 'Mumbai', price: '₹2,899', tag: 'Hot Deal' },
  { from: 'BOM', to: 'GOI', fromCity: 'Mumbai', toCity: 'Goa', price: '₹2,199', tag: 'Budget' },
  { from: 'DEL', to: 'CCU', fromCity: 'New Delhi', toCity: 'Kolkata', price: '₹3,299', tag: 'Popular' },
]

const TESTIMONIALS = [
  { name: 'Sophia Martinez', role: 'Frequent Flyer', avatar: 'https://i.pravatar.cc/80?img=47', rating: 5, review: 'TravelEase completely changed how I plan trips. Lightning fast search and always competitive prices. Booked 6 flights this year — zero issues.' },
  { name: 'James Okafor', role: 'Business Traveler', avatar: 'https://i.pravatar.cc/80?img=12', rating: 5, review: 'The hotel selection is phenomenal. Found a 5-star property in Lisbon for less than expected. Customer support actually picks up the phone.' },
  { name: 'Anika Patel', role: 'Backpacker', avatar: 'https://i.pravatar.cc/80?img=32', rating: 4, review: 'Love comparing buses and trains in the same app. Saved hours of research on my Europe trip. UI is clean and intuitive.' },
]

function Stars({ n }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} size={13} className={s <= n ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
      ))}
    </div>
  )
}

function Section({ children, className = '' }) {
  return (
    <section className={`py-16 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-10">
      <div>
        {eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">{eyebrow}</p>}
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('Flights')
  const [liked, setLiked] = useState({})
  const scrollRef = useRef(null)
  const navigate = useNavigate()

  const scroll = (dir) => scrollRef.current?.scrollBy({ left: dir * 300, behavior: 'smooth' })
  const toggleLike = (id) => setLiked((p) => ({ ...p, [id]: !p[id] }))
  const getType = () => activeTab === 'Flights' ? 'flight' : activeTab === 'Hotels' ? 'hotel' : activeTab === 'Buses' ? 'bus' : 'train'

  return (
    <div className="bg-white min-h-screen">

      {/* ─────────────────── HERO ─────────────────── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80"
            alt="Travel"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/70 via-blue-900/40 to-blue-900/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-20 pb-12">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/32?img=${i + 10}`} className="w-7 h-7 rounded-full border-2 border-white/30 object-cover" />
                ))}
              </div>
              <span className="text-white/90 text-sm font-medium">Trusted by 124,000+ travelers</span>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-4">
              Your next journey<br />starts here
            </h1>
            <p className="text-lg text-white/70 font-light">
              Compare flights, hotels, buses & trains — all in one place
            </p>
          </motion.div>

          {/* Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-4xl mx-auto"
          >
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-all border-b-2 ${
                    activeTab === tab
                      ? 'text-blue-600 border-blue-600 bg-blue-50/50'
                      : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab === 'Flights' && <Plane size={16} />}
                  {tab === 'Hotels' && <Building2 size={16} />}
                  {tab === 'Buses' && <Bus size={16} />}
                  {tab === 'Trains' && <Train size={16} />}
                  {tab}
                </button>
              ))}
            </div>

            {/* Search Form */}
            <div className="p-6">
              <SearchBar type={getType()} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── STATS ─────────────────── */}
      <Section className="bg-gray-50 -mt-8 relative z-20">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {[
              { num: '500+', label: 'Airlines', icon: <Plane size={20} className="text-blue-600" /> },
              { num: '10K+', label: 'Hotels', icon: <Building2 size={20} className="text-purple-600" /> },
              { num: '1M+', label: 'Travelers', icon: <Users size={20} className="text-green-600" /> },
              { num: '4.9', label: 'Rating', icon: <Star size={20} className="text-amber-500 fill-amber-500" /> },
            ].map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                  {s.icon}
                </div>
                <div>
                  <p className="text-2xl font-black text-gray-900">{s.num}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─────────────────── WHY CHOOSE US ─────────────────── */}
      <Section>
        <SectionHeader
          eyebrow="Why TravelEase"
          title="The smarter way to travel"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <Tag size={24} />, title: 'Best Prices', desc: 'Guaranteed lowest fares across 500+ airlines and thousands of hotels', color: 'bg-blue-50 text-blue-600' },
            { icon: <ShieldCheck size={24} />, title: 'Secure Booking', desc: 'Your payments and personal data are always protected', color: 'bg-green-50 text-green-600' },
            { icon: <Zap size={24} />, title: 'Instant Confirmation', desc: 'Get your tickets confirmed immediately after payment', color: 'bg-amber-50 text-amber-600' },
            { icon: <Headphones size={24} />, title: '24/7 Support', desc: 'Travel experts available round the clock for any assistance', color: 'bg-purple-50 text-purple-600' },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all hover:shadow-lg"
            >
              <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─────────────────── POPULAR ROUTES ─────────────────── */}
      <Section className="bg-gray-50">
        <SectionHeader
          eyebrow="Top picks"
          title="Popular flight routes"
          action={
            <button className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">
              View all <ChevronRight size={16} />
            </button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ROUTES.map((r, i) => (
            <motion.div
              key={r.from + r.to}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-lg font-black text-gray-900 tracking-wide">{r.from}</span>
                <div className="flex-1 flex items-center gap-2">
                  <div className="h-px flex-1 bg-gray-200" />
                  <Plane size={14} className="text-blue-600 group-hover:translate-x-1 transition-transform" />
                  <div className="h-px flex-1 bg-gray-200" />
                </div>
                <span className="text-lg font-black text-gray-900 tracking-wide">{r.to}</span>
              </div>
              <p className="text-sm text-gray-400 mb-4">{r.fromCity} → {r.toCity}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">{r.price}</span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  r.tag === 'Popular' ? 'bg-blue-50 text-blue-600' :
                  r.tag === 'Hot Deal' ? 'bg-red-50 text-red-500' :
                  'bg-green-50 text-green-600'
                }`}>
                  {r.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─────────────────── DESTINATIONS ─────────────────── */}
      <Section>
        <SectionHeader
          eyebrow="Inspire me"
          title="Trending destinations"
          action={
            <button className="flex items-center gap-1 text-sm font-semibold text-gray-500 hover:text-blue-600 transition-colors">
              See all <ChevronRight size={16} />
            </button>
          }
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {DESTINATIONS.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-3xl overflow-hidden h-72 cursor-pointer group"
            >
              <img
                src={d.img}
                alt={d.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-white/30">
                {d.tag}
              </span>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xl font-bold text-white mb-1">{d.name}</p>
                <p className="text-sm text-white/70">{d.price}</p>
              </div>
              <div className="absolute bottom-5 right-5">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:bg-white transition-all">
                  <ArrowUpRight size={18} className="text-white group-hover:text-black" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─────────────────── HOTELS ─────────────────── */}
      <Section className="bg-gray-50">
        <SectionHeader
          eyebrow="Handpicked for you"
          title="Explore Hotels"
          action={
            <div className="flex items-center gap-3">
              <Link to="/hotels" className="text-sm font-semibold text-blue-600 hover:underline">View All</Link>
              <div className="flex gap-2">
                <button onClick={() => scroll(-1)} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors">
                  <ArrowRight size={16} className="rotate-180" />
                </button>
                <button onClick={() => scroll(1)} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          }
        />
        <div ref={scrollRef} className="flex gap-5 overflow-x-auto pb-4 scroll-smooth scrollbar-hide">
          {HOTELS.map((hotel, i) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 shrink-0 w-72 hover:shadow-lg transition-shadow group"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button onClick={() => toggleLike(hotel.id)} className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Heart size={15} className={liked[hotel.id] ? 'fill-red-500 text-red-500' : 'text-gray-600'} />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-1">{hotel.name}</h3>
                <div className="flex items-center gap-1 text-gray-400 mb-3">
                  <MapPin size={12} />
                  <span className="text-xs">{hotel.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Stars n={Math.round(hotel.rating)} />
                    <span className="text-xs text-gray-400 mt-0.5 block">{hotel.reviews.toLocaleString()} reviews</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-gray-900">${hotel.price}</span>
                    <span className="text-xs text-gray-400 block">/ night</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─────────────────── TESTIMONIALS ─────────────────── */}
      <Section>
        <SectionHeader
          eyebrow="Reviews"
          title="What travelers say"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
            >
              <Stars n={t.rating} />
              <p className="text-gray-600 leading-relaxed mt-4 mb-5">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ─────────────────── CTA ─────────────────── */}
      <Section className="bg-blue-600">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
            Ready for your next adventure?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join millions of travelers who trust TravelEase for their journeys
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/flights')}
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-50 transition-all shadow-lg"
            >
              Book a flight
            </button>
            <button
              onClick={() => navigate('/hotels')}
              className="px-8 py-4 bg-blue-700 text-white font-bold rounded-full hover:bg-blue-800 transition-all border border-blue-500"
            >
              Explore hotels
            </button>
          </div>
        </div>
      </Section>

    </div>
  )
}
