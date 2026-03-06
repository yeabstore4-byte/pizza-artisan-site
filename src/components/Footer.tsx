import React from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Instagram, Phone, MapPin, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';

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

const Footer: React.FC = () => {
  const { businessInfo } = useApp();

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <Utensils className="h-8 w-8 text-amber-500" />
              <span className="text-2xl font-black tracking-tighter uppercase italic text-amber-500">
                SQUARE <span className="text-white">PIZZA_ET</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium artisanal pizzeria offering a blend of traditional techniques and modern flavors in Addis Ababa.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/squarepizza_et/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all"
                title="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.tiktok.com/@squarepizza_et" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-amber-600 transition-all"
                title="TikTok"
              >
                <TikTokIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/menu" className="text-gray-400 hover:text-amber-500 transition-colors">Digital Menu</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-amber-500 transition-colors">Photo Gallery</Link></li>
              <li><Link to="/reviews" className="text-gray-400 hover:text-amber-500 transition-colors">Customer Feedback</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-amber-500 transition-colors">Contact Us</Link></li>
              <li><Link to="/admin/login" className="text-gray-400 hover:text-amber-500 transition-colors">Staff Login</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin size={20} className="text-amber-500 flex-shrink-0 mt-1" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone size={20} className="text-amber-500 flex-shrink-0" />
                <a href={`tel:${businessInfo.phone}`} className="hover:text-amber-500 transition-colors">{businessInfo.phone}</a>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail size={20} className="text-amber-500 flex-shrink-0" />
                <span>{businessInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-black uppercase italic mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for exclusive offers.</p>
            <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
              <input
                type="email"
                placeholder="Email address"
                className="bg-transparent border-none focus:ring-0 px-4 text-sm w-full"
              />
              <button className="bg-amber-600 text-white px-4 py-2 rounded-full font-bold text-sm">Join</button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; 2024 square pizza_et. All rights reserved. Designed for Premium Hospitality.
          </p>
          <div className="flex space-x-6 text-xs text-gray-500">
            <a href="#" className="hover:text-amber-500">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;