import React, { createContext, useContext, useState, useEffect } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Pizza' | 'Burger' | 'Appetizer' | 'Dessert' | 'Drink';
  imageUrl: string;
  videoUrl?: string;
  available: boolean;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface GalleryMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  description?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  heroVideoUrl?: string;
  heroImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
}

interface AppContextType {
  menuItems: MenuItem[];
  reviews: Review[];
  galleryMedia: GalleryMedia[];
  businessInfo: BusinessInfo;
  updateMenuItem: (item: MenuItem) => void;
  addMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  addReview: (review: Review) => void;
  deleteReview: (id: string) => void;
  addGalleryMedia: (item: GalleryMedia) => void;
  updateGalleryMedia: (item: GalleryMedia) => void;
  deleteGalleryMedia: (id: string) => void;
  updateBusinessInfo: (info: BusinessInfo) => void;
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Square Pepperoni Special',
    description: 'Our signature square pizza with savory pepperoni, mozzarella, and house-made sauce.',
    price: 850,
    category: 'Pizza',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/3148f08a-e46c-4e69-a848-02fba56c78e2/1772720215825_IMG_20260305_162642_700.jpg',
    available: true
  },
  {
    id: '2',
    name: 'Triple Stack Signature Burger',
    description: 'Three juicy patties with melted cheese, secret sauce, and fresh vegetables on a toasted bun.',
    price: 1100,
    category: 'Burger',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/3148f08a-e46c-4e69-a848-02fba56c78e2/1772720174803_IMG_20260305_162704_027.jpg',
    available: true
  },
  {
    id: '3',
    name: 'Loaded Signature Fries',
    description: 'Crispy golden fries topped with sausage, creamy white sauce, and zesty red sauce.',
    price: 1500,
    category: 'Appetizer',
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/3148f08a-e46c-4e69-a848-02fba56c78e2/1772720202339_IMG_20260305_162723_728.jpg',
    available: true
  }
];

const INITIAL_GALLERY: GalleryMedia[] = [
  { id: 'g1', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7bb39462-e577-4b67-8b75-bd8f90387436/pizza-variety-selection-56ee6295-1772719771131.webp', title: 'Our Artisan Selection' },
  { id: 'g2', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7bb39462-e577-4b67-8b75-bd8f90387436/restaurant-interior-4f4b5a6b-1772719771345.webp', title: 'Signature Ambiance' },
  { id: 'g3', type: 'image', url: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/7bb39462-e577-4b67-8b75-bd8f90387436/signature-wings-b988cdeb-1772719776491.webp', title: 'Crispy Gold Wings' },
  { id: 'g4', type: 'image', url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=800', title: 'Juicy Beef Burgers' },
  { id: 'g5', type: 'image', url: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800', title: 'Wood-fired Oven' },
  { id: 'g6', type: 'image', url: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=800', title: 'Fresh Pasta' },
];

const INITIAL_BUSINESS_INFO: BusinessInfo = {
  name: 'square pizza_et',
  address: 'Bisrate Gabriel, Lafto Mall Near',
  phone: '0944247777',
  email: 'info@squarepizzaet.com',
  openingHours: 'Mon-Sun: 10:00 AM - 11:00 PM',
  heroImageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/3148f08a-e46c-4e69-a848-02fba56c78e2/1772720156949_IMG_20260305_162716_173.jpg',
  heroTitle: 'Artisan Square Pizza',
  heroSubtitle: 'Experience the finest sourdough pizzas and gourmet burgers in the heart of Addis. Hand-crafted with passion, served with elegance.'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const STORAGE_KEYS = {
    MENU: 'square_pizza_et_menu_v4',
    REVIEWS: 'square_pizza_et_reviews_v4',
    GALLERY: 'square_pizza_et_gallery_v4',
    BUSINESS: 'square_pizza_et_business_v4',
    AUTH: 'square_pizza_et_auth_v4'
  };

  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MENU);
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return saved ? JSON.parse(saved) : [
      { id: '1', customerName: 'Dagmawi T.', rating: 5, comment: 'The best pizza in Addis! The crust is amazing.', date: '2024-05-15' },
      { id: '2', customerName: 'Selam A.', rating: 4, comment: 'Great burgers, high quality feel. Highly recommended.', date: '2024-05-10' }
    ];
  });

  const [galleryMedia, setGalleryMedia] = useState<GalleryMedia[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return saved ? JSON.parse(saved) : INITIAL_GALLERY;
  });

  const [businessInfo, setBusinessInfo] = useState<BusinessInfo>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BUSINESS);
    return saved ? JSON.parse(saved) : INITIAL_BUSINESS_INFO;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(galleryMedia));
  }, [galleryMedia]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BUSINESS, JSON.stringify(businessInfo));
  }, [businessInfo]);

  const updateMenuItem = (item: MenuItem) => {
    setMenuItems(prev => prev.map(i => i.id === item.id ? item : i));
  };

  const addMenuItem = (item: MenuItem) => {
    setMenuItems(prev => [...prev, item]);
  };

  const deleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(i => i.id !== id));
  };

  const addReview = (review: Review) => {
    setReviews(prev => [review, ...prev]);
  };

  const deleteReview = (id: string) => {
    setReviews(prev => prev.filter(r => r.id !== id));
  };

  const addGalleryMedia = (item: GalleryMedia) => {
    setGalleryMedia(prev => [item, ...prev]);
  };

  const updateGalleryMedia = (item: GalleryMedia) => {
    setGalleryMedia(prev => prev.map(m => m.id === item.id ? item : m));
  };

  const deleteGalleryMedia = (id: string) => {
    setGalleryMedia(prev => prev.filter(m => m.id !== id));
  };

  const updateBusinessInfo = (info: BusinessInfo) => {
    setBusinessInfo(info);
  };

  const login = (password: string) => {
    if (password === 'Yeabstore$&$&08') {
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  };

  return (
    <AppContext.Provider value={{
      menuItems, reviews, galleryMedia, businessInfo, updateMenuItem, addMenuItem, deleteMenuItem, addReview, deleteReview, addGalleryMedia, updateGalleryMedia, deleteGalleryMedia, updateBusinessInfo, isAuthenticated, login, logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};