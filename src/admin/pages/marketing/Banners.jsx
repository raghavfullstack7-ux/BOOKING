import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Image, Eye, X } from 'lucide-react';

const banners = [
  { id: 1, title: 'Summer Sale - Up to 50% Off', subtitle: 'Book flights and hotels before June 30', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800', link: '/offers', position: 'Home Hero', status: 'Active', clicks: 2345, impressions: 12000 },
  { id: 2, title: 'New Bus Routes Added', subtitle: 'Explore 50+ new destinations', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800', link: '/buses', position: 'Home Mid', status: 'Active', clicks: 1234, impressions: 8000 },
  { id: 3, title: 'Wallet Cashback Offer', subtitle: 'Get 10% cashback on first booking', image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800', link: '/wallet', position: 'Checkout', status: 'Active', clicks: 567, impressions: 5000 },
  { id: 4, title: 'Winter Special', subtitle: 'Warm destinations at cool prices', image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=800', link: '/offers', position: 'Home Hero', status: 'Scheduled', clicks: 0, impressions: 0 },
];

const Banners = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBanner, setSelectedBanner] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Active: 'bg-green-100 text-green-700', Scheduled: 'bg-yellow-100 text-yellow-700', Inactive: 'bg-gray-100 text-gray-700' };

  const filtered = banners.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchTerm.toLowerCase()) || b.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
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
          <input type="text" placeholder="Search banners..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
        </div>
        <div className="flex gap-3">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors"><Plus size={16} /> Add Banner</button>
        </div>
      </div>

      {/* Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Active Banners</p>
          <p className="text-2xl font-bold text-brand-black">3</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Total Clicks</p>
          <p className="text-2xl font-bold text-blue-600">4,146</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Avg. CTR</p>
          <p className="text-2xl font-bold text-green-600">4.2%</p>
        </div>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {paginatedData.map((banner) => (
          <div key={banner.id} className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-hover transition-shadow">
            <div className="relative h-40 bg-gray-200">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
              <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[banner.status]}`}>{banner.status}</span>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-black">{banner.title}</h3>
                  <p className="text-sm text-brand-muted">{banner.subtitle}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => setSelectedBanner(banner)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Eye size={16} className="text-brand-muted" /></button>
                  <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} className="text-red-500" /></button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-brand-border">
                <div className="flex gap-4">
                  <div><p className="text-xs text-brand-muted">Position</p><p className="text-sm font-medium text-brand-black">{banner.position}</p></div>
                  <div><p className="text-xs text-brand-muted">Clicks</p><p className="text-sm font-medium text-brand-black">{banner.clicks.toLocaleString()}</p></div>
                  <div><p className="text-xs text-brand-muted">CTR</p><p className="text-sm font-medium text-brand-black">{banner.impressions > 0 ? ((banner.clicks / banner.impressions) * 100).toFixed(1) : 0}%</p></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-card">
        <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} banners</p>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedBanner && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedBanner(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-modal overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="relative h-64 bg-gray-200">
              <img src={selectedBanner.image} alt={selectedBanner.title} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedBanner(null)} className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white"><X size={20} /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl font-bold text-brand-black">{selectedBanner.title}</h3>
                <span className={`px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[selectedBanner.status]}`}>{selectedBanner.status}</span>
              </div>
              <p className="text-sm text-brand-muted mb-4">{selectedBanner.subtitle}</p>
              <div className="grid grid-cols-4 gap-4">
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Position</p><p className="text-sm font-medium text-brand-black">{selectedBanner.position}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Impressions</p><p className="text-sm font-medium text-brand-black">{selectedBanner.impressions.toLocaleString()}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Clicks</p><p className="text-sm font-medium text-brand-black">{selectedBanner.clicks.toLocaleString()}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Link</p><p className="text-sm font-medium text-blue-600 truncate">{selectedBanner.link}</p></div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedBanner(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Edit Banner</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Banners;
