import React, { createContext, useContext, useState } from 'react';

export interface ServiceProvider {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  services: string[];
  pricing: {
    washFold: number;
    dryCleaning: number;
    pickup: boolean;
  };
  availability: string[];
  location: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  providerId: string;
  providerName: string;
  service: string;
  items: string[];
  pickup: {
    address: string;
    date: string;
    time: string;
  };
  delivery: {
    address: string;
    date: string;
    time: string;
  };
  status: 'pending' | 'confirmed' | 'picked_up' | 'in_progress' | 'ready' | 'delivered';
  total: number;
  createdAt: string;
}

export interface BookingData {
  service: string;
  providerId?: string;
  items: string[];
  pickup: {
    address: string;
    date: string;
    time: string;
  };
  delivery: {
    address: string;
    date: string;
    time: string;
  };
  specialInstructions?: string;
}

interface AppContextType {
  providers: ServiceProvider[];
  orders: Order[];
  currentBooking: BookingData | null;
  setCurrentBooking: (booking: BookingData | null) => void;
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getProviderById: (id: string) => ServiceProvider | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Mock data for providers
const mockProviders: ServiceProvider[] = [
  {
    id: '1',
    name: 'Fresh & Clean Laundromat',
    rating: 4.8,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    description: 'Professional laundry service with eco-friendly cleaning solutions. We specialize in delicate fabrics and offer same-day service.',
    services: ['Wash & Fold', 'Dry Cleaning', 'Pickup & Delivery'],
    pricing: {
      washFold: 2.5,
      dryCleaning: 8.0,
      pickup: true
    },
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    location: '123 Main St, Downtown',
    phone: '+1 (555) 123-4567',
    email: 'info@freshclean.com'
  },
  {
    id: '2',
    name: 'Express Wash Co.',
    rating: 4.6,
    reviews: 189,
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=300&fit=crop',
    description: 'Fast and reliable laundry service with 24-hour turnaround. Perfect for busy professionals who need quality cleaning quickly.',
    services: ['Wash & Fold', 'Express Service', 'Pickup & Delivery'],
    pricing: {
      washFold: 3.0,
      dryCleaning: 10.0,
      pickup: true
    },
    availability: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    location: '456 Oak Ave, Midtown',
    phone: '+1 (555) 234-5678',
    email: 'service@expresswash.com'
  },
  {
    id: '3',
    name: 'Gentle Care Cleaners',
    rating: 4.9,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=400&h=300&fit=crop',
    description: 'Specialized in delicate fabrics and luxury items. Our gentle cleaning process ensures your clothes are treated with the utmost care.',
    services: ['Dry Cleaning', 'Delicate Care', 'Alterations'],
    pricing: {
      washFold: 4.0,
      dryCleaning: 12.0,
      pickup: false
    },
    availability: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    location: '789 Pine St, Uptown',
    phone: '+1 (555) 345-6789',
    email: 'care@gentlecleaners.com'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [providers] = useState<ServiceProvider[]>(mockProviders);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  const getProviderById = (id: string) => {
    return providers.find(provider => provider.id === id);
  };

  const value: AppContextType = {
    providers,
    orders,
    currentBooking,
    setCurrentBooking,
    addOrder,
    updateOrderStatus,
    getProviderById
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};