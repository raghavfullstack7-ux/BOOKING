import React from 'react';
import { Compass, LayoutDashboard, BookOpen, Building2, Users, CreditCard, Tag, FileText, Headphones, BarChart3, Settings, ChevronRight, X } from 'lucide-react';

const sidebarLinks = [
  { section: 'Overview', items: [{ name: 'Dashboard', icon: LayoutDashboard, path: '/admin' }] },
  { section: 'Bookings', items: [
    { name: 'All Bookings', icon: BookOpen, path: '/admin/bookings' },
    { name: 'Cancellations', icon: X, path: '/admin/cancellations' },
    { name: 'Refunds', icon: CreditCard, path: '/admin/refunds' },
  ]},
  { section: 'Inventory', items: [
    { name: 'Hotels', icon: Building2, path: '/admin/hotels' },
    { name: 'Add Hotel', icon: Building2, path: '/admin/hotels/add' },
    { name: 'Buses', icon: BookOpen, path: '/admin/buses' },
    { name: 'Rooms', icon: Building2, path: '/admin/rooms' },
  ]},
  { section: 'Users', items: [{ name: 'Users List', icon: Users, path: '/admin/users' }] },
  { section: 'Finance', items: [{ name: 'Transactions', icon: CreditCard, path: '/admin/transactions' }] },
  { section: 'Marketing', items: [
    { name: 'Coupons', icon: Tag, path: '/admin/coupons' },
    { name: 'Banners', icon: FileText, path: '/admin/banners' },
  ]},
  { section: 'CMS', items: [
    { name: 'Blog', icon: FileText, path: '/admin/blog' },
    { name: 'FAQs', icon: Headphones, path: '/admin/faqs' },
  ]},
  { section: 'Support', items: [{ name: 'Tickets', icon: Headphones, path: '/admin/tickets' }] },
  { section: 'Reports', items: [{ name: 'Sales Report', icon: BarChart3, path: '/admin/reports' }] },
  { section: 'Settings', items: [{ name: 'General', icon: Settings, path: '/admin/settings' }] },
];

const AdminSidebar = ({ collapsed = false, mobileOpen = false, onMobileClose }) => {
  const linkClass = "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-brand-muted hover:bg-brand-soft hover:text-brand-black transition-all duration-150 cursor-pointer";

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 lg:w-64 bg-white border-r border-brand-border
        transform transition-transform duration-300 lg:transform-none
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${collapsed ? 'lg:w-20' : ''}
        flex flex-col
      `}>
        {/* Header */}
        <div className="h-18 flex items-center justify-between px-6 border-b border-brand-border">
          <a href="/admin" className="flex items-center gap-2">
            <Compass className="text-brand-black" size={24} />
            <span className={`font-display text-xl font-bold text-brand-black ${collapsed ? 'lg:hidden' : ''}`}>
              TravelEase
            </span>
          </a>
          <button
            onClick={onMobileClose}
            className="lg:hidden p-2 hover:bg-brand-soft rounded-full"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 scrollbar-hide">
          {sidebarLinks.map((section) => (
            <div key={section.section} className="mb-6">
              <h3 className={`text-2xs font-medium tracking-widest2 text-brand-light uppercase mb-2 px-4 ${collapsed ? 'lg:text-center' : ''}`}>
                {section.section}
              </h3>
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.path}
                    className={`${linkClass} mb-1`}
                  >
                    <Icon size={18} />
                    <span className={collapsed ? 'lg:hidden' : ''}>{item.name}</span>
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-brand-border">
          <a href="/" className={`${linkClass} text-brand-danger`}>
            <ChevronRight size={18} className="rotate-180" />
            <span className={collapsed ? 'lg:hidden' : ''}>Back to Site</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
