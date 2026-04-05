import { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, 
  MessageSquare, Headset, Clock, Globe, 
  Share2, CheckCircle2 
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4 pt-24 text-gray-900">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="mb-20">
          <h1 className="text-6xl font-black tracking-tighter mb-4 leading-none uppercase">
             Let's <span className="text-blue-600">Connect</span>
          </h1>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] leading-loose italic max-w-xl underline decoration-blue-500/30 underline-offset-8">
            Experience 24/7 global support from our team of dedicated travel experts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="p-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 shadow-inner">
                    <Mail size={24} />
                  </div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Email Us</h3>
                  <p className="text-sm font-extrabold text-gray-900 uppercase tracking-tight">support@travelsaathi.com</p>
               </div>
               <div className="p-8 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center mb-6 shadow-inner">
                    <Phone size={24} />
                  </div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Call Us</h3>
                  <p className="text-sm font-extrabold text-gray-900 uppercase tracking-tight">+91 1800-444-999</p>
               </div>
            </div>

            <div className="p-10 bg-black rounded-[3rem] text-white overflow-hidden relative group">
               <div className="absolute inset-0 bg-blue-600/10 blur-3xl opacity-50 pointer-events-none" />
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-10">
                    <MapPin size={24} className="text-blue-500" />
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Headquarters</h3>
                      <p className="text-lg font-black tracking-tight leading-none mt-1">Mumbai, India</p>
                    </div>
                  </div>
                  <p className="text-[11px] font-bold text-gray-400 leading-loose uppercase tracking-[0.15em] mb-10">
                    Floor 22, Sunshine Business Park, Lower Parel, Mumbai 400013.
                  </p>
                  <Button variant="outline" className="w-full border-white/20 text-white text-[9px] font-black uppercase tracking-widest py-4 rounded-xl hover:bg-white/10">Get Directions</Button>
               </div>
            </div>

            <div className="flex items-center gap-4">
              <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">Follow our journeys</p>
              <div className="h-px flex-1 bg-gray-100" />
              <div className="flex gap-2">
                 {[Globe, Share2].map((Icon, i) => (
                   <button key={i} className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black hover:shadow-md transition-all shadow-sm">
                     <Icon size={16} />
                   </button>
                 ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-12 xl:col-span-7 bg-white border border-gray-100 rounded-[3rem] p-10 md:p-16 shadow-sm overflow-hidden relative">
             {submitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8 shadow-inner">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase">Message <span className="text-green-600">Launched!</span></h2>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-loose italic max-w-xs">Our experts are reviewing your request and will reach out within 45 minutes.</p>
                  <Button onClick={() => setSubmitted(false)} className="mt-12 bg-gray-100 text-gray-500 font-black uppercase tracking-widest text-[9px] px-10 py-4 rounded-xl hover:bg-black hover:text-white transition-all">Send Another</Button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-10 group">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Full Name</label>
                        <input required type="text" className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:bg-white focus:border-blue-500/30 transition-all shadow-inner" placeholder="E.G. Raghav Sharma" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Email Address</label>
                        <input required type="email" className="w-full bg-gray-50 border border-transparent rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:bg-white focus:border-blue-500/30 transition-all shadow-inner" placeholder="HELLO@YOURDOMAIN.COM" />
                     </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Inquiry Type</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                       {['Booking', 'Refund', 'Packages', 'Careers'].map(type => (
                         <label key={type} className="flex-1">
                            <input type="radio" name="subject" className="peer hidden" />
                            <div className="p-4 bg-gray-50 border border-transparent rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 text-center cursor-pointer peer-checked:bg-blue-600 peer-checked:text-white peer-checked:shadow-xl hover:bg-gray-100/80 transition-all whitespace-nowrap">
                              {type}
                            </div>
                         </label>
                       ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Your Message</label>
                     <textarea required rows={5} className="w-full bg-gray-50 border border-transparent rounded-[2rem] px-6 py-6 text-sm font-bold focus:outline-none focus:bg-white focus:border-blue-500/30 transition-all shadow-inner resize-none" placeholder="DESCRIBE YOUR REQUEST IN DETAIL..." />
                  </div>

                  <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">Typically replies in 45 mins</span>
                     </div>
                     <Button type="submit" className="bg-black text-white font-black uppercase tracking-widest text-[10px] px-12 py-5 rounded-2xl hover:bg-gray-900 shadow-2xl transition-all flex items-center gap-3">
                        Transmit Request <Send size={14} />
                     </Button>
                  </div>
               </form>
             )}
          </div>
        </div>

        {/* Global Support Card */}
        <div className="mt-24 bg-blue-600 rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 group">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
           <div className="relative z-10 max-w-xl">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4 leading-none">Emergency?</h2>
              <p className="text-sm font-extrabold text-blue-100/80 uppercase tracking-widest leading-loose mb-10 italic">
                Our global emergency response team is available 24/7 for urgent cancellation or medical evacuation and support.
              </p>
              <div className="flex gap-4">
                 <Button variant="outline" className="border-white/30 text-white font-black uppercase tracking-widest text-[9px] px-8 py-4 rounded-xl hover:bg-white/10 shadow-xl flex items-center gap-2">
                    <Headset size={16} /> Technical Help
                 </Button>
                 <Button variant="outline" className="border-white/30 text-white font-black uppercase tracking-widest text-[9px] px-8 py-4 rounded-xl hover:bg-white/10 shadow-xl flex items-center gap-2">
                    <MessageSquare size={16} /> Live Chat
                 </Button>
              </div>
           </div>
           
           <div className="flex-1 flex justify-center md:justify-end relative">
              <div className="w-56 h-56 rounded-full bg-white/10 backdrop-blur-3xl border border-white/20 flex flex-col items-center justify-center p-10 animate-bounce cursor-pointer group-hover:scale-105 transition-transform duration-500">
                 <Clock size={48} className="text-white mb-4" />
                 <p className="text-[9px] font-black uppercase tracking-widest text-center">Global Availability</p>
                 <p className="text-[8px] font-bold text-blue-200 uppercase tracking-[0.2em] mt-1 italic">24 / 7 / 365</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
