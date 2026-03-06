import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Play, Maximize2, X, ImageIcon, Video } from 'lucide-react';

const Gallery: React.FC = () => {
  const { menuItems, galleryMedia } = useApp();
  const [selectedMedia, setSelectedMedia] = useState<{url: string, type: 'image' | 'video'} | null>(null);

  // Combine menu items images and gallery media
  const menuGalleryItems = menuItems.map(item => ({
    id: `menu-${item.id}`,
    url: item.imageUrl,
    title: item.name,
    type: 'image' as const,
    description: item.description
  }));

  const allMedia = [
    ...galleryMedia,
    ...menuGalleryItems
  ];

  return (
    <div className="min-h-screen py-20 px-4 bg-[#0A0A0A]">
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-6"
          >
            Visual Experience
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black uppercase italic text-white mb-6 tracking-tighter">
            SQUARE <span className="text-amber-500">GALLERY</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Experience the artistry behind every dish. From our wood-fired sourdough pizzas to our signature hand-crafted burgers.
          </p>
        </header>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {allMedia.map((media, idx) => (
            <motion.div
              key={media.id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="relative group rounded-[2.5rem] overflow-hidden cursor-pointer bg-[#151515] border border-white/5 hover:border-amber-500/30 transition-all duration-500"
              onClick={() => setSelectedMedia({ url: media.url, type: media.type })}
            >
              {media.type === 'video' || (media.url.includes('data:video')) ? (
                <div className="relative aspect-video">
                  <video
                    src={media.url}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-amber-600/90 flex items-center justify-center text-white shadow-xl shadow-amber-600/40 group-hover:scale-110 transition-transform">
                      <Play fill="currentColor" size={24} className="ml-1" />
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  src={media.url}
                  alt={media.title}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                <div className="flex items-center space-x-2 text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                  {media.type === 'video' ? <Video size={12} /> : <ImageIcon size={12} />}
                  <span>{media.type === 'video' ? 'Motion Graphic' : 'Photography'}</span>
                </div>
                <h4 className="font-black text-2xl text-white uppercase italic tracking-tighter mb-2">{media.title}</h4>
                {media.description && (
                  <p className="text-gray-400 text-sm line-clamp-2 font-medium leading-relaxed mb-4">
                    {media.description}
                  </p>
                )}
                <div className="flex items-center space-x-2 text-white/50 text-xs font-bold uppercase tracking-widest group-hover:text-amber-500 transition-colors">
                  <Maximize2 size={14} />
                  <span>View Details</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {allMedia.length === 0 && (
          <div className="py-40 text-center border-2 border-dashed border-white/5 rounded-[3rem] bg-white/[0.02]">
             <ImageIcon size={64} className="mx-auto text-white/10 mb-6" />
             <p className="text-xl text-gray-500 font-bold uppercase tracking-widest italic">Gallery Under Preparation</p>
          </div>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {selectedMedia && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            >
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-amber-500 transition-all hover:rotate-90 z-[110]"
              >
                <X size={40} />
              </button>
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative max-w-6xl w-full h-full flex items-center justify-center"
              >
                {selectedMedia.type === 'video' || selectedMedia.url.includes('data:video') ? (
                  <video
                    src={selectedMedia.url}
                    className="max-w-full max-h-[85vh] rounded-3xl shadow-2xl shadow-amber-500/5 object-contain"
                    controls
                    autoPlay
                  />
                ) : (
                  <img
                    src={selectedMedia.url}
                    alt="Preview"
                    className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl shadow-amber-500/5"
                  />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;