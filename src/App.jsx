import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import { Compass, ArrowUpRight, Globe, Mail, Phone, MessageSquare } from "lucide-react";

// Common Components
import Navbar from './components/common/Navbar';
import AuthModal from './components/common/AuthModal';
import ProtectedRoute from './components/common/ProtectedRoute';

// Auth Pages - kept for direct navigation fallback (modal is preferred)
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Flights Pages
import FlightSearch from './pages/flights/FlightSearch';
import FlightResults from './pages/flights/FlightResults';
import FlightDetails from './pages/flights/FlightDetails';
import FlightReview from './pages/flights/FlightReview';
import BookingConfirmation from './pages/flights/BookingConfirmation';
import Payment from './pages/flights/Payment';

// Hotels Pages
import HotelSearch from './pages/hotels/HotelSearch';
import HotelResults from './pages/hotels/HotelResults';
import HotelDetails from './pages/hotels/HotelDetails';
import HotelCheckout from './pages/hotels/HotelCheckout';

// Buses Pages
import BusSearch from './pages/buses/BusSearch';
import BusResults from './pages/buses/BusResults';
import BusCheckout from './pages/buses/BusCheckout';

// Trains Pages
import TrainHome from './pages/trains/Home';
import TrainResults from './pages/trains/TrainResults';

// Content Pages
import Blog from './pages/content/Blog';
import Offers from './pages/content/Offers';
import Packages from './pages/content/Packages';

// Support & Legal
import Support from './pages/support/Support';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import RefundPolicy from './pages/legal/RefundPolicy';
import Terms from './pages/legal/Terms';

const Footer = () => (
  <footer className="border-t border-brand-border bg-white">
    <div className="py-16 max-w-content mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Compass className="text-brand-black" size={24} />
            <span className="font-display text-xl font-bold">TravelEase</span>
          </div>
          <p className="text-sm text-brand-muted leading-relaxed max-w-xs">
            Designing the future of travel. Book your next journey with ease and style.
          </p>
              <div className="flex gap-4 mt-5">
                <a href="https://www.travelease.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:bg-brand-black hover:text-white hover:border-brand-black transition-all duration-300">
                  <Globe size={18} />
                </a>
                <a href="mailto:support@travelease.com" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:bg-brand-black hover:text-white hover:border-brand-black transition-all duration-300">
                  <Mail size={18} />
                </a>
                <a href="https://wa.me/919000000000" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:bg-brand-black hover:text-white hover:border-brand-black transition-all duration-300">
                  <MessageSquare size={18} />
                </a>
                <a href="tel:+919000000000" className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:bg-brand-black hover:text-white hover:border-brand-black transition-all duration-300">
                  <Phone size={18} />
                </a>
              </div>
        </div>

        <div>
          <h4 className="font-medium text-brand-black text-sm mb-5">Platform</h4>
          <div className="flex flex-col gap-3">
            <Link to="/" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Home</Link>
            <Link to="/flights" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Flights</Link>
            <Link to="/hotels" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Hotels</Link>
            <Link to="/buses" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Buses</Link>
            <Link to="/trains" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Trains</Link>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-brand-black text-sm mb-5">Support</h4>
          <div className="flex flex-col gap-3">
            <Link to="/support" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Help Center</Link>
            <Link to="/support" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Contact Us</Link>
            <Link to="/privacy" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Terms of Service</Link>
            <Link to="/refund" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Refund Policy</Link>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-brand-black text-sm mb-5">Company</h4>
          <div className="flex flex-col gap-3">
            <Link to="/support" className="text-sm text-brand-muted hover:text-brand-black transition-colors">About Us</Link>
            <span className="text-sm text-brand-muted transition-colors cursor-pointer opacity-50">Careers</span>
            <Link to="/blog" className="text-sm text-brand-muted hover:text-brand-black transition-colors">Blog</Link>
            <span className="text-sm text-brand-muted transition-colors cursor-pointer opacity-50">Press</span>
            <span className="text-sm text-brand-muted transition-colors cursor-pointer opacity-50">Affiliate</span>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-border pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-brand-muted">
          © 2024 TravelEase Inc. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          {['Visa', 'Mastercard', 'UPI', 'PayPal'].map(p => (
            <span key={p} className="text-2xs font-bold text-brand-light opacity-50 hover:opacity-100 transition-opacity cursor-default uppercase tracking-widest">{p}</span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body text-brand-black bg-white">
      <Navbar />
      <AuthModal />
      <main className="flex-1">
        <Routes>
          {/* Flights */}
          <Route path="/" element={<FlightSearch />} />
          <Route path="/flights" element={<FlightSearch />} />
          <Route path="/flights/results" element={<FlightResults />} />
          <Route path="/flights/details" element={<FlightDetails />} />
          <Route path="/flights/review" element={<ProtectedRoute><FlightReview /></ProtectedRoute>} />
          <Route path="/flights/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
          <Route path="/flights/confirmation" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />

          {/* Hotels */}
          <Route path="/hotels" element={<HotelSearch />} />
          <Route path="/hotels/results" element={<HotelResults />} />
          <Route path="/hotels/:id" element={<HotelDetails />} />
          <Route path="/hotels/checkout" element={<ProtectedRoute><HotelCheckout /></ProtectedRoute>} />

          {/* Buses */}
          <Route path="/buses" element={<BusSearch />} />
          <Route path="/buses/results" element={<BusResults />} />
          <Route path="/buses/checkout" element={<ProtectedRoute><BusCheckout /></ProtectedRoute>} />

          {/* Trains */}
          <Route path="/trains" element={<TrainHome />} />
          <Route path="/trains/results" element={<TrainResults />} />

          {/* Auth - direct navigation fallback (modal preferred) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Content */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/packages" element={<Packages />} />

          {/* Support & Legal */}
          <Route path="/support" element={<Support />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="/terms" element={<Terms />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
