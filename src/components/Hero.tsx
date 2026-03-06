import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Utensils, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const Hero = () => {
  const { businessInfo } = useApp();

  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={businessInfo.heroImageUrl} 
          className="w-full h-full object-cover"
          alt="Restaurant Interior"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-600/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-6 border border-amber-600/30">
              Premium Pizzeria in Addis
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8 uppercase italic">
              {businessInfo.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
              {businessInfo.heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/menu"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 group"
              >
                Explore Visual Menu
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/gallery"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all border border-white/10 flex items-center justify-center"
              >
                View Gallery
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-16 grid grid-cols-3 gap-8"
          >
            {[
              { icon: Utensils, label: 'Quality Ingredients' },
              { icon: Award, label: 'Premium Taste' },
              { icon: Clock, label: 'Fast Service' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-start">
                <item.icon className="text-amber-500 mb-3" size={24} />
                <span className="text-xs font-medium text-white/70 uppercase tracking-tighter">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      
      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-64 bg-amber-600/10 blur-[120px]" />
    </div>
  );
};