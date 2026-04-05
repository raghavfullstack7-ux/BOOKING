import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Download, CreditCard, IndianRupee, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const transactions = [
  { id: 'TXN001234', bookingId: 'BK001234', user: 'Rahul Sharma', type: 'Credit', method: 'Credit Card', amount: '₹8,500', status: 'Success', date: '2024-03-15', time: '10:30 AM' },
  { id: 'TXN001235', bookingId: 'BK001235', user: 'Priya Patel', type: 'Credit', method: 'UPI', amount: '₹12,000', status: 'Success', date: '2024-03-14', time: '02:15 PM' },
  { id: 'TXN001236', bookingId: 'BK001236', user: 'Amit Kumar', type: 'Debit', method: 'Debit Card', amount: '₹1,200', status: 'Success', date: '2024-03-14', time: '04:45 PM' },
  { id: 'TXN001237', bookingId: 'BK001237', user: 'Sneha Gupta', type: 'Credit', method: 'Net Banking', amount: '₹9,200', status: 'Success', date: '2024-03-13', time: '09:00 AM' },
  { id: 'TXN001238', bookingId: 'RF001234', user: 'Arun Joshi', type: 'Debit', method: 'Refund', amount: '₹8,500', status: 'Success', date: '2024-03-12', time: '03:30 PM' },
  { id: 'TXN001239', bookingId: 'BK001240', user: 'Vikram Singh', type: 'Credit', method: 'Wallet', amount: '₹2,500', status: 'Pending', date: '2024-03-11', time: '11:20 AM' },
  { id: 'TXN001240', bookingId: 'BK001241', user: 'Neha Kapoor', type: 'Credit', method: 'Credit Card', amount: '₹15,000', status: 'Failed', date: '2024-03-10', time: '05:00 PM' },
];

const Transactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Success: 'bg-green-100 text-green-700', Pending: 'bg-yellow-100 text-yellow-700', Failed: 'bg-red-100 text-red-700' };

  const filtered = transactions.filter(t => {
    const matchesSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) || t.user.toLowerCase().includes(searchTerm.toLowerCase()) || t.bookingId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || t.type === typeType;
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalCredits = transactions.filter(t => t.type === 'Credit' && t.status === 'Success').reduce((sum, t) => sum + parseInt(t.amount.replace(/[^0-9]/g, '')), 0);
  const totalDebits = transactions.filter(t => t.type === 'Debit' && t.status === 'Success').reduce((sum, t) => sum + parseInt(t.amount.replace(/[^0-9]/g, '')), 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center"><TrendingUp size={20} className="text-green-600" /></div>
            <ArrowUpRight size={20} className="text-green-600" />
          </div>
          <p className="text-sm text-brand-muted mb-1">Total Credits</p>
          <p className="text-2xl font-bold text-green-600">₹{totalCredits.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center"><TrendingUp size={20} className="text-red-600 rotate-180" /></div>
            <ArrowDownRight size={20} className="text-red-600" />
          </div>
          <p className="text-sm text-brand-muted mb-1">Total Debits</p>
          <p className="text-2xl font-bold text-red-600">₹{totalDebits.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center"><IndianRupee size={20} className="text-blue-600" /></div>
          </div>
          <p className="text-sm text-brand-muted mb-1">Net Balance</p>
          <p className="text-2xl font-bold text-brand-black">₹{(totalCredits - totalDebits).toLocaleString()}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input type="text" placeholder="Search by transaction ID, user or booking ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Types</option>
            <option value="Credit">Credit</option>
            <option value="Debit">Debit</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Success">Success</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Transaction ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Booking ID</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">User</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Method</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Type</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Amount</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((txn) => (
                <tr key={txn.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-medium text-brand-black">{txn.id}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{txn.bookingId}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{txn.user}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{txn.method}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-flex items-center gap-1 text-sm font-medium ${txn.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                      {txn.type === 'Credit' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {txn.type}
                    </span>
                  </td>
                  <td className={`py-4 px-2 text-sm font-semibold ${txn.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>{txn.amount}</td>
                  <td className="py-4 px-2"><span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[txn.status]}`}>{txn.status}</span></td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{txn.date}<br/>{txn.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} transactions</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
