import { 
  Users, Globe, Shield, Heart, 
  MapPin, Award, Rocket, CheckCircle2 
} from 'lucide-react';
import Button from '../../components/common/Button';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 pt-24 text-gray-900 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h1 className="text-6xl font-black tracking-tighter mb-8 leading-none uppercase">
               The World is <span className="text-blue-600">Yours</span> to Explore
            </h1>
            <p className="text-sm font-extrabold text-gray-400 uppercase tracking-widest leading-loose mb-10 italic">
              At Travelsaathi, we believe travel is more than just reaching a destination. It's about the stories you tell, the people you meet, and the memories that stay with you forever.
            </p>
            <div className="flex gap-4">
              <div className="flex-1 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm">
                 <p className="text-3xl font-black text-gray-900 mb-1 leading-none tracking-tighter uppercase">10M+</p>
                 <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Happy Explorers</p>
              </div>
              <div className="flex-1 p-6 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm">
                 <p className="text-3xl font-black text-gray-900 mb-1 leading-none tracking-tighter uppercase">150+</p>
                 <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Destinations</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-blue-100 blur-3xl opacity-30 animate-pulse -z-10" />
             <div className="grid grid-cols-2 gap-4">
                <img src="https://picsum.photos/seed/travel7/400/600" className="w-full h-80 object-cover rounded-[3rem] shadow-2xl skew-y-3" alt="Travel" />
                <img src="https://picsum.photos/seed/travel8/400/600" className="w-full h-80 object-cover rounded-[3rem] shadow-2xl -translate-y-12" alt="Landscape" />
             </div>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="bg-black rounded-[4rem] p-12 md:p-24 text-white mb-32 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-3xl rounded-full animate-pulse" />
           <div className="relative z-10 max-w-3xl">
              <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-blue-500 mb-8 border-l-4 border-blue-600 pl-4">Our Vision</h2>
              <p className="text-2xl md:text-4xl font-extrabold italic leading-tight text-gray-200">
                To democratize travel by making it <span className="text-blue-400">effortless, affordable, and deeply personal</span> for every human being on the planet.
              </p>
           </div>
        </div>

        {/* Values */}
        <div className="mb-32">
          <div className="text-center mb-20">
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">Core Values</h2>
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest italic">The compass that guides every step of our journey</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield size={32} />, title: 'Trust First', desc: 'Secure payments and reliable service are at the heart of everything we build.' },
              { icon: <Heart size={32} />, title: 'User Obsessed', desc: 'Every feature is designed with the traveler’s comfort and joy in mind.' },
              { icon: <Globe size={32} />, title: 'Sustainability', desc: 'Promoting eco-friendly travel and supporting local communities worldwide.' },
              { icon: <Award size={32} />, title: 'Excellence', desc: 'Striving for best-in-class performance and content quality.' }
            ].map((v, i) => (
              <div key={i} className="p-10 bg-white border border-gray-50 rounded-[3rem] hover:shadow-2xl transition-all hover:bg-gray-50 group">
                <div className="text-blue-600 mb-8 group-hover:scale-110 transition-transform origin-left">{v.icon}</div>
                <h3 className="text-sm font-black uppercase tracking-[0.15em] text-gray-900 mb-4">{v.title}</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-loose italic">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features / Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
           <div className="order-2 lg:order-1">
              <img src="https://picsum.photos/seed/travel9/800/1000" className="w-full h-[40rem] object-cover rounded-[4rem] shadow-2xl border-8 border-gray-50" alt="Support" />
           </div>
           <div className="order-1 lg:order-2">
              <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-4 italic">The Travelsaathi Edge</h2>
              <h3 className="text-4xl font-black tracking-tighter mb-10 leading-none uppercase">Experience <span className="text-blue-600">Intelligence</span> in Motion</h3>
              
              <div className="space-y-8">
                 {[
                   { title: 'Best Price Guarantee', body: 'We leverage AI to scan thousands of providers to bring you the lowest fares.' },
                   { title: '24/7 Concierge Support', body: 'Human experts available via chat or call at any time, in any time zone.' },
                   { title: 'Seamless Integration', body: 'Manage flights, hotels, and more in one unified dashboard.' }
                 ].map((feat, i) => (
                   <div key={i} className="flex gap-6">
                      <div className="shrink-0 w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner">
                        <CheckCircle2 size={24} />
                      </div>
                      <div>
                         <h4 className="text-sm font-black uppercase tracking-widest text-gray-900 mb-2">{feat.title}</h4>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-loose italic">{feat.body}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Call to Action */}
        <div className="text-center py-32 bg-gray-50 rounded-[4rem] relative overflow-hidden">
           <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none text-gray-400"><Rocket size={200} /></div>
           <h2 className="text-4xl font-black tracking-tight mb-8 leading-none uppercase">Ready to write <span className="text-blue-600">Your Story?</span></h2>
           <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-12 italic">The journey of a thousand miles begins with a single click.</p>
           <Button size="lg" className="bg-black text-white font-black uppercase tracking-widest text-[10px] py-6 px-16 rounded-[1.5rem] hover:bg-gray-900 shadow-2xl transition-all">Join the community</Button>
        </div>
      </div>
    </div>
  );
}
