import React, { useState } from 'react';
import { Search, Eye, X, ChevronLeft, ChevronRight, CreditCard, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const refunds = [
  { id: 'RF001234', bookingId: 'BK001200', user: 'Arun Joshi', method: 'Credit Card', account: '****4242', amount: '₹8,500', status: 'Processed', date: '2024-03-12', processedDate: '2024-03-13' },
  { id: 'RF001235', bookingId: 'BK001201', user: 'Meera Singh', method: 'UPI', account: 'meera@upi', amount: '₹15,000', status: 'Processed', date: '2024-03-11', processedDate: '2024-03-12' },
  { id: 'RF001236', bookingId: 'BK001204', user: 'Suresh Patel', method: 'Bank Transfer', account: 'HDFC ****7890', amount: '₹6,800', status: 'Pending', date: '2024-03-10', processedDate: '-' },
  { id: 'RF001237', bookingId: 'BK001198', user: 'Pooja Shah', method: 'Wallet', account: 'TravelEase Wallet', amount: '₹3,200', status: 'Processed', date: '2024-03-09', processedDate: '2024-03-10' },
  { id: 'RF001238', bookingId: 'BK001195', user: 'Ankit Gupta', method: 'Credit Card', account: '****8787', amount: '₹12,500', status: 'Failed', date: '2024-03-08', processedDate: '2024-03-09' },
];

const Refunds = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRefund, setSelectedRefund] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusConfig = {
    Processed: { color: 'bg-green-100 text-green-700', icon: CheckCircle },
    Pending: { color: 'bg-yellow-100 text-yellow-700', icon: Clock },
    Failed: { color: 'bg-red-100 text-red-700', icon: AlertCircle },
  };

  const filtered = refunds.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(searchTerm.toLowerCase()) || r.user.toLowerCase().includes(searchTerm.toLowerCase()) || r.bookingId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalRefunded = refunds.filter(r => r.status === 'Processed').reduce((sum, r) => sum + parseInt(r.amount.replace(/[^0-9]/g, '')), 0);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-card col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-sm text-brand-muted">Total Refunded</p>
              <p className="text-2xl font-bold text-brand-black">₹{totalRefunded.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-sm text-brand-muted">Pending</p>
              <p className="text-2xl font-bold text-brand-black">8</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-sm text-brand-muted">Failed</p>
              <p className="text-2xl font-bold text-brand-black">3</p>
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
              placeholder="Search by refund ID, booking ID or user name..."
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
            <option value="Processed">Processed</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Refund ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Booking ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">User</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Method</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Amount</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((refund) => {
                const StatusIcon = statusConfig[refund.status].icon;
                return (
                  <tr key={refund.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                    <td className="py-4 px-6 text-sm font-medium text-brand-black">{refund.id}</td>
                    <td className="py-4 px-2 text-sm text-brand-muted">{refund.bookingId}</td>
                    <td className="py-4 px-2 text-sm text-brand-black">{refund.user}</td>
                    <td className="py-4 px-2 text-sm text-brand-black">{refund.method}</td>
                    <td className="py-4 px-2 text-sm font-semibold text-green-600">{refund.amount}</td>
                    <td className="py-4 px-2">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-xs font-medium ${statusConfig[refund.status].color}`}>
                        <StatusIcon size={12} />
                        {refund.status}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <button
                        onClick={() => setSelectedRefund(refund)}
                        className="p-2 hover:bg-brand-soft rounded-lg transition-colors"
                      >
                        <Eye size={16} className="text-brand-muted" />
                      </button>
                    </td>
                  </tr>
                );
              })}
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
      {selectedRefund && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedRefund(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-brand-border">
              <h3 className="font-display text-lg font-bold text-brand-black">Refund Details</h3>
              <button onClick={() => setSelectedRefund(null)} className="p-2 hover:bg-brand-soft rounded-full">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Refund ID</p>
                  <p className="text-sm font-medium text-brand-black">{selectedRefund.id}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Booking ID</p>
                  <p className="text-sm text-brand-black">{selectedRefund.bookingId}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-medium text-brand-black">{selectedRefund.user}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Refund Amount</p>
                  <p className="text-sm font-semibold text-green-600">{selectedRefund.amount}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Payment Method</p>
                  <p className="text-sm text-brand-black">{selectedRefund.method}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Account</p>
                  <p className="text-sm text-brand-black">{selectedRefund.account}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Requested Date</p>
                  <p className="text-sm text-brand-black">{selectedRefund.date}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Processed Date</p>
                  <p className="text-sm text-brand-black">{selectedRefund.processedDate}</p>
                </div>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Status</p>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-xs font-medium ${statusConfig[selectedRefund.status].color}`}>
                  <StatusIcon size={12} />
                  {selectedRefund.status}
                </span>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedRefund(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Refunds;
