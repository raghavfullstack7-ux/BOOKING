import React, { useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Building2, MapPin, Star, Phone } from 'lucide-react';

const hotels = [
  { id: 1, name: 'Taj Palace', location: 'Delhi', address: '2, Sardar Patel Marg, Diplomatic Enclave', contact: '+91 11 4567 8900', rating: 4.8, rooms: 45, status: 'Active', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400' },
  { id: 2, name: 'Marriott Suites', location: 'Mumbai', address: 'C-56, Business Bay, Bandra Kurla Complex', contact: '+91 22 6789 0123', rating: 4.6, rooms: 38, status: 'Active', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400' },
  { id: 3, name: 'The Leela Palace', location: 'Bangalore', address: '23, Old Airport Road, Kodihalli', contact: '+91 80 2345 6789', rating: 4.9, rooms: 52, status: 'Active', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400' },
  { id: 4, name: 'ITC Grand Bharat', location: 'Gurugram', address: 'NH-8, Sector 74A, Vatropolis', contact: '+91 124 456 7890', rating: 4.7, rooms: 65, status: 'Inactive', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400' },
  { id: 5, name: 'Ritz-Carlton', location: 'Jaipur', address: 'ITDC, Jawahar Kala Kendra, Rambagh', contact: '+91 141 456 7890', rating: 4.8, rooms: 32, status: 'Active', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400' },
];

const Hotels = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = {
    Active: 'bg-green-100 text-green-700',
    Inactive: 'bg-gray-100 text-gray-700',
  };

  const filtered = hotels.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(searchTerm.toLowerCase()) || h.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || h.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            type="text"
            placeholder="Search hotels by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 w-80"
          />
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <a href="/admin/hotels/add" className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
            <Plus size={16} />
            Add Hotel
          </a>
        </div>
      </div>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {paginatedData.map((hotel) => (
          <div key={hotel.id} className="bg-white rounded-xl shadow-card overflow-hidden hover:shadow-hover transition-shadow">
            <div className="flex">
              <div className="w-40 h-32 bg-gray-200 flex-shrink-0">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-brand-black">{hotel.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-brand-muted">
                      <MapPin size={14} />
                      {hotel.location}
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[hotel.status]}`}>
                    {hotel.status}
                  </span>
                </div>
                <p className="text-xs text-brand-muted mb-3 line-clamp-2">{hotel.address}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-brand-black">{hotel.rating}</span>
                    </div>
                    <span className="text-sm text-brand-muted">{hotel.rooms} rooms</span>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => setSelectedHotel(hotel)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors">
                      <Eye size={16} className="text-brand-muted" />
                    </button>
                    <a href={`/admin/hotels/${hotel.id}/edit`} className="p-2 hover:bg-brand-soft rounded-lg transition-colors">
                      <Edit size={16} className="text-brand-muted" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-card">
        <p className="text-sm text-brand-muted">
          Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} hotels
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

      {/* Detail Modal */}
      {selectedHotel && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedHotel(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="relative h-48 bg-gray-200">
              <img src={selectedHotel.image} alt={selectedHotel.name} className="w-full h-full object-cover" />
              <button onClick={() => setSelectedHotel(null)} className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white">
                <Trash2 size={20} className="text-red-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-brand-black">{selectedHotel.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-brand-muted mt-1">
                    <MapPin size={14} />
                    {selectedHotel.location}
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[selectedHotel.status]}`}>
                  {selectedHotel.status}
                </span>
              </div>
              <p className="text-sm text-brand-muted mb-4">{selectedHotel.address}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-medium text-brand-black">{selectedHotel.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 size={16} className="text-brand-muted" />
                  <span className="text-brand-black">{selectedHotel.rooms} rooms</span>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <Phone size={16} className="text-brand-muted" />
                  <span className="text-brand-black">{selectedHotel.contact}</span>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedHotel(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">
                Close
              </button>
              <a href={`/admin/hotels/${selectedHotel.id}/edit`} className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
                Edit Hotel
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Hotels;
