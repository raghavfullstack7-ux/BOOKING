import React, { useEffect } from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  useEffect(() => {
    const els = document.querySelectorAll('.fade-up');
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.12 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });

  return (
    <div className="bg-brand-soft min-h-screen">
      <div className="bg-white border-b border-brand-border py-20 fade-up">
        <div className="max-w-content mx-auto px-6 text-center">
          <h1 className="font-display text-5xl font-bold text-brand-black mb-4">Travel Journal</h1>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            Inspiring stories, helpful guides, and insider tips from our community of global explorers.
          </p>
        </div>
      </div>

      <div className="max-w-content mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { tag: "Guide", title: "10 Hidden Gems in Kyoto You Must Visit", author: "Sarah Lee", date: "Apr 12, 2024", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800" },
            { tag: "Food", title: "A Culinary Tour of Italy's Amalfi Coast", author: "Marco Rossi", date: "Apr 08, 2024", img: "https://images.unsplash.com/photo-1542314831-c6a4d14d8373?w=800" },
            { tag: "Adventure", title: "Hiking the Inca Trail: Everything You Need to Know", author: "Ben Taylor", date: "Mar 30, 2024", img: "https://images.unsplash.com/photo-1512343879784-a95e0c52187b?w=800" },
            { tag: "Culture", title: "Experiencing the Lantern Festival in Thailand", author: "Priya Patel", date: "Mar 15, 2024", img: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800" },
            { tag: "Tips", title: "How to Pack for a 2-Week Trip in a Carry-On", author: "Emma Davis", date: "Mar 02, 2024", img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" },
            { tag: "Luxury", title: "Top 5 Overwater Bungalows in the Maldives", author: "James Wilson", date: "Feb 28, 2024", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800" }
          ].map((post, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card border border-brand-border hover:shadow-hover hover:-translate-y-1 transition-all duration-300 group fade-up">
              <div className="relative h-60 overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-2xs font-bold uppercase tracking-wide text-brand-black rounded-pill">
                  {post.tag}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-brand-muted mb-3">
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-brand-black mb-4 leading-tight group-hover:text-brand-muted transition-colors">
                  {post.title}
                </h2>
                <button className="text-brand-black font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
