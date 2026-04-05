import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, Calendar, User, 
  Share2, Bookmark, 
  Loader2, ChevronLeft, ChevronRight, Hash
} from 'lucide-react';
import api from '../../utils/api';
import Button from '../../components/common/Button';

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/posts/${slug}`);
      if (res.data.success) {
        setPost(res.data.post);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50/50">
        <Loader2 className="animate-spin text-gray-300 mb-4" size={40} />
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Loading story...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-50/50">
        <h2 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tighter">Story Not Found</h2>
        <Button onClick={() => navigate('/blog')}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24 text-gray-900">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/blog')}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-gray-400 hover:text-black transition-all mb-12 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to Stories
        </button>

        <article className="bg-white rounded-[3rem] overflow-hidden shadow-sm border border-gray-100">
          <div className="h-[32rem] relative">
            <img src={post.image || "https://picsum.photos/seed/travel/1200/800"} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute bottom-12 left-12 right-12 text-white">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-blue-600 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl border border-blue-400 shadow-xl">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-300">
                  <Calendar size={12} /> {new Date(post.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none uppercase">{post.title}</h1>
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-xs font-black uppercase">
                   {post.author[0]}
                 </div>
                 <p className="text-[10px] font-black uppercase tracking-widest">{post.author}</p>
              </div>
            </div>
          </div>

          <div className="p-12 md:p-20 relative">
             {/* Sidebar Actions */}
             <div className="hidden lg:flex flex-col gap-4 absolute -left-16 top-20">
                <button className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 hover:text-black transition-all" title="Bookmark"><Bookmark size={20} /></button>
                <button className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 hover:text-blue-400 transition-all" title="Share"><Share2 size={20} /></button>
                <button className="p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-gray-400 hover:text-blue-600 transition-all" title="Share"><Share2 size={20} /></button>
             </div>

             <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-headings:uppercase prose-p:text-gray-600 prose-p:leading-relaxed prose-p:italic prose-p:font-medium">
               {post.content.split('\n').map((para, i) => (
                 <p key={i} className="mb-6">{para}</p>
               ))}
             </div>

             <div className="mt-16 pt-12 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-wrap gap-2">
                   {['Adventure', 'Lifestyle', 'Wanderlust'].map(tag => (
                     <span key={tag} className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-gray-400 px-4 py-2 rounded-xl bg-gray-50">
                        <Hash size={10} /> {tag}
                     </span>
                   ))}
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[9px] font-black uppercase tracking-widest text-gray-300">Share this story</span>
                  <div className="flex gap-2">
                     <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-all"><Share2 size={16} /></button>
                     <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-all"><Share2 size={16} /></button>
                  </div>
                </div>
             </div>
          </div>
        </article>

        {/* Next Post / Previous Post Navigation */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
           <Link to="/blog" className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-6 group">
              <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300 group-hover:bg-black group-hover:text-white transition-all">
                <ChevronLeft size={24} />
              </div>
              <div>
                <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Previous Story</p>
                <h4 className="text-sm font-black uppercase tracking-tight line-clamp-1">Explore all travel guides</h4>
              </div>
           </Link>
           <button className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group cursor-not-allowed opacity-50">
              <div className="flex items-center gap-6 text-right w-full">
                <div className="flex-1">
                  <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Next Story</p>
                  <h4 className="text-sm font-black uppercase tracking-tight line-clamp-1">Coming Soon...</h4>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300">
                  <ChevronRight size={24} />
                </div>
              </div>
           </button>
        </div>
      </div>
    </div>
  );
}
