import React from 'react';
import { useApp } from '../context/AppContext';
import { Play, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const Gallery = () => {
  const { galleryMedia } = useApp();

  return (
    <div className="py-24 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase tracking-tighter"
          >
            SQUARE GALLERY
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A visual journey through our kitchen. See the craft, the passion, and the premium ingredients that define Aquare Pizza ET.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryMedia.map((item, i) => (
            <motion.div 
              key={item.id} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-[2rem] border border-white/10 cursor-pointer"
            >
              <img 
                src={item.url} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={item.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <h4 className="text-white font-bold text-xl mb-1">{item.title}</h4>
                {item.description && <p className="text-gray-400 text-sm mb-3 line-clamp-2">{item.description}</p>}
                <div className="flex items-center gap-2 text-amber-500 text-sm font-semibold">
                  <Maximize2 size={16} />
                  <span>View Fullsize</span>
                </div>
              </div>
              
              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                   <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform">
                     <Play fill="currentColor" size={24} />
                   </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {galleryMedia.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">Gallery is currently empty.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;