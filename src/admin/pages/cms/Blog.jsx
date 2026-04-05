import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, FileText, Eye, Calendar, User } from 'lucide-react';

const blogPosts = [
  { id: 1, title: 'Top 10 Travel Destinations for 2024', excerpt: 'Discover the most breathtaking places to visit this year...', author: 'TravelEase Team', date: '2024-03-10', status: 'Published', category: 'Travel', views: 12500 },
  { id: 2, title: 'How to Save Money on Your Next Flight', excerpt: 'Expert tips and tricks to get the best deals on airfare...', author: 'Rahul Sharma', date: '2024-03-08', status: 'Published', category: 'Tips', views: 8900 },
  { id: 3, title: 'The Ultimate Guide to Indian Railways', excerpt: 'Everything you need to know about train travel in India...', author: 'Priya Patel', date: '2024-03-05', status: 'Draft', category: 'Guide', views: 0 },
  { id: 4, title: 'Luxury Hotels Under ₹5000', excerpt: 'Experience premium hospitality without breaking the bank...', author: 'Amit Kumar', date: '2024-03-01', status: 'Published', category: 'Hotels', views: 6200 },
  { id: 5, title: 'Bus Travel Safety Tips', excerpt: 'Stay safe and comfortable on your next bus journey...', author: 'TravelEase Team', date: '2024-02-28', status: 'Scheduled', category: 'Tips', views: 0 },
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const statusColors = { Published: 'bg-green-100 text-green-700', Draft: 'bg-gray-100 text-gray-700', Scheduled: 'bg-yellow-100 text-yellow-700' };
  const categories = ['Travel', 'Tips', 'Guide', 'Hotels'];

  const filtered = blogPosts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="relative w-full lg:w-80">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted" />
          <input type="text" placeholder="Search blog posts..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2.5 border border-brand-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-black/10" />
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
            <option value="Scheduled">Scheduled</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors"><Plus size={16} /> Add Post</button>
        </div>
      </div>

      {/* Blog Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border bg-brand-soft">
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-6">Title</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Category</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Author</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Date</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Views</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Status</th>
                <th className="text-left text-xs font-medium text-brand-muted uppercase tracking-wider py-4 px-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((post) => (
                <tr key={post.id} className="border-b border-brand-border last:border-0 hover:bg-brand-soft/50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                        <FileText size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-brand-black">{post.title}</p>
                        <p className="text-xs text-brand-muted line-clamp-1">{post.excerpt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-2 text-sm text-brand-black">{post.category}</td>
                  <td className="py-4 px-2 text-sm text-brand-black">{post.author}</td>
                  <td className="py-4 px-2 text-sm text-brand-muted">{post.date}</td>
                  <td className="py-4 px-2 text-sm font-medium text-brand-black">{post.views > 0 ? post.views.toLocaleString() : '-'}</td>
                  <td className="py-4 px-2">
                    <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium ${statusColors[post.status]}`}>{post.status}</span>
                  </td>
                  <td className="py-4 px-2">
                    <div className="flex gap-1">
                      <button onClick={() => setSelectedPost(post)} className="p-2 hover:bg-brand-soft rounded-lg transition-colors"><Eye size={16} className="text-brand-muted" /></button>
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
          <p className="text-sm text-brand-muted">Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filtered.length)} of {filtered.length} posts</p>
          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronLeft size={16} /></button>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="p-2 border border-brand-border rounded-lg hover:bg-brand-soft disabled:opacity-50 disabled:cursor-not-allowed"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPost(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-modal" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-brand-border flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-brand-black">Blog Post</h3>
              <button onClick={() => setSelectedPost(null)} className="p-2 hover:bg-brand-soft rounded-full"><Trash2 size={20} /></button>
            </div>
            <div className="p-6">
              <span className={`inline-block px-2.5 py-1 rounded-pill text-xs font-medium mb-3 ${statusColors[selectedPost.status]}`}>{selectedPost.status}</span>
              <h4 className="font-display text-xl font-bold text-brand-black mb-2">{selectedPost.title}</h4>
              <p className="text-sm text-brand-muted mb-4">{selectedPost.excerpt}</p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-brand-border">
                <div className="flex items-center gap-2 text-sm text-brand-muted"><User size={14} />{selectedPost.author}</div>
                <div className="flex items-center gap-2 text-sm text-brand-muted"><Calendar size={14} />{selectedPost.date}</div>
                <div className="text-sm text-brand-muted">Views: {selectedPost.views.toLocaleString()}</div>
              </div>
            </div>
            <div className="p-6 border-t border-brand-border flex justify-end gap-3">
              <button onClick={() => setSelectedPost(null)} className="px-4 py-2 border border-brand-border rounded-lg text-sm font-medium hover:bg-brand-soft transition-colors">Close</button>
              <button className="px-4 py-2 bg-brand-black text-white rounded-lg text-sm font-medium hover:opacity-90 transition-colors">Edit Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
