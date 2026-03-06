import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp, MenuItem } from '../context/AppContext';
import { Search, Info, Play } from 'lucide-react';

const Menu: React.FC = () => {
  const { menuItems } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Pizza', 'Burger', 'Appetizer', 'Dessert', 'Drink'];

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        <header className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase italic text-amber-500 mb-6"
          >
            Our Visual Menu
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Experience our dishes through your eyes. Premium ingredients, artistic presentation, and unforgettable flavors.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat 
                    ? 'bg-amber-600 text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                placeholder="Search food..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </header>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">No items found matching your selection.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const MenuCard: React.FC<{ item: MenuItem }> = ({ item }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group bg-[#151515] rounded-3xl overflow-hidden border border-white/5 flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.videoUrl && (
          <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-full text-white">
            <Play size={16} />
          </div>
        )}
        <div className="absolute bottom-4 left-4">
          <span className="bg-amber-500 text-black text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full">
            {item.category}
          </span>
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-2xl font-black uppercase italic tracking-tight">{item.name}</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
        <button className="mt-6 w-full bg-white/5 hover:bg-amber-600 hover:text-white transition-all py-3 rounded-xl flex items-center justify-center space-x-2 font-bold text-gray-300">
          <Info size={18} />
          <span>Item Details</span>
        </button>
      </div>
    </motion.div>
  );
};

export default Menu;