import React, { useState } from 'react';
import { Download, Calendar, TrendingUp, Plane, Building2, Bus, Train, IndianRupee, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const monthlyData = [
  { month: 'Jan', flights: 456, hotels: 389, buses: 234, trains: 155, revenue: 456780 },
  { month: 'Feb', flights: 512, hotels: 423, buses: 267, trains: 178, revenue: 523450 },
  { month: 'Mar', flights: 478, hotels: 398, buses: 245, trains: 162, revenue: 489200 },
];

const serviceBreakdown = [
  { name: 'Flights', revenue: 1845680, percentage: 38, color: 'bg-blue-500' },
  { name: 'Hotels', revenue: 1567890, percentage: 32, color: 'bg-purple-500' },
  { name: 'Buses', revenue: 845670, percentage: 17, color: 'bg-green-500' },
  { name: 'Trains', revenue: 612340, percentage: 13, color: 'bg-orange-500' },
];

const SalesReport = () => {
  const [period, setPeriod] = useState('Last 30 Days');

  const totalRevenue = 4871580;
  const totalBookings = monthlyData.reduce((sum, m) => sum + m.flights + m.hotels + m.buses + m.trains, 0);
  const avgOrderValue = totalRevenue / totalBookings;

  const stats = [
    { label: 'Total Revenue', value: '₹48,71,580', change: '+12.5%', up: true, icon: IndianRupee },
    { label: 'Total Bookings', value: totalBookings.toLocaleString(), change: '+8.2%', up: true, icon: TrendingUp },
    { label: 'Avg. Order Value', value: '₹4,256', change: '+4.1%', up: true, icon: ArrowUpRight },
    { label: 'Refunds', value: '₹45,670', change: '-2.3%', up: false, icon: ArrowDownRight },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-brand-black">Sales Report</h2>
          <p className="text-sm text-brand-muted">Track your business performance</p>
        </div>
        <div className="flex gap-3">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Month</option>
            <option>Last Quarter</option>
            <option>This Year</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-card">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-brand-soft rounded-lg flex items-center justify-center">
                  <Icon size={20} className="text-brand-muted" />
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-brand-black mb-4">Revenue Trend</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-brand-border">
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Month</th>
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Flights</th>
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Hotels</th>
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Buses</th>
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Trains</th>
                  <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-3">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {monthlyData.map((month) => (
                  <tr key={month.month} className="border-b border-brand-border last:border-0">
                    <td className="py-3 text-sm font-medium text-brand-black">{month.month}</td>
                    <td className="py-3 text-sm text-brand-black">{month.flights}</td>
                    <td className="py-3 text-sm text-brand-black">{month.hotels}</td>
                    <td className="py-3 text-sm text-brand-black">{month.buses}</td>
                    <td className="py-3 text-sm text-brand-black">{month.trains}</td>
                    <td className="py-3 text-sm font-semibold text-green-600">₹{month.revenue.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-card">
          <h3 className="font-display text-lg font-bold text-brand-black mb-4">Revenue by Service</h3>
          <div className="space-y-4">
            {serviceBreakdown.map((service) => (
              <div key={service.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${service.color}`} />
                    <span className="text-sm font-medium text-brand-black">{service.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-brand-black">₹{(service.revenue / 100000).toFixed(1)}L</span>
                </div>
                <div className="h-2 bg-brand-soft rounded-full overflow-hidden">
                  <div className={`h-full ${service.color} rounded-full`} style={{ width: `${service.percentage}%` }} />
                </div>
                <p className="text-xs text-brand-muted mt-1">{service.percentage}% of total revenue</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Services */}
      <div className="bg-white rounded-xl p-6 shadow-card">
        <h3 className="font-display text-lg font-bold text-brand-black mb-4">Top Performing Services</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="border border-brand-border rounded-lg p-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-3">
              <Plane size={24} className="text-blue-600" />
            </div>
            <p className="font-medium text-brand-black">Flights</p>
            <p className="text-2xl font-bold text-brand-black mt-1">1,446</p>
            <p className="text-xs text-green-600">+12% vs last month</p>
          </div>
          <div className="border border-brand-border rounded-lg p-4">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-3">
              <Building2 size={24} className="text-purple-600" />
            </div>
            <p className="font-medium text-brand-black">Hotels</p>
            <p className="text-2xl font-bold text-brand-black mt-1">1,210</p>
            <p className="text-xs text-green-600">+8% vs last month</p>
          </div>
          <div className="border border-brand-border rounded-lg p-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-3">
              <Bus size={24} className="text-green-600" />
            </div>
            <p className="font-medium text-brand-black">Buses</p>
            <p className="text-2xl font-bold text-brand-black mt-1">746</p>
            <p className="text-xs text-green-600">+15% vs last month</p>
          </div>
          <div className="border border-brand-border rounded-lg p-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-3">
              <Train size={24} className="text-orange-600" />
            </div>
            <p className="font-medium text-brand-black">Trains</p>
            <p className="text-2xl font-bold text-brand-black mt-1">495</p>
            <p className="text-xs text-green-600">+5% vs last month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesReport;
