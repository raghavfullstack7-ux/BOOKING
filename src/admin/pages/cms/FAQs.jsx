import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, HelpCircle, Eye, X } from 'lucide-react';

const faqs = [
  { id: 1, question: 'How do I book a flight on TravelEase?', answer: 'Simply enter your origin, destination, travel dates, and number of passengers on our homepage. Click Search to see available flights. Select your preferred flight, enter passenger details, and complete payment to confirm your booking.', category: 'Booking', status: 'Published' },
  { id: 2, question: 'Can I cancel or modify my booking?', answer: 'Yes, you can cancel or modify your booking from the My Bookings section. Please note that cancellation charges may apply depending on the timing and fare type. Refunds are processed within 5-7 business days.', category: 'Cancellations', status: 'Published' },
  { id: 3, question: 'What payment methods are accepted?', answer: 'We accept Credit Cards, Debit Cards, UPI, Net Banking, and TravelEase Wallet. All transactions are secure and encrypted.', category: 'Payments', status: 'Published' },
  { id: 4, question: 'How do I apply a coupon code?', answer: 'During the payment step, you will see a field to enter coupon codes. Enter your code and click Apply to see the discount reflected in your total.', category: 'Offers', status: 'Published' },
  { id: 5, question: 'Is my personal information secure?', answer: 'Absolutely. We use industry-standard encryption and follow strict data protection protocols. Your personal and payment information is never shared with third parties.', category: 'Security', status: 'Draft' },
];

const FAQs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const categories = ['Booking', 'Cancellations', 'Payments', 'Offers', 'Security'];
  const statusColors = { Published: 'bg-green-100 text-green-700', Draft: 'bg-gray-100 text-gray-700' };

  const filtered = faqs.filter(f => {
    const matchesSearch = f.question.toLowerCase().includes(searchTerm.toLowerCase()) || f.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || f.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input type="text" placeholder="Search FAQs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
          <button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors"><Plus size={16} /> Add FAQ</button>
        </div>
      </div>

      {/* FAQs List */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="divide-y divide-brand-border">
          {paginatedData.map((faq) => (
            <div key={faq.id} className="p-6 hover:bg-brand-soft/30 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-brand-soft text-brand-muted text-xs font-medium rounded">{faq.category}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColors[faq.status]}`}>{faq.status}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-brand-black mb-2">{faq.question}</h3>
                  <p className="text-sm text-brand-muted line-clamp-2">{faq.answer}</p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <button onClick={() => setSelectedFaq(faq)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Eye size={16} className="text-brand-muted" /></button>
                  <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} className="text-red-500" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-card">
        <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} FAQs</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* View Modal */}
      {selectedFaq && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedFaq(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">FAQ Details</h3>
              <button onClick={() => setSelectedFaq(null)} className="p-2 hover:bg-brand-soft rounded-full"><X size={20} /></button>
            </div>
            <div className="p-6">
              <div className="flex gap-2 mb-4">
                <span className="px-2 py-0.5 bg-brand-soft text-brand-muted text-xs font-medium rounded">{selectedFaq.category}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${statusColors[selectedFaq.status]}`}>{selectedFaq.status}</span>
              </div>
              <h4 className="font-display text-lg font-bold text-brand-black mb-3">{selectedFaq.question}</h4>
              <p className="text-sm text-brand-muted leading-relaxed">{selectedFaq.answer}</p>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedFaq(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Edit FAQ</button>
            </div>
          </div>
        </div>
      )}

      {/* Add FAQ Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">Add New FAQ</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-brand-soft rounded-full"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Category</label>
                <select className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Question *</label>
                <input type="text" placeholder="Enter the question" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Answer *</label>
                <textarea rows={4} placeholder="Enter the answer" className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-black mb-1.5">Status</label>
                <select className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Cancel</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Create FAQ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FAQs;
