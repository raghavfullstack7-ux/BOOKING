import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Eye, X, MessageSquare, Clock, AlertCircle, CheckCircle, Mail, Phone } from 'lucide-react';

const tickets = [
  { id: 'TKT001234', subject: 'Booking not confirmed but amount deducted', description: 'I booked flight BK001234 but received no confirmation email. However, the amount was deducted from my account.', email: 'rahul@example.com', phone: '+91 98765 43210', category: 'Payment Issue', priority: 'High', status: 'Open', createdAt: '2024-03-15 10:30 AM', assignedTo: 'Support Team A' },
  { id: 'TKT001235', subject: 'Refund not received after cancellation', description: 'I cancelled my booking 5 days ago but the refund has not been processed yet. Please check.', email: 'priya@example.com', phone: '+91 87654 32109', category: 'Refund', priority: 'Medium', status: 'In Progress', createdAt: '2024-03-14 02:15 PM', assignedTo: 'Finance Team' },
  { id: 'TKT001236', subject: 'Want to change travel date', description: 'Need to change my travel date from March 20 to March 25 for my flight booking.', email: 'amit@example.com', phone: '+91 76543 21098', category: 'Modification', priority: 'Low', status: 'Resolved', createdAt: '2024-03-13 09:00 AM', assignedTo: 'Support Team B' },
  { id: 'TKT001237', subject: 'Hotel booking shows wrong location', description: 'The hotel I booked appears to be in a different location than shown on the website.', email: 'sneha@example.com', phone: '+91 65432 10987', category: 'Content Issue', priority: 'Medium', status: 'Open', createdAt: '2024-03-12 04:45 PM', assignedTo: '-' },
  { id: 'TKT001238', subject: 'Bus seat not available', description: 'The bus seat I selected during booking was shown as available but payment failed due to seat being already taken.', email: 'vikram@example.com', phone: '+91 54321 09876', category: 'Booking Issue', priority: 'High', status: 'In Progress', createdAt: '2024-03-11 11:20 AM', assignedTo: 'Support Team A' },
];

const Tickets = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusConfig = {
    Open: { color: 'bg-red-100 text-red-700', icon: AlertCircle },
    'In Progress': { color: 'bg-yellow-100 text-yellow-700', icon: Clock },
    Resolved: { color: 'bg-green-100 text-green-700', icon: CheckCircle },
  };

  const priorityColors = { High: 'bg-red-100 text-red-700', Medium: 'bg-yellow-100 text-yellow-700', Low: 'bg-green-100 text-green-700' };

  const filtered = tickets.filter(t => {
    const matchesSearch = t.id.toLowerCase().includes(searchTerm.toLowerCase()) || t.subject.toLowerCase().includes(searchTerm.toLowerCase()) || t.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stats = {
    open: tickets.filter(t => t.status === 'Open').length,
    inProgress: tickets.filter(t => t.status === 'In Progress').length,
    resolved: tickets.filter(t => t.status === 'Resolved').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
            <AlertCircle size={24} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm text-brand-muted">Open Tickets</p>
            <p className="text-2xl font-bold text-red-600">{stats.open}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
            <Clock size={24} className="text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-brand-muted">In Progress</p>
            <p className="text-2xl font-bold text-yellow-600">{stats.inProgress}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
            <CheckCircle size={24} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-brand-muted">Resolved</p>
            <p className="text-2xl font-bold text-green-600">{stats.resolved}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
            <input type="text" placeholder="Search by ticket ID, subject or email..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
            <option value="All">All Priority</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="divide-y divide-brand-border">
          {paginatedData.map((ticket) => {
            const StatusIcon = statusConfig[ticket.status].icon;
            return (
              <div key={ticket.id} className="p-5 hover:bg-brand-soft/30 transition-colors cursor-pointer" onClick={() => setSelectedTicket(ticket)}>
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${statusConfig[ticket.status].color}`}>
                    <MessageSquare size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-brand-black">{ticket.id}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${priorityColors[ticket.priority]}`}>{ticket.priority}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${statusConfig[ticket.status].color}`}>
                        <StatusIcon size={10} /> {ticket.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-medium text-brand-black mb-1 truncate">{ticket.subject}</h3>
                    <p className="text-xs text-brand-muted line-clamp-1">{ticket.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-brand-muted">
                      <span className="flex items-center gap-1"><Mail size={12} />{ticket.email}</span>
                      <span>{ticket.createdAt}</span>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-brand-soft rounded-lg transition-colors" onClick={(e) => { e.stopPropagation(); setSelectedTicket(ticket); }}>
                    <Eye size={16} className="text-brand-muted" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between px-6 py-4 border-t border-brand-border">
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} tickets</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTicket(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-brand-black">{selectedTicket.id}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${priorityColors[selectedTicket.priority]}`}>{selectedTicket.priority}</span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${statusConfig[selectedTicket.status].color}`}>
                  {selectedTicket.status}
                </span>
              </div>
              <button onClick={() => setSelectedTicket(null)} className="p-2 hover:bg-brand-soft rounded-full"><X size={20} /></button>
            </div>
            <div className="p-6">
              <h3 className="font-display text-lg font-bold text-brand-black mb-2">{selectedTicket.subject}</h3>
              <p className="text-sm text-brand-muted mb-4">{selectedTicket.description}</p>
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-brand-border">
                <div className="flex items-center gap-2 text-sm"><Mail size={16} className="text-brand-muted" />{selectedTicket.email}</div>
                <div className="flex items-center gap-2 text-sm"><Phone size={16} className="text-brand-muted" />{selectedTicket.phone}</div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Category</p><p className="text-sm font-medium text-brand-black">{selectedTicket.category}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Assigned To</p><p className="text-sm font-medium text-brand-black">{selectedTicket.assignedTo}</p></div>
                <div><p className="text-xs text-brand-muted uppercase tracking-wider mb-1">Created</p><p className="text-sm font-medium text-brand-black">{selectedTicket.createdAt}</p></div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-brand-black mb-2">Update Status</label>
                <select className="w-full px-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10 bg-white">
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedTicket(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Update Ticket</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tickets;
