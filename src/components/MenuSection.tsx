import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Pizza, Beef, Coffee, Soup, PlusCircle, Search } from 'lucide-react';

const categories = [
  { id: 'All', icon: PlusCircle },
  { id: 'Pizza', icon: Pizza },
  { id: 'Burger', icon: Beef },
  { id: 'Appetizer', icon: Soup },
  { id: 'Drink', icon: Coffee },
];

export const MenuSection = () => {
  const { menuItems } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">Our Visual Menu</h2>
            <p className="text-gray-400 max-w-lg">Handcrafted perfection in every bite. From wood-fired pizzas to our signature double-stacked burgers.</p>
          </div>
          
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-amber-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search dishes..."
              className="bg-zinc-900 border border-white/5 rounded-2xl pl-12 pr-6 py-3 text-white focus:outline-none focus:border-amber-500/50 w-full md:w-80"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-4 pb-8 mb-8 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl whitespace-nowrap transition-all border ${
                activeCategory === cat.id 
                ? 'bg-amber-600 border-amber-600 text-white shadow-lg shadow-amber-600/20' 
                : 'bg-zinc-900 border-white/5 text-gray-400 hover:border-amber-600/30'
              }`}
            >
              <cat.icon size={20} />
              <span className="font-bold">{cat.id}</span>
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-amber-600/20 transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-500 transition-colors">{item.name}</h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{item.description}</p>
                  
                  {!item.available && (
                    <div className="mt-4 inline-block px-3 py-1 rounded-md bg-red-500/10 text-red-500 text-xs font-bold uppercase">
                      Sold Out
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};