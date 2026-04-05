import React, { useState } from 'react';
import { Search, Eye, Edit, Trash2, ChevronLeft, ChevronRight, User, Mail, Phone, MapPin, Calendar } from 'lucide-react';

const users = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210', location: 'Delhi', joinedDate: '2024-01-15', bookings: 12, totalSpent: '₹1,45,000', status: 'Active', type: 'Premium' },
  { id: 2, name: 'Priya Patel', email: 'priya@example.com', phone: '+91 87654 32109', location: 'Mumbai', joinedDate: '2024-02-20', bookings: 8, totalSpent: '₹89,500', status: 'Active', type: 'Standard' },
  { id: 3, name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 76543 21098', location: 'Bangalore', joinedDate: '2023-11-05', bookings: 25, totalSpent: '₹2,85,000', status: 'Active', type: 'Gold' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 65432 10987', location: 'Jaipur', joinedDate: '2024-03-01', bookings: 3, totalSpent: '₹28,000', status: 'Active', type: 'Standard' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 54321 09876', location: 'Pune', joinedDate: '2023-08-12', bookings: 18, totalSpent: '₹1,75,000', status: 'Inactive', type: 'Premium' },
  { id: 6, name: 'Neha Kapoor', email: 'neha@example.com', phone: '+91 43210 98765', location: 'Chennai', joinedDate: '2024-01-28', bookings: 6, totalSpent: '₹65,000', status: 'Active', type: 'Standard' },
];

const UsersList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Active: 'bg-green-100 text-green-700', Inactive: 'bg-gray-100 text-gray-700' };
  const typeColors = { Standard: 'bg-gray-100 text-gray-700', Premium: 'bg-purple-100 text-purple-700', Gold: 'bg-yellow-100 text-yellow-700' };

  const filtered = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || u.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input type="text" placeholder="Search by name or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
        </div>
        <div className="flex gap-3">
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Types</option>
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
            <option value="Gold">Gold</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Total Users</p>
          <p className="text-2xl font-bold text-brand-black">1,234</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Active</p>
          <p className="text-2xl font-bold text-green-600">1,089</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">New (30d)</p>
          <p className="text-2xl font-bold text-brand-black">156</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card">
          <p className="text-sm text-brand-muted">Premium</p>
          <p className="text-2xl font-bold text-purple-600">342</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">User</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Contact</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Location</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Bookings</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Total Spent</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Type</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((user) => (
                <tr key={user.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center font-medium">{user.name[0]}</div>
                      <div>
                        <p className="text-sm font-medium text-brand-black">{user.name}</p>
                        <p className="text-xs text-brand-muted">Joined {user.joinedDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-brand-black">{user.email}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted flex items-center gap-1"><MapPin size={14} />{user.location}</td>
                  <td className="py-4 px-2 text-sm font-medium text-brand-black">{user.bookings}</td>
                  <td className="py-4 px-2 text-sm font-semibold text-brand-black">{user.totalSpent}</td>
                  <td className="py-4 px-2"><span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${typeColors[user.type]}`}>{user.type}</span></td>
                  <td className="py-4 px-2"><span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[user.status]}`}>{user.status}</span></td>
                  <td className="py-4 px-2">
                    <div className="flex gap-1">
                      <button onClick={() => setSelectedUser(user)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Eye size={16} className="text-brand-muted" /></button>
                      <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Edit size={16} className="text-brand-muted" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} users</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedUser(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">User Details</h3>
              <button onClick={() => setSelectedUser(null)} className="p-2 hover:bg-brand-soft rounded-full"><Trash2 size={20} /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-brand-black text-white flex items-center justify-center text-xl font-bold">{selectedUser.name[0]}</div>
                <div>
                  <h4 className="font-display text-lg font-bold text-brand-black">{selectedUser.name}</h4>
                  <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium mt-1 ${typeColors[selectedUser.type]}`}>{selectedUser.type} Member</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm"><Mail size={16} className="text-brand-muted" />{selectedUser.email}</div>
                <div className="flex items-center gap-2 text-sm"><Phone size={16} className="text-brand-muted" />{selectedUser.phone}</div>
                <div className="flex items-center gap-2 text-sm"><MapPin size={16} className="text-brand-muted" />{selectedUser.location}</div>
                <div className="flex items-center gap-2 text-sm"><Calendar size={16} className="text-brand-muted" />Joined {selectedUser.joinedDate}</div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Total Bookings</p><p className="text-sm font-bold text-brand-black">{selectedUser.bookings}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Total Spent</p><p className="text-sm font-bold text-green-600">{selectedUser.totalSpent}</p></div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedUser(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Edit User</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;
