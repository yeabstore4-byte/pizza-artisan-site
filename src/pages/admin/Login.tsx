import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, Lock, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { toast } from 'sonner';

const AdminLogin: React.FC = () => {
  const [password, setPassword] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      toast.success('Access granted. Welcome back.');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid administrative credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 blur-[120px] rounded-full"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-slate-200 p-10 rounded-[2.5rem] relative z-10 shadow-xl shadow-slate-200/50"
      >
        <div className="text-center mb-10">
          <div className="bg-amber-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-amber-100">
            <Utensils className="text-amber-600" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Admin Portal</h1>
          <p className="text-slate-500 text-sm font-medium">square pizza_et Management System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Access Code</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-amber-600/20 flex items-center justify-center space-x-2 group"
          >
            <span>Authorize Access</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center border-t border-slate-100 pt-8">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold">
            Secure Management Terminal
          </p>
          <button onClick={() => navigate('/')} className="mt-4 text-amber-600 hover:text-amber-700 font-medium text-sm transition-colors">
            Return to Public Site
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;