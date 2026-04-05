import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Building2, Bed, IndianRupee } from 'lucide-react';

const rooms = [
  { id: 1, hotelId: 1, hotelName: 'Taj Palace', type: 'Deluxe', capacity: 2, price: 8500, quantity: 15, available: 12, status: 'Active' },
  { id: 2, hotelId: 1, hotelName: 'Taj Palace', type: 'Premium', capacity: 2, price: 12000, quantity: 10, available: 8, status: 'Active' },
  { id: 3, hotelId: 1, hotelName: 'Taj Palace', type: 'Suite', capacity: 4, price: 25000, quantity: 5, available: 3, status: 'Active' },
  { id: 4, hotelId: 2, hotelName: 'Marriott Suites', type: 'Standard', capacity: 2, price: 6500, quantity: 20, available: 15, status: 'Active' },
  { id: 5, hotelId: 2, hotelName: 'Marriott Suites', type: 'Executive', capacity: 2, price: 9500, quantity: 12, available: 9, status: 'Active' },
  { id: 6, hotelId: 3, hotelName: 'The Leela Palace', type: 'Royal Suite', capacity: 4, price: 35000, quantity: 8, available: 5, status: 'Active' },
  { id: 7, hotelId: 4, hotelName: 'ITC Grand Bharat', type: 'Villa', capacity: 6, price: 45000, quantity: 4, available: 2, status: 'Inactive' },
];

const Rooms = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hotelFilter, setHotelFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const hotels = [...new Set(rooms.map(r => r.hotelName))];
  const statusColors = { Active: 'bg-green-100 text-green-700', Inactive: 'bg-gray-100 text-gray-700' };

  const filtered = rooms.filter(r => {
    const matchesSearch = r.type.toLowerCase().includes(searchTerm.toLowerCase()) || r.hotelName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesHotel = hotelFilter === 'All' || r.hotelName === hotelFilter;
    return matchesSearch && matchesHotel;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input type="text" placeholder="Search rooms by type or hotel..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
        </div>
        <div className="flex gap-3">
          <select value={hotelFilter} onChange={(e) => setHotelFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Hotels</option>
            {hotels.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors"><Plus size={16} /> Add Room</button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Room Type</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Hotel</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Capacity</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Price/night</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Availability</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((room) => (
                <tr key={room.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center"><Bed size={18} className="text-purple-600" /></div>
                      <span className="text-sm font-medium text-brand-black">{room.type}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-brand-black">{room.hotelName}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{room.capacity} Guest{room.capacity > 1 ? 's' : ''}</td>
                  <td className="py-4 px-2 text-sm font-semibold text-brand-black flex items-center gap-1"><IndianRupee size={14} />{room.price.toLocaleString()}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{room.available}/{room.quantity}</td>
                  <td className="py-4 px-2"><span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[room.status]}`}>{room.status}</span></td>
                  <td className="py-4 px-2">
                    <div className="flex gap-1">
                      <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} className="text-red-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} rooms</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rooms;
