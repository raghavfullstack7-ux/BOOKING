import React, { useState, useEffect } from 'react';
import { Compass, Search, Menu, X, ArrowUpRight, User, Plane, Building2, Bus, Train } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useUI } from '../../context/UIContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const { openModal } = useUI();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Flights', path: '/flights', icon: Plane },
    { name: 'Hotels', path: '/hotels', icon: Building2 },
    { name: 'Buses', path: '/buses', icon: Bus },
    { name: 'Trains', path: '/trains', icon: Train },
  ];

  const ghostLink = "text-sm font-medium hover:text-brand-black transition-colors duration-150 cursor-pointer";
  const activeLink = "font-medium";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-18 flex items-center transition-all duration-300 ${scrolled ? 'bg-white shadow-nav' : 'bg-white'}`}>
        <div className="w-full max-w-content mx-auto px-6 flex items-center justify-between">
          {/* LEFT */}
          <Link to="/" className="flex items-center gap-2">
            <Compass className="text-brand-black" size={24} />
            <span className="font-display text-xl font-bold text-brand-black">TravelEase</span>
          </Link>

          {/* CENTER */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${ghostLink} ${location.pathname === link.path ? activeLink + ' bg-brand-soft text-brand-black' : 'text-brand-muted'}`}
                >
                  <Icon size={15} />
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-brand-soft rounded-full transition-colors cursor-pointer" title="Search">
              <Search size={20} className="text-brand-black" />
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center text-sm font-medium">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="text-sm font-medium text-brand-black hidden md:block">{user.name?.split(' ')[0]}</span>
                </div>
                <button
                  onClick={logout}
                  className="text-sm text-brand-muted hover:text-brand-black transition-colors cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openModal('login')}
                  className={`${ghostLink} hidden md:block`}
                >
                  Login
                </button>
                <button
                  onClick={() => openModal('login')}
                  className="bg-brand-black text-white font-body text-sm font-medium px-5 py-2.5 rounded-pill border-none cursor-pointer transition-all duration-150 hover:opacity-90 active:scale-95 flex items-center gap-2"
                >
                  Book Now
                  <ArrowUpRight size={14} />
                </button>
              </>
            )}

            {/* MOBILE TOGGLE */}
            <button
              className="lg:hidden p-2 hover:bg-brand-soft rounded-full transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu size={20} className="text-brand-black" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center gap-6 animate-in fade-in duration-300">
          <button
            className="absolute top-6 right-6 p-2 h-10 w-10 flex items-center justify-center hover:bg-brand-soft rounded-full transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={24} className="text-brand-black" />
          </button>

          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="flex items-center gap-3 font-display text-3xl font-bold text-brand-black hover:opacity-70 transition-opacity"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon size={24} />
                {link.name}
              </Link>
            );
          })}

          <div className="mt-8 flex flex-col items-center gap-5 w-full px-8">
            {!user && (
              <button
                onClick={() => { setMobileMenuOpen(false); openModal('login'); }}
                className="font-display text-xl font-semibold text-brand-muted w-full text-center"
              >
                Login
              </button>
            )}
            <button
              onClick={() => { setMobileMenuOpen(false); openModal('login'); }}
              className="bg-brand-black text-white px-10 py-4 rounded-pill font-semibold text-base flex items-center gap-2 w-full justify-center"
            >
              Book Now <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
