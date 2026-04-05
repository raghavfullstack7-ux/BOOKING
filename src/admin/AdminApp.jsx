import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';

// Bookings
import BookingsList from './pages/bookings/BookingsList';
import Cancellations from './pages/bookings/Cancellations';
import Refunds from './pages/bookings/Refunds';

// Inventory
import Hotels from './pages/inventory/Hotels';
import HotelAdd from './pages/inventory/HotelAdd';
import Buses from './pages/inventory/Buses';
import Rooms from './pages/inventory/Rooms';

// Users
import UsersList from './pages/users/UsersList';

// Finance
import Transactions from './pages/finance/Transactions';

// Marketing
import Coupons from './pages/marketing/Coupons';
import Banners from './pages/marketing/Banners';

// CMS
import Blog from './pages/cms/Blog';
import FAQs from './pages/cms/FAQs';

// Support
import Tickets from './pages/support/Tickets';

// Reports
import SalesReport from './pages/reports/SalesReport';

// Settings
import General from './pages/settings/General';

// Dashboard
import Dashboard from './pages/Dashboard';

const AdminLayout = ({ children, title }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-soft flex">
      <AdminSidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <AdminHeader
          title={title}
          onMobileMenuToggle={() => setMobileMenuOpen(true)}
        />
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

const AdminApp = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/dashboard" element={<AdminLayout title="Dashboard"><Dashboard /></AdminLayout>} />

      {/* Bookings */}
      <Route path="/bookings" element={<AdminLayout title="All Bookings"><BookingsList /></AdminLayout>} />
      <Route path="/cancellations" element={<AdminLayout title="Cancellations"><Cancellations /></AdminLayout>} />
      <Route path="/refunds" element={<AdminLayout title="Refunds"><Refunds /></AdminLayout>} />

      {/* Inventory */}
      <Route path="/hotels" element={<AdminLayout title="Hotels"><Hotels /></AdminLayout>} />
      <Route path="/hotels/add" element={<AdminLayout title="Add Hotel"><HotelAdd /></AdminLayout>} />
      <Route path="/buses" element={<AdminLayout title="Buses"><Buses /></AdminLayout>} />
      <Route path="/rooms" element={<AdminLayout title="Rooms"><Rooms /></AdminLayout>} />

      {/* Users */}
      <Route path="/users" element={<AdminLayout title="Users"><UsersList /></AdminLayout>} />

      {/* Finance */}
      <Route path="/transactions" element={<AdminLayout title="Transactions"><Transactions /></AdminLayout>} />

      {/* Marketing */}
      <Route path="/coupons" element={<AdminLayout title="Coupons"><Coupons /></AdminLayout>} />
      <Route path="/banners" element={<AdminLayout title="Banners"><Banners /></AdminLayout>} />

      {/* CMS */}
      <Route path="/blog" element={<AdminLayout title="Blog"><Blog /></AdminLayout>} />
      <Route path="/faqs" element={<AdminLayout title="FAQs"><FAQs /></AdminLayout>} />

      {/* Support */}
      <Route path="/tickets" element={<AdminLayout title="Support Tickets"><Tickets /></AdminLayout>} />

      {/* Reports */}
      <Route path="/reports" element={<AdminLayout title="Sales Report"><SalesReport /></AdminLayout>} />

      {/* Settings */}
      <Route path="/settings" element={<AdminLayout title="Settings"><General /></AdminLayout>} />
    </Routes>
  );
};

export default AdminApp;
