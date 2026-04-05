import React, { useState } from 'react';
import { Search, Bell, Menu, ChevronDown, LogOut, User, Settings } from 'lucide-react';

const AdminHeader = ({ title = 'Dashboard', onMobileMenuToggle }) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="h-18 bg-white border-b border-brand-border flex items-center justify-between px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 hover:bg-brand-soft rounded-full"
        >
          <Menu size={20} />
        </button>
        <h1 className="font-display text-2xl font-bold text-brand-black">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-brand-soft px-4 py-2 rounded-pill">
          <Search size={16} className="text-brand-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm text-brand-black placeholder:text-brand-muted w-48"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-brand-soft rounded-full transition-colors">
          <Bell size={20} className="text-brand-black" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-danger rounded-full" />
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 p-1.5 hover:bg-brand-soft rounded-pill transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-brand-black text-white flex items-center justify-center text-sm font-medium">
              A
            </div>
            <span className="hidden md:block text-sm font-medium text-brand-black">Admin</span>
            <ChevronDown size={16} className="text-brand-muted" />
          </button>

          {userMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setUserMenuOpen(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-modal border border-brand-border py-2 z-50">
                <a href="/admin/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-black hover:bg-brand-soft transition-colors">
                  <User size={16} />
                  Profile
                </a>
                <a href="/admin/settings" className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-black hover:bg-brand-soft transition-colors">
                  <Settings size={16} />
                  Settings
                </a>
                <hr className="my-2 border-brand-border" />
                <button className="flex items-center gap-3 px-4 py-2.5 text-sm text-brand-danger hover:bg-brand-soft transition-colors w-full">
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
