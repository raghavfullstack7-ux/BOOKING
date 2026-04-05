import React, { useState } from 'react';
import { Search, Filter, Eye, X, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

const bookings = [
  { id: 'BK001234', user: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210', service: 'Flight', route: 'DEL → BOM', date: '2024-03-15', amount: '₹8,500', status: 'Confirmed' },
  { id: 'BK001235', user: 'Priya Patel', email: 'priya@example.com', phone: '+91 87654 32109', service: 'Hotel', route: 'Jaipur', date: '2024-03-14', amount: '₹12,000', status: 'Confirmed' },
  { id: 'BK001236', user: 'Amit Kumar', email: 'amit@example.com', phone: '+91 76543 21098', service: 'Bus', route: 'DEL → AGR', date: '2024-03-14', amount: '₹1,200', status: 'Pending' },
  { id: 'BK001237', user: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 65432 10987', service: 'Flight', route: 'BOM → DEL', date: '2024-03-13', amount: '₹9,200', status: 'Confirmed' },
  { id: 'BK001238', user: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 54321 09876', service: 'Train', route: 'DEL → JAI', date: '2024-03-12', amount: '₹850', status: 'Cancelled' },
  { id: 'BK001239', user: 'Neha Kapoor', email: 'neha@example.com', phone: '+91 43210 98765', service: 'Flight', route: 'DEL → GOI', date: '2024-03-11', amount: '₹7,800', status: 'Confirmed' },
  { id: 'BK001240', user: 'Rajesh Verma', email: 'rajesh@example.com', phone: '+91 32109 87654', service: 'Hotel', route: 'Goa', date: '2024-03-10', amount: '₹18,500', status: 'Confirmed' },
  { id: 'BK001241', user: 'Anjali Reddy', email: 'anjali@example.com', phone: '+91 21098 76543', service: 'Bus', route: 'HYD → BLR', date: '2024-03-09', amount: '₹1,800', status: 'Pending' },
];

const BookingsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = {
    Confirmed: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Cancelled: 'bg-red-100 text-red-700',
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
    const matchesService = serviceFilter === 'All' || booking.service === serviceFilter;
    return matchesSearch && matchesStatus && matchesService;
  });

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const paginatedBookings = filteredBookings.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input
              type="text"
              placeholder="Search by booking ID or user name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
            />
          </div>

          {/* Service Filter */}
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white"
          >
            <option value="All">All Services</option>
            <option value="Flight">Flights</option>
            <option value="Hotel">Hotels</option>
            <option value="Bus">Buses</option>
            <option value="Train">Trains</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white"
          >
            <option value="All">All Status</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Booking ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">User</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Service</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Route</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Date</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Amount</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="text-sm font-medium text-brand-black">{booking.id}</span>
                  </td>
                  <td className="py-4 px-2">
                    <div>
                      <p className="text-sm font-medium text-brand-black">{booking.user}</p>
                      <p className="text-xs text-brand-muted">{booking.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-brand-black">{booking.service}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{booking.route}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{booking.date}</td>
                  <td className="py-4 px-2 text-sm font-semibold text-brand-black">{booking.amount}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[booking.status]}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="p-2 hover:bg-brand-soft rounded-lg transition-colors"
                    >
                      <Eye size={16} className="text-brand-muted" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredBookings.length)} of {filteredBookings.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            {[1, 2].map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${currentPage === page ? 'bg-brand-black text-white' : 'border border-brand-border hover:bg-brand-soft'}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedBooking(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-brand-border">
              <h3 className="font-display text-lg font-bold text-brand-black">Booking Details</h3>
              <button onClick={() => setSelectedBooking(null)} className="p-2 hover:bg-brand-soft rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Booking ID</p>
                  <p className="text-sm font-medium text-brand-black">{selectedBooking.id}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Status</p>
                  <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[selectedBooking.status]}`}>
                    {selectedBooking.status}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-medium text-brand-black">{selectedBooking.user}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm text-brand-black">{selectedBooking.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Service</p>
                  <p className="text-sm text-brand-black">{selectedBooking.service}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Route</p>
                  <p className="text-sm text-brand-black">{selectedBooking.route}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Date</p>
                  <p className="text-sm text-brand-black">{selectedBooking.date}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Amount</p>
                  <p className="text-sm font-semibold text-brand-black">{selectedBooking.amount}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedBooking(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
                Close
              </button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
                View Full Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingsList;
