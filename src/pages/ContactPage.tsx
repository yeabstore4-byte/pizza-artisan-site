import React from 'react';
import { useApp } from '../context/AppContext';
import { Phone, Mail, MapPin, Clock, Instagram } from 'lucide-react';

const TikTokIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export const Contact = () => {
  const { businessInfo } = useApp();

  return (
    <div className="py-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-amber-500 font-bold uppercase tracking-widest text-sm">Find Us</span>
            <h2 className="text-5xl font-bold text-white mt-4 mb-8">Get in Touch</h2>
            <p className="text-gray-400 text-lg mb-12">
              Experience the finest dining in Addis at square pizza_et. We're located in the vibrant neighborhood of Bisrate Gabriel, ready to serve you the best pizza and burgers.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Our Address</h4>
                  <p className="text-gray-400">{businessInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Phone Number</h4>
                  <a 
                    href={`tel:${businessInfo.phone}`} 
                    className="text-gray-400 hover:text-amber-500 transition-colors text-xl font-medium"
                  >
                    {businessInfo.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Opening Hours</h4>
                  <p className="text-gray-400">{businessInfo.openingHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-amber-600/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <Instagram size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Follow Us</h4>
                  <div className="flex items-center gap-4 mt-2">
                    <a 
                      href="https://www.instagram.com/squarepizza_et/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-1.5"
                    >
                      Instagram
                    </a>
                    <span className="text-zinc-800">|</span>
                    <a 
                      href="https://www.tiktok.com/@squarepizza_et" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-400 hover:text-amber-500 transition-colors flex items-center gap-1.5"
                    >
                      <TikTokIcon size={16} />
                      TikTok
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 p-12 rounded-[3rem] border border-white/5">
            <h3 className="text-2xl font-bold text-white mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-500 px-1">Full Name</label>
                  <input className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-500 px-1">Email</label>
                  <input className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-500 px-1">Message</label>
                <textarea rows={6} className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-amber-500 transition-all" />
              </div>
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-amber-600/20 active:scale-[0.98]">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};