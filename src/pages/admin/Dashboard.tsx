import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  Star, 
  Settings, 
  LogOut, 
  Plus, 
  Edit3, 
  Trash2, 
  Menu as MenuIcon,
  X,
  ImageIcon,
  Video,
  ExternalLink,
  ChevronRight,
  PlusCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp, MenuItem, GalleryMedia } from '../../context/AppContext';
import { toast } from 'sonner';
import FileUpload from '../../components/admin/FileUpload';

const AdminDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
    toast.info('Logged out successfully');
  };

  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/admin/dashboard' },
    { icon: <UtensilsCrossed size={20} />, label: 'Menu Items', path: '/admin/menu' },
    { icon: <ImageIcon size={20} />, label: 'Media Gallery', path: '/admin/gallery' },
    { icon: <Star size={20} />, label: 'Reviews', path: '/admin/reviews' },
    { icon: <Settings size={20} />, label: 'Site Settings', path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 transition-transform duration-300 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 shadow-lg lg:shadow-none`}>
        <div className="p-8 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-amber-600 p-2 rounded-xl text-white">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold uppercase tracking-tight text-slate-900">
              SQUARE <span className="text-amber-600">ADMIN</span>
            </span>
          </Link>
          <button className="lg:hidden text-slate-400 hover:text-slate-600" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="mt-4 px-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all ${
                location.pathname === item.path 
                ? 'bg-amber-600 text-white font-bold shadow-md shadow-amber-600/20' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 w-full px-8">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 text-slate-400 hover:text-red-600 transition-colors w-full group border-t border-slate-100 pt-6"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-bold uppercase">Logout System</span>
          </button>
        </div>
      </aside>

      <main className={`flex-grow transition-all duration-300 ${sidebarOpen ? 'lg:ml-72' : 'ml-0'}`}>
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 lg:px-10 py-4 flex items-center justify-between">
          <button className="lg:hidden p-2 text-slate-500" onClick={() => setSidebarOpen(true)}>
            <MenuIcon size={24} />
          </button>
          
          <div className="flex items-center space-x-4 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">Admin Manager</p>
              <p className="text-[10px] uppercase text-amber-600 font-bold tracking-wider">Active Terminal</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700">
              S
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto">
          <Routes>
            <Route path="dashboard" element={<Overview />} />
            <Route path="menu" element={<MenuManagement />} />
            <Route path="gallery" element={<GalleryManagement />} />
            <Route path="reviews" element={<FeedbackManagement />} />
            <Route path="settings" element={<SiteSettings />} />
            <Route path="*" element={<Overview />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

const Overview = () => {
  const { menuItems, reviews, galleryMedia } = useApp();
  
  const stats = [
    { label: 'Total Products', value: menuItems.length, icon: <UtensilsCrossed />, color: 'bg-blue-500' },
    { label: 'Feedbacks', value: reviews.length, icon: <Star />, color: 'bg-amber-500' },
    { label: 'Gallery Items', value: galleryMedia.length, icon: <ImageIcon />, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">System Overview</h1>
        <p className="text-slate-500">Real-time statistics and platform performance metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-4xl font-bold text-slate-900">{stat.value}</p>
            </div>
            <div className={`${stat.color} p-4 rounded-2xl text-white shadow-lg`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <Star className="mr-2 text-amber-500" size={20} />
            Recent Feedback
          </h3>
          <div className="space-y-6">
            {reviews.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center space-x-4 border-b border-slate-100 pb-4 last:border-0">
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-amber-600 border border-slate-100 font-bold">
                  {r.customerName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">{r.customerName} left {r.rating} stars</p>
                  <p className="text-xs text-slate-500 line-clamp-1">"{r.comment}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200 p-8 flex items-center justify-center shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <UtensilsCrossed size={120} />
          </div>
          <div className="text-center relative z-10">
             <div className="text-amber-600 font-black text-4xl mb-4 uppercase tracking-tighter">square pizza_et</div>
             <p className="text-slate-500 font-medium max-w-xs mx-auto">System ready for expansion. All modules functioning within normal parameters.</p>
             <div className="mt-6 inline-flex items-center px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
               <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse" />
               SERVER OPERATIONAL
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MenuManagement = () => {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const initialForm: Omit<MenuItem, 'id'> = {
    name: '',
    description: '',
    price: 0,
    category: 'Pizza',
    imageUrl: '',
    available: true
  };

  const [formData, setFormData] = useState(initialForm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.imageUrl) {
      toast.error('Please upload an image for the item');
      return;
    }

    if (editingItem) {
      updateMenuItem({ ...editingItem, ...formData });
      toast.success('Item updated successfully');
    } else {
      addMenuItem({ ...formData, id: Date.now().toString() });
      toast.success('New item added to menu');
    }
    resetForm();
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      imageUrl: item.imageUrl,
      available: item.available
    });
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to permanently delete this menu item?')) {
      deleteMenuItem(id);
      toast.error('Item removed from menu');
    }
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingItem(null);
    setFormData(initialForm);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Menu Management</h1>
          <p className="text-slate-500 text-sm">Update your digital catalog and manage availability.</p>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-amber-600/20"
          >
            <Plus size={20} />
            <span>Add New Item</span>
          </button>
        )}
      </div>

      {isAdding ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl"
        >
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              {editingItem ? 'Edit Menu Item' : 'Create New Menu Item'}
            </h3>
            <button onClick={resetForm} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Item Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Pepperoni Pizza"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Price (ETB)</label>
                  <input
                    required
                    type="number"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                  >
                    <option value="Pizza">Pizza</option>
                    <option value="Burger">Burger</option>
                    <option value="Appetizer">Appetizer</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Drink">Drink</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe the ingredients and taste..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-6">
              <FileUpload 
                label="Product Image"
                value={formData.imageUrl}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
                type="image"
              />
              
              <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
                <h4 className="text-sm font-bold text-amber-900 mb-2 flex items-center">
                   <Clock className="mr-2" size={16} />
                   Availability Control
                </h4>
                <p className="text-xs text-amber-700/70 mb-4 font-medium">Control whether this item is visible and orderable on the menu.</p>
                <label className="flex items-center cursor-pointer">
                   <input 
                      type="checkbox" 
                      className="hidden" 
                      checked={formData.available}
                      onChange={(e) => setFormData({...formData, available: e.target.checked})}
                   />
                   <div className={`w-12 h-6 rounded-full transition-colors relative ${formData.available ? 'bg-amber-600' : 'bg-slate-300'}`}>
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.available ? 'right-1' : 'left-1'}`} />
                   </div>
                   <span className="ml-3 text-sm font-bold text-slate-700">{formData.available ? 'Item Available' : 'Mark as Sold Out'}</span>
                </label>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end space-x-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={resetForm}
                className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-10 py-4 bg-amber-600 text-white rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20"
              >
                {editingItem ? 'Update Changes' : 'Create Item'}
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <th className="px-10 py-6">Product Info</th>
                  <th className="px-10 py-6">Category</th>
                  <th className="px-10 py-6">Status</th>
                  <th className="px-10 py-6 text-right">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {menuItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 group transition-colors">
                    <td className="px-10 py-6">
                      <div className="flex items-center space-x-4">
                        <img src={item.imageUrl} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-200" />
                        <div>
                          <p className="font-bold text-slate-900">{item.name}</p>
                          <p className="text-xs text-slate-500 line-clamp-1">{item.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-10 py-6">
                      {item.available ? (
                         <span className="flex items-center text-emerald-600 text-[10px] font-bold uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5" />
                            Active
                         </span>
                      ) : (
                        <span className="flex items-center text-red-500 text-[10px] font-bold uppercase tracking-widest">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5" />
                            Sold Out
                         </span>
                      )}
                    </td>
                    <td className="px-10 py-6 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2.5 bg-slate-50 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                          title="Edit Item"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          title="Delete Item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {menuItems.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400 text-center px-10">
               <UtensilsCrossed size={48} className="mb-4 opacity-20" />
               <p className="font-medium">No menu items found. Get started by adding your first product.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const GalleryManagement = () => {
  const { galleryMedia, addGalleryMedia, updateGalleryMedia, deleteGalleryMedia } = useApp();
  const [isAdding, setIsAdding] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryMedia | null>(null);

  const initialForm: Omit<GalleryMedia, 'id'> = {
    type: 'image',
    url: '',
    title: '',
    description: ''
  };

  const [formData, setFormData] = useState(initialForm);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.url) {
      toast.error('Please upload a media file');
      return;
    }

    if (editingItem) {
      updateGalleryMedia({ ...editingItem, ...formData });
      toast.success('Media updated successfully');
    } else {
      addGalleryMedia({ ...formData, id: Date.now().toString() });
      toast.success('New media added to gallery');
    }
    resetForm();
  };

  const handleEdit = (item: GalleryMedia) => {
    setEditingItem(item);
    setFormData({
      type: item.type,
      url: item.url,
      title: item.title,
      description: item.description || ''
    });
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to permanently delete this media item?')) {
      deleteGalleryMedia(id);
      toast.error('Media removed from gallery');
    }
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingItem(null);
    setFormData(initialForm);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Media Gallery</h1>
          <p className="text-slate-500 text-sm">Manage the visual content displayed on your public website.</p>
        </div>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-amber-600/20"
          >
            <PlusCircle size={20} />
            <span>Upload Content</span>
          </button>
        )}
      </div>

      {isAdding ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl"
        >
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">
              {editingItem ? 'Edit Media Content' : 'Upload New Content'}
            </h3>
            <button onClick={resetForm} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Display Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Our Cozy Interior"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Content Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                >
                  <option value="image">Image Asset</option>
                  <option value="video">Video Asset</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Brief Description (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Provide some context..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-6">
              <FileUpload 
                label={`${formData.type.charAt(0).toUpperCase() + formData.type.slice(1)} Upload`}
                value={formData.url}
                onChange={(url) => setFormData({ ...formData, url: url })}
                type={formData.type}
              />
              
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-start space-x-4">
                 <div className="bg-amber-100 p-3 rounded-2xl text-amber-600">
                    <Palette size={20} />
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-slate-900">Optimization Tip</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">High-quality visuals increase customer engagement by up to 40%. Use professional lighting for food photography.</p>
                 </div>
              </div>
            </div>

            <div className="md:col-span-2 flex justify-end space-x-4 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={resetForm}
                className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-10 py-4 bg-amber-600 text-white rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20"
              >
                {editingItem ? 'Save Changes' : 'Upload Asset'}
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryMedia.map((item) => (
            <div key={item.id} className="bg-white group rounded-[2.5rem] border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-video relative overflow-hidden bg-slate-100">
                {item.type === 'video' || (!item.url.includes('image') && !item.url.includes('unsplash') && item.url.includes('data:video')) ? (
                  <video src={item.url} className="w-full h-full object-cover" />
                ) : (
                  <img src={item.url} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                )}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur shadow-sm p-2 rounded-xl text-slate-900 border border-slate-100">
                    {item.type === 'video' ? <Video size={16} /> : <ImageIcon size={16} />}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{item.description || 'No description provided.'}</p>
              </div>
              <div className="px-6 pb-6 flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleEdit(item)}
                    className="p-2.5 bg-slate-50 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                  >
                    <Edit3 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <button 
                  onClick={() => window.open(item.url, '_blank')}
                  className="text-slate-400 hover:text-slate-900 transition-colors bg-slate-50 p-2.5 rounded-xl"
                >
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          ))}
          {galleryMedia.length === 0 && (
            <div className="col-span-full py-24 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
               <ImageIcon size={64} className="mb-4 opacity-10" />
               <p className="font-medium">No media assets uploaded yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const FeedbackManagement = () => {
  const { reviews, deleteReview } = useApp();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      deleteReview(id);
      toast.error('Review deleted');
    }
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Customer Feedback</h1>
        <p className="text-slate-500 text-sm">Review and manage customer feedback for quality control.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-amber-600 font-bold text-lg">
                    {review.customerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{review.customerName}</h4>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{review.date}</p>
                  </div>
                </div>
                <div className="bg-amber-50 px-3 py-1.5 rounded-full flex items-center space-x-1.5 border border-amber-100">
                  <Star size={14} className="text-amber-600 fill-amber-600" />
                  <span className="text-amber-600 font-bold text-sm">{review.rating}</span>
                </div>
              </div>
              <div className="relative">
                <span className="absolute -top-4 -left-2 text-6xl text-slate-100 font-serif leading-none select-none">"</span>
                <p className="text-slate-600 text-sm leading-relaxed italic relative z-10 pl-2">
                  {review.comment}
                </p>
              </div>
            </div>
            <div className="mt-8 flex justify-end border-t border-slate-50 pt-6">
              <button 
                onClick={() => handleDelete(review.id)}
                className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-red-600 transition-colors px-4 py-2 hover:bg-red-50 rounded-xl"
              >
                Archive Feedback
              </button>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="col-span-full py-24 bg-white rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
             <Star size={64} className="mb-4 opacity-10" />
             <p className="font-medium">No feedback received yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const SiteSettings = () => {
  const { businessInfo, updateBusinessInfo } = useApp();
  const [formData, setFormData] = useState(businessInfo);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBusinessInfo(formData);
    toast.success('Business settings updated successfully');
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Site Settings</h1>
        <p className="text-slate-500 text-sm">Update brand identity and contact information for your public storefront.</p>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 max-w-4xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                 <MapPin className="mr-2 text-amber-600" size={18} />
                 Contact & Location
              </h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Business Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Inquiry Hotline</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Support Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Physical Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Operational Hours</label>
                  <input
                    type="text"
                    value={formData.openingHours}
                    onChange={(e) => setFormData({ ...formData, openingHours: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center">
                 <LayoutDashboard className="mr-2 text-amber-600" size={18} />
                 Hero Branding
              </h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Main Headline</label>
                  <input
                    type="text"
                    value={formData.heroTitle}
                    onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Description Subtitle</label>
                  <textarea
                    rows={3}
                    value={formData.heroSubtitle}
                    onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                  />
                </div>
                
                <FileUpload 
                  label="Hero Banner Media"
                  value={formData.heroImageUrl}
                  onChange={(url) => setFormData({ ...formData, heroImageUrl: url })}
                  type="image"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end pt-8 border-t border-slate-100">
            <button
              type="submit"
              className="px-12 py-5 bg-amber-600 text-white rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-xl shadow-amber-600/20 flex items-center space-x-2"
            >
              <span>Commit Brand Changes</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;