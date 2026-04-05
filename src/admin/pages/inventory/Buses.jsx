import React, { useState } from 'react';
import { Search, Plus, Eye, Edit, Trash2, ChevronLeft, ChevronRight, Bus as BusIcon, MapPin, Clock, Star } from 'lucide-react';

const buses = [
  { id: 1, name: 'Volvo AC Sleeper', operator: 'TravelEase Express', from: 'Delhi', to: 'Jaipur', departure: '09:00 AM', arrival: '02:00 PM', duration: '5h', rating: 4.5, seats: 36, type: 'AC Sleeper', status: 'Active', price: '₹1,200' },
  { id: 2, name: 'Mercedes Luxury', operator: 'Royal Travels', from: 'Mumbai', to: 'Pune', departure: '07:00 AM', arrival: '11:00 AM', duration: '4h', rating: 4.8, seats: 24, type: 'Luxury', status: 'Active', price: '₹1,800' },
  { id: 3, name: 'Scania AC Seater', operator: 'Shrinath Travel', from: 'Bangalore', to: 'Chennai', departure: '06:00 AM', arrival: '12:00 PM', duration: '6h', rating: 4.3, seats: 44, type: 'AC Seater', status: 'Active', price: '₹900' },
  { id: 4, name: 'Volvo Non-AC', operator: 'Kaveri Express', from: 'Hyderabad', to: 'Bangalore', departure: '10:00 PM', arrival: '06:00 AM', duration: '8h', rating: 4.1, seats: 40, type: 'Non-AC Sleeper', status: 'Inactive', price: '₹700' },
  { id: 5, name: 'Mini Bus', operator: 'City Connect', from: 'Pune', to: 'Mumbai', departure: '08:00 AM', arrival: '11:00 AM', duration: '3h', rating: 4.6, seats: 18, type: 'AC Seater', status: 'Active', price: '₹500' },
];

const Buses = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selectedBus, setSelectedBus] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Active: 'bg-green-100 text-green-700', Inactive: 'bg-gray-100 text-gray-700' };

  const filtered = buses.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.operator.toLowerCase().includes(searchTerm.toLowerCase()) || b.from.toLowerCase().includes(searchTerm.toLowerCase()) || b.to.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || b.status === statusFilter;
    const matchesType = typeFilter === 'All' || b.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input
            type="text"
            placeholder="Search buses, operators, routes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10"
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Types</option>
            <option value="AC Sleeper">AC Sleeper</option>
            <option value="AC Seater">AC Seater</option>
            <option value="Non-AC Sleeper">Non-AC Sleeper</option>
            <option value="Luxury">Luxury</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">
            <Plus size={16} /> Add Bus
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Bus Name</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Route</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Timing</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Type</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Rating</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Price</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((bus) => (
                <tr key={bus.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6">
                    <div>
                      <p className="text-sm font-medium text-brand-black">{bus.name}</p>
                      <p className="text-xs text-brand-muted">{bus.operator}</p>
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-1 text-sm text-brand-black">
                      <MapPin size={14} className="text-brand-muted" />
                      {bus.from} → {bus.to}
                    </div>
                  </td>
                  <td className="py-4 px-2">
                    <div className="text-sm">
                      <p className="text-brand-black">{bus.departure}</p>
                      <p className="text-xs text-brand-muted flex items-center gap-1"><Clock size={10} /> {bus.duration}</p>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-brand-black">{bus.type}</td>
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-brand-black">{bus.rating}</span>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm font-semibold text-brand-black">{bus.price}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[bus.status]}`}>{bus.status}</span>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex gap-1">
                      <button onClick={() => setSelectedBus(bus)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Eye size={16} className="text-brand-muted" /></button>
                      <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} buses</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedBus && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedBus(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">Bus Details</h3>
              <button onClick={() => setSelectedBus(null)} className="p-2 hover:bg-brand-soft rounded-full"><Trash2 size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center"><BusIcon size={24} className="text-blue-600" /></div>
                <div>
                  <h4 className="font-display text-lg font-bold text-brand-black">{selectedBus.name}</h4>
                  <p className="text-sm text-brand-muted">{selectedBus.operator}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Route</p><p className="text-sm font-medium text-brand-black">{selectedBus.from} → {selectedBus.to}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Type</p><p className="text-sm font-medium text-brand-black">{selectedBus.type}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Departure</p><p className="text-sm font-medium text-brand-black">{selectedBus.departure}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Arrival</p><p className="text-sm font-medium text-brand-black">{selectedBus.arrival}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Duration</p><p className="text-sm font-medium text-brand-black">{selectedBus.duration}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Seats</p><p className="text-sm font-medium text-brand-black">{selectedBus.seats}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Rating</p><div className="flex items-center gap-1"><Star size={14} className="text-yellow-500 fill-yellow-500" /><span className="text-sm font-medium text-brand-black">{selectedBus.rating}</span></div></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Price</p><p className="text-sm font-semibold text-green-600">{selectedBus.price}</p></div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedBus(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Edit Bus</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Buses;
