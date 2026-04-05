import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Tag, Percent, IndianRupee, Calendar, Copy, X } from 'lucide-react';

const coupons = [
  { id: 1, code: 'NEWUSER100', description: '100 off on first booking', type: 'Percentage', value: 100, minAmount: 999, maxDiscount: 500, usageLimit: 1000, used: 342, validFrom: '2024-01-01', validTo: '2024-12-31', status: 'Active' },
  { id: 2, code: 'FLAT200', description: '200 off on all bookings', type: 'Fixed', value: 200, minAmount: 1500, maxDiscount: null, usageLimit: 500, used: 189, validFrom: '2024-02-01', validTo: '2024-06-30', status: 'Active' },
  { id: 3, code: 'SUMMER20', description: '20% off on summer bookings', type: 'Percentage', value: 20, minAmount: 2000, maxDiscount: 1000, usageLimit: 2000, used: 876, validFrom: '2024-03-01', validTo: '2024-05-31', status: 'Active' },
  { id: 4, code: 'HOTEL50', description: '50 off on hotel bookings', type: 'Fixed', value: 50, minAmount: 2000, maxDiscount: null, usageLimit: 100, used: 45, validFrom: '2024-01-15', validTo: '2024-04-15', status: 'Expired' },
  { id: 5, code: 'BUS15', description: '15% off on bus bookings', type: 'Percentage', value: 15, minAmount: 500, maxDiscount: 300, usageLimit: 5000, used: 1234, validFrom: '2024-01-01', validTo: '2024-12-31', status: 'Active' },
];

const Coupons = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Active: 'bg-green-100 text-green-700', Expired: 'bg-gray-100 text-gray-700', Disabled: 'bg-red-100 text-red-700' };

  const filtered = coupons.filter(c => {
    const matchesSearch = c.code.toLowerCase().includes(searchTerm.toLowerCase()) || c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input type="text" placeholder="Search coupons..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
        </div>
        <div className="flex gap-3">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Disabled">Disabled</option>
          </select>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors"><Plus size={16} /> Add Coupon</button>
        </div>
      </div>

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {paginatedData.map((coupon) => (
          <div key={coupon.id} className="bg-white rounded-xl p-5 shadow-card hover:shadow-hover transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <Tag size={24} className="text-purple-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-bold text-brand-black">{coupon.code}</h3>
                    <span className={`px-2 py-0.5 rounded-pill text-xs font-medium ${statusColors[coupon.status]}`}>{coupon.status}</span>
                  </div>
                  <p className="text-sm text-brand-muted">{coupon.description}</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} className="text-red-500" /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-brand-border">
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Value</p>
                <p className="text-sm font-bold text-brand-black flex items-center gap-1">
                  {coupon.type === 'Percentage' ? <Percent size={12} /> : <IndianRupee size={12} />}
                  {coupon.value}{coupon.type === 'Percentage' ? '%' : ''}
                </p>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Min. Amount</p>
                <p className="text-sm font-medium text-brand-black">₹{coupon.minAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Usage</p>
                <p className="text-sm font-medium text-brand-black">{coupon.used}/{coupon.usageLimit}</p>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-brand-border">
              <div className="flex items-center gap-1 text-xs text-brand-muted">
                <Calendar size={12} />
                Valid till {coupon.validTo}
              </div>
              <button className="flex items-center gap-1 text-xs text-brand-muted hover:text-brand-black transition-colors">
                <Copy size={12} /> Copy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-card">
        <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} coupons</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Add Coupon Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">Add New Coupon</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-brand-soft rounded-full"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Coupon Code *</label>
                <input type="text" placeholder="e.g. NEWUSER100" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 uppercase" />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Description</label>
                <input type="text" placeholder="Discount description" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Type</label>
                  <select className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
                    <option>Percentage</option>
                    <option>Fixed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Value</label>
                  <input type="number" placeholder="100" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Min. Amount</label>
                  <input type="number" placeholder="999" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Max Discount</label>
                  <input type="number" placeholder="500" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Valid From</label>
                  <input type="date" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-black mb-1.5">Valid To</label>
                  <input type="date" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Cancel</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Create Coupon</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Coupons;
