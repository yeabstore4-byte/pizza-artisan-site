import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp, MenuItem, GalleryMedia } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Utensils, 
  Settings, 
  Star, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit, 
  Save,
  Check,
  X,
  ChevronRight,
  Image as ImageIcon,
  Film,
  Upload,
  Play
} from 'lucide-react';
import { toast } from 'sonner';

export const AdminDashboard = () => {
  const { 
    menuItems, updateMenuItem, addMenuItem, deleteMenuItem, 
    businessInfo, updateBusinessInfo, reviews, deleteReview,
    galleryMedia, addGalleryMedia, updateGalleryMedia, deleteGalleryMedia,
    login, logout, isAuthenticated
  } = useApp();

  const [activeTab, setActiveTab] = useState<'menu' | 'info' | 'reviews' | 'gallery'>('menu');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [editingMedia, setEditingMedia] = useState<GalleryMedia | null>(null);

  // Auth local state for form only (actual state in Context)
  const [loginData, setLoginData] = useState({ password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(loginData.password);
    if (success) {
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid credentials');
    }
  };

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
  };

  // File Upload Helper
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaFileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'menu' | 'gallery') => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (2MB limit for base64 storage in localStorage)
    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size too large (max 2MB for storage)');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if (type === 'menu' && editingItem) {
        setEditingItem({ ...editingItem, imageUrl: result });
      } else if (type === 'gallery' && editingMedia) {
        setEditingMedia({ ...editingMedia, url: result });
      }
      toast.success('File uploaded successfully');
    };
    reader.readAsDataURL(file);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-zinc-900 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl"
        >
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest text-amber-500">Aquare Admin</h1>
            <p className="text-gray-400">Secure Access Portal</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs text-gray-500 uppercase font-bold px-1">Staff Password</label>
              <input
                type="password"
                placeholder="Enter password..."
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-amber-500 text-center text-lg tracking-[0.5em]"
                value={loginData.password}
                onChange={e => setLoginData({ ...loginData, password: e.target.value })}
              />
            </div>
            <button className="w-full bg-amber-600 text-white font-bold py-4 rounded-xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20">
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 bg-zinc-900 border-r border-white/5 flex flex-col fixed inset-y-0 shadow-2xl z-50">
        <div className="p-8">
          <h2 className="text-xl font-bold text-amber-500 uppercase tracking-widest">Aquare Admin</h2>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'menu', icon: Utensils, label: 'Menu Management' },
            { id: 'gallery', icon: ImageIcon, label: 'Gallery Media' },
            { id: 'info', icon: Settings, label: 'Business Settings' },
            { id: 'reviews', icon: Star, label: 'User Feedback' }
          ].map(tab => (activeTab === tab.id ? (
            <motion.button
              layoutId="activeTab"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all bg-amber-600 text-white shadow-lg shadow-amber-600/20"
            >
              <tab.icon size={20} />
              <span className="font-medium">{tab.label}</span>
              <ChevronRight size={16} className="ml-auto" />
            </motion.button>
          ) : (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <tab.icon size={20} />
              <span className="font-medium">{tab.label}</span>
            </button>
          )))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-4 rounded-xl text-red-500 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-12">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              {activeTab === 'menu' && 'Menu Inventory'}
              {activeTab === 'gallery' && 'Gallery Media'}
              {activeTab === 'info' && 'General Settings'}
              {activeTab === 'reviews' && 'Customer Reviews'}
            </h1>
            <p className="text-gray-500">Manage your business assets and content.</p>
          </div>
          
          {(activeTab === 'menu' || activeTab === 'gallery') && (
            <button 
              onClick={() => {
                if (activeTab === 'menu') {
                  setEditingItem({ id: Date.now().toString(), name: '', price: 0, description: '', category: 'Pizza', imageUrl: '', available: true });
                } else {
                  setEditingMedia({ id: Date.now().toString(), type: 'image', url: '', title: '' });
                }
              }}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-amber-600/20"
            >
              <Plus size={20} />
              {activeTab === 'menu' ? 'Add New Item' : 'Add New Media'}
            </button>
          )}
        </header>

        {/* Dynamic Views */}
        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 gap-4">
            {menuItems.map(item => (
              <div key={item.id} className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex items-center gap-6 group hover:border-amber-600/30 transition-all shadow-sm">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-black/40 border border-white/5">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700"><ImageIcon size={24} /></div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <span className="text-xs px-2 py-1 rounded bg-zinc-800 text-gray-400 uppercase font-semibold">{item.category}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                <div className="text-right px-8 border-r border-white/5">
                  <p className="font-bold text-amber-500">{item.price} ETB</p>
                  <p className={`text-xs ${item.available ? 'text-green-500' : 'text-red-500'}`}>
                    {item.available ? 'Available' : 'Out of Stock'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setEditingItem(item)} className="p-3 bg-zinc-800 hover:bg-amber-600 text-white rounded-lg transition-all">
                    <Edit size={18} />
                  </button>
                  <button 
                    onClick={() => {
                      if(confirm('Delete this item?')) {
                        deleteMenuItem(item.id);
                        toast.success('Item removed');
                      }
                    }}
                    className="p-3 bg-zinc-800 hover:bg-red-600 text-white rounded-lg transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryMedia.map(media => (
              <div key={media.id} className="bg-zinc-900 border border-white/5 rounded-[2rem] overflow-hidden group hover:border-amber-600/30 transition-all">
                <div className="aspect-video relative bg-black/40">
                  {media.url ? (
                    <img src={media.url} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-700">
                      {media.type === 'video' ? <Film size={32} /> : <ImageIcon size={32} />}
                    </div>
                  )}
                  {media.type === 'video' && (
                    <div className="absolute top-3 left-3 bg-amber-600 text-white p-1 rounded-full"><Play size={12} fill="currentColor" /></div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button onClick={() => setEditingMedia(media)} className="p-3 bg-white text-black rounded-full hover:bg-amber-500 hover:text-white transition-all">
                      <Edit size={20} />
                    </button>
                    <button 
                      onClick={() => {
                        if(confirm('Delete this media asset?')) {
                          deleteGalleryMedia(media.id);
                          toast.success('Media removed');
                        }
                      }}
                      className="p-3 bg-white text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold truncate">{media.title || 'Untitled'}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1 font-bold">{media.type}</p>
                </div>
              </div>
            ))}
            {galleryMedia.length === 0 && (
              <div className="col-span-full py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
                <p className="text-gray-500">No media in gallery. Click "Add New Media" to begin.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'info' && (
          <div className="bg-zinc-900 border border-white/5 rounded-[2.5rem] p-10 max-w-3xl shadow-xl">
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold px-1">Business Name</label>
                  <input 
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={businessInfo.name}
                    onChange={e => updateBusinessInfo({...businessInfo, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold px-1">Phone Number</label>
                  <input 
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={businessInfo.phone}
                    onChange={e => updateBusinessInfo({...businessInfo, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase font-bold px-1">Location Address</label>
                <input 
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                  value={businessInfo.address}
                  onChange={e => updateBusinessInfo({...businessInfo, address: e.target.value})}
                />
              </div>
              <hr className="border-white/5" />
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Hero Section (Landing Page)</h3>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold px-1">Main Heading</label>
                  <input 
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none text-xl" 
                    value={businessInfo.heroTitle}
                    onChange={e => updateBusinessInfo({...businessInfo, heroTitle: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold px-1">Subtext Description</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={businessInfo.heroSubtitle}
                    onChange={e => updateBusinessInfo({...businessInfo, heroSubtitle: e.target.value})}
                  />
                </div>
              </div>
              <button 
                onClick={() => toast.success('Settings updated successfully')}
                className="bg-amber-600 text-white font-bold px-10 py-4 rounded-xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {reviews.map(review => (
              <div key={review.id} className="bg-zinc-900 border border-white/5 p-6 rounded-2xl flex justify-between items-center group hover:border-amber-600/30 transition-all">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="font-bold">{review.customerName}</h3>
                    <div className="flex text-amber-500">
                      {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                    <span className="text-xs text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-400 italic">"{review.comment}"</p>
                </div>
                <button 
                  onClick={() => {
                    deleteReview(review.id);
                    toast.success('Review hidden from public');
                  }}
                  className="p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            {reviews.length === 0 && (
              <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
                <p className="text-gray-500">No customer feedback yet.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Menu Edit Modal */}
      <AnimatePresence>
        {editingItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl bg-zinc-900 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <Utensils className="text-amber-500" />
                {menuItems.find(i => i.id === editingItem.id) ? 'Edit Menu Item' : 'New Menu Item'}
              </h2>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="col-span-2 space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Item Name</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={editingItem.name}
                    onChange={e => setEditingItem({...editingItem, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Category</label>
                  <select 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none"
                    value={editingItem.category}
                    onChange={e => setEditingItem({...editingItem, category: e.target.value as any})}
                  >
                    <option value="Pizza">Pizza</option>
                    <option value="Burger">Burger</option>
                    <option value="Appetizer">Appetizer</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Drink">Drink</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Price (ETB)</label>
                  <input 
                    type="number"
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={editingItem.price}
                    onChange={e => setEditingItem({...editingItem, price: parseInt(e.target.value) || 0})}
                  />
                </div>
                
                <div className="col-span-2 space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Asset Management</label>
                  <div className="flex gap-4 items-center p-4 bg-black/40 rounded-2xl border border-white/5">
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-black border border-white/10 flex-shrink-0">
                      {editingItem.imageUrl ? (
                        <img src={editingItem.imageUrl} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-700">
                          <ImageIcon size={32} />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <p className="text-sm text-gray-400">Directly upload a high-quality photo of your dish.</p>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex items-center gap-2 bg-amber-600/10 text-amber-500 border border-amber-600/20 px-4 py-2 rounded-lg hover:bg-amber-600 hover:text-white transition-all text-sm font-bold"
                      >
                        <Upload size={16} />
                        Upload Image
                      </button>
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'menu')}
                      />
                    </div>
                  </div>
                </div>

                <div className="col-span-2 space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Description</label>
                  <textarea 
                    rows={3}
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={editingItem.description}
                    onChange={e => setEditingItem({...editingItem, description: e.target.value})}
                  />
                </div>
                <div className="col-span-2 flex items-center gap-3">
                  <input 
                    type="checkbox" 
                    id="avail"
                    className="w-5 h-5 accent-amber-600 rounded"
                    checked={editingItem.available}
                    onChange={e => setEditingItem({...editingItem, available: e.target.checked})}
                  />
                  <label htmlFor="avail" className="text-sm font-medium">In Stock / Available for order</label>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    const exists = menuItems.find(i => i.id === editingItem.id);
                    if (exists) {
                      updateMenuItem(editingItem);
                    } else {
                      addMenuItem(editingItem);
                    }
                    setEditingItem(null);
                    toast.success('Inventory updated');
                  }}
                  className="flex-1 bg-amber-600 text-white font-bold py-4 rounded-xl hover:bg-amber-700 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  Save Item
                </button>
                <button 
                  onClick={() => setEditingItem(null)}
                  className="flex-1 bg-zinc-800 text-white font-bold py-4 rounded-xl hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery Edit Modal */}
      <AnimatePresence>
        {editingMedia && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xl bg-zinc-900 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <ImageIcon className="text-amber-500" />
                {galleryMedia.find(m => m.id === editingMedia.id) ? 'Edit Gallery Media' : 'New Gallery Media'}
              </h2>
              <div className="space-y-6 mb-8">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Media Title</label>
                  <input 
                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none" 
                    value={editingMedia.title}
                    onChange={e => setEditingMedia({...editingMedia, title: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500 uppercase font-bold">Media Type</label>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setEditingMedia({...editingMedia, type: 'image'})}
                        className={`flex-1 py-3 rounded-xl border transition-all font-bold ${editingMedia.type === 'image' ? 'bg-amber-600/20 border-amber-600 text-amber-500' : 'bg-black border-white/10 text-gray-500'}`}
                      >
                        Photo
                      </button>
                      <button 
                        onClick={() => setEditingMedia({...editingMedia, type: 'video'})}
                        className={`flex-1 py-3 rounded-xl border transition-all font-bold ${editingMedia.type === 'video' ? 'bg-amber-600/20 border-amber-600 text-amber-500' : 'bg-black border-white/10 text-gray-500'}`}
                      >
                        Video
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                     <label className="text-xs text-gray-500 uppercase font-bold">Asset</label>
                     <button 
                        onClick={() => mediaFileInputRef.current?.click()}
                        className="w-full h-full flex items-center justify-center gap-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-all font-bold py-3"
                      >
                        <Upload size={18} />
                        Upload
                      </button>
                      <input 
                        ref={mediaFileInputRef}
                        type="file" 
                        className="hidden" 
                        accept={editingMedia.type === 'image' ? 'image/*' : 'video/*'}
                        onChange={(e) => handleFileChange(e, 'gallery')}
                      />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">Preview</label>
                  <div className="aspect-video w-full rounded-2xl bg-black border border-white/10 overflow-hidden flex items-center justify-center">
                    {editingMedia.url ? (
                      editingMedia.type === 'image' ? (
                        <img src={editingMedia.url} className="w-full h-full object-cover" alt="Preview" />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-amber-500">
                          <Film size={48} />
                          <span className="text-xs font-bold uppercase">Video Ready</span>
                        </div>
                      )
                    ) : (
                      <div className="text-gray-700">No media selected</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    const exists = galleryMedia.find(m => m.id === editingMedia.id);
                    if (exists) {
                      updateGalleryMedia(editingMedia);
                    } else {
                      addGalleryMedia(editingMedia);
                    }
                    setEditingMedia(null);
                    toast.success('Gallery updated');
                  }}
                  className="flex-1 bg-amber-600 text-white font-bold py-4 rounded-xl hover:bg-amber-700 transition-all flex items-center justify-center gap-2"
                >
                  <Check size={20} />
                  Save Media
                </button>
                <button 
                  onClick={() => setEditingMedia(null)}
                  className="flex-1 bg-zinc-800 text-white font-bold py-4 rounded-xl hover:bg-zinc-700 transition-all flex items-center justify-center gap-2"
                >
                  <X size={20} />
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};