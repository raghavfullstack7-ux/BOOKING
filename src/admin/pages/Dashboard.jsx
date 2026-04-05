import React from 'react';
import { Plane, Building2, Bus, Train, TrendingUp, TrendingDown, CreditCard, Users, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹12,45,890', change: '+12.5%', up: true, icon: CreditCard },
  { label: 'Total Bookings', value: '1,234', change: '+8.2%', up: true, icon: Plane },
  { label: 'Active Users', value: '5,678', change: '+4.1%', up: true, icon: Users },
  { label: 'Cancellation Rate', value: '2.3%', change: '-0.5%', up: false, icon: TrendingDown },
];

const services = [
  { name: 'Flights', icon: Plane, bookings: 456, revenue: '₹4,56,780', color: 'bg-blue-50 text-blue-600' },
  { name: 'Hotels', icon: Building2, bookings: 389, revenue: '₹5,67,890', color: 'bg-purple-50 text-purple-600' },
  { name: 'Buses', icon: Bus, bookings: 234, revenue: '₹1,23,456', color: 'bg-green-50 text-green-600' },
  { name: 'Trains', icon: Train, bookings: 155, revenue: '₹97,764', color: 'bg-orange-50 text-orange-600' },
];

const recentBookings = [
  { id: 'BK001234', user: 'Rahul Sharma', service: 'Flight', route: 'DEL → BOM', amount: '₹8,500', status: 'Confirmed' },
  { id: 'BK001235', user: 'Priya Patel', service: 'Hotel', route: 'Jaipur', amount: '₹12,000', status: 'Confirmed' },
  { id: 'BK001236', user: 'Amit Kumar', service: 'Bus', route: 'DEL → AGR', amount: '₹1,200', status: 'Pending' },
  { id: 'BK001237', user: 'Sneha Gupta', service: 'Flight', route: 'BOM → DEL', amount: '₹9,200', status: 'Confirmed' },
  { id: 'BK001238', user: 'Vikram Singh', service: 'Train', route: 'DEL → JAI', amount: '₹850', status: 'Cancelled' },
];

const Dashboard = () => {
  const statusColors = {
    Confirmed: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-card">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg ${stat.up ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  <Icon size={20} className="m-2" />
                </div>
                <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-brand-black mb-1">{stat.value}</p>
              <p className="text-sm text-brand-muted">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Services Overview */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h2 className="font-display text-lg font-bold text-brand-black mb-4">Services Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.name} className="border border-brand-border rounded-lg p-4 hover:shadow-hover transition-shadow cursor-pointer">
                <div className={`w-10 h-10 rounded-lg ${service.color} mb-3`}>
                  <Icon size={20} className="m-2" />
                </div>
                <h3 className="font-medium text-brand-black mb-2">{service.name}</h3>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-brand-muted">Bookings</p>
                    <p className="font-semibold text-brand-black">{service.bookings}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-brand-muted">Revenue</p>
                    <p className="font-semibold text-brand-black">{service.revenue}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold text-brand-black">Recent Bookings</h2>
          <a href="/admin/bookings" className="text-sm text-brand-muted hover:text-brand-black transition-colors">View All</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">Booking ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">User</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">Service</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">Route</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">Amount</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft transition-colors">
                  <td className="py-3 px-2 text-sm font-medium text-brand-black">{booking.id}</td>
                  <td className="py-3 px-2 text-sm text-brand-muted">{booking.user}</td>
                  <td className="py-3 px-2 text-sm text-brand-black">{booking.service}</td>
                  <td className="py-3 px-2 text-sm text-brand-muted">{booking.route}</td>
                  <td className="py-3 px-2 text-sm font-medium text-brand-black">{booking.amount}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[booking.status]}`}>
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
