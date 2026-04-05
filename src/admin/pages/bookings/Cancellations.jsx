import React, { useState } from 'react';
import { Search, Eye, X, ChevronLeft, ChevronRight, AlertCircle, RefreshCw } from 'lucide-react';

const cancellations = [
  { id: 'BK001200', user: 'Arun Joshi', email: 'arun@example.com', service: 'Flight', route: 'DEL → BOM', date: '2024-03-10', amount: '₹8,500', status: 'Pending', reason: 'Change of plans' },
  { id: 'BK001201', user: 'Meera Singh', email: 'meera@example.com', phone: '+91 99887 76655', service: 'Hotel', route: 'Udaipur', date: '2024-03-09', amount: '₹15,000', status: 'Approved', reason: 'Medical emergency' },
  { id: 'BK001202', user: 'Karthik Nair', email: 'karthik@example.com', phone: '+91 88776 65544', service: 'Bus', route: 'CHE → HYD', date: '2024-03-08', amount: '₹2,200', status: 'Rejected', reason: 'Booking mistake' },
  { id: 'BK001203', user: 'Divya Rao', email: 'divya@example.com', phone: '+91 77665 54433', service: 'Train', route: 'BOM → DEL', date: '2024-03-07', amount: '₹1,450', status: 'Pending', reason: 'Schedule conflict' },
  { id: 'BK001204', user: 'Suresh Patel', email: 'suresh@example.com', phone: '+91 66554 43322', service: 'Flight', route: 'AMD → DEL', date: '2024-03-06', amount: '₹6,800', status: 'Approved', reason: 'Flight cancelled by airline' },
];

const Cancellations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCancellation, setSelectedCancellation] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-700',
    Approved: 'bg-green-100 text-green-700',
    Rejected: 'bg-red-100 text-red-700',
  };

  const filtered = cancellations.filter(c => {
    const matchesSearch = c.id.toLowerCase().includes(searchTerm.toLowerCase()) || c.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-black">12</p>
              <p className="text-sm text-brand-muted">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
              <RefreshCw size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-black">89</p>
              <p className="text-sm text-brand-muted">Approved</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <X size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold text-brand-black">23</p>
              <p className="text-sm text-brand-muted">Rejected</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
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
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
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
              {paginatedData.map((c) => (
                <tr key={c.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-brand-black">{c.id}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{c.user}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{c.service}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{c.route}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{c.date}</td>
                  <td className="py-4 px-2 text-sm font-semibold text-brand-black">{c.amount}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-4 px-2">
                    <button
                      onClick={() => setSelectedCancellation(c)}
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
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedCancellation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCancellation(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-brand-border">
              <h3 className="font-display text-lg font-bold text-brand-black">Cancellation Request</h3>
              <button onClick={() => setSelectedCancellation(null)} className="p-2 hover:bg-brand-soft rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm font-medium text-yellow-800">Reason: {selectedCancellation.reason}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Booking ID</p>
                  <p className="text-sm font-medium text-brand-black">{selectedCancellation.id}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Status</p>
                  <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[selectedCancellation.status]}`}>
                    {selectedCancellation.status}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-medium text-brand-black">{selectedCancellation.user}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-sm text-brand-black">{selectedCancellation.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Refund Amount</p>
                  <p className="text-sm font-semibold text-green-600">{selectedCancellation.amount}</p>
                </div>
              </div>
            </div>
            {selectedCancellation.status === 'Pending' && (
              <div className="p-6 border-t border-brand-border flex justify-end gap-3">
                <button className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                  Reject
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                  Approve Refund
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cancellations;
