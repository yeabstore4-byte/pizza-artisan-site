import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin, Clock, Pizza, ShieldCheck, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Home: React.FC = () => {
  const { businessInfo, menuItems } = useApp();
  const featuredItems = menuItems.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={businessInfo.heroImageUrl}
            alt="Premium Pizzeria"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic leading-none">
              <span className="text-amber-500">{businessInfo.name.split(' ')[0]}</span> <br /> {businessInfo.name.split(' ').slice(1).join(' ')}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              {businessInfo.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/menu"
                className="group relative px-8 py-4 bg-amber-600 text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:pr-12"
              >
                <span className="relative z-10">Explore Visual Menu</span>
                <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
              <Link
                to="/gallery"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-bold text-lg transition-all"
              >
                View Gallery
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Quick Info */}
      <section className="py-12 bg-[#0A0A0A] border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-amber-500/20 p-3 rounded-full text-amber-500">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Location</h3>
                <p className="text-gray-400 text-sm">{businessInfo.address}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-amber-500/20 p-3 rounded-full text-amber-500">
                <Clock size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Open Hours</h3>
                <p className="text-gray-400 text-sm">{businessInfo.openingHours}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
              <div className="bg-amber-500/20 p-3 rounded-full text-amber-500">
                <ShieldCheck size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">Quality Guaranteed</h3>
                <p className="text-gray-400 text-sm">Finest local and imported ingredients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-[#0F0F0F]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-amber-500 font-bold tracking-widest uppercase mb-4">Our Specialties</h2>
              <h3 className="text-4xl md:text-5xl font-black leading-tight uppercase italic text-white">Taste the <br /> Extraordinary</h3>
            </div>
            <Link to="/menu" className="text-amber-500 font-bold flex items-center group">
              View Full Menu <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-[#1A1A1A] rounded-3xl overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <div className="bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full w-fit mb-3">
                    {item.category}
                  </div>
                  <h4 className="text-2xl font-black uppercase mb-2 text-white">{item.name}</h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Star className="text-amber-500 fill-amber-500" size={16} />
                      <span className="text-sm font-medium text-white">4.9</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-amber-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-10">
          <Pizza size={400} />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic mb-8">Ready for a slice?</h2>
          <a
            href={`tel:${businessInfo.phone}`}
            className="inline-flex items-center space-x-4 bg-black text-white px-12 py-5 rounded-full text-xl font-black hover:bg-zinc-900 transition-all transform hover:scale-105"
          >
            <Phone size={24} />
            <span>Call {businessInfo.phone} Now</span>
          </a>
          <p className="mt-8 text-white/80 font-medium">Fast delivery and elegant takeaway available.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;