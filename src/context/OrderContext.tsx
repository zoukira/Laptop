import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Refunded';
  date: string;
  trackingNumber?: string;
  shippingAddress: string;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  addTrackingNumber: (id: string, trackingNumber: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error("Failed to parse orders", e);
      }
    } else {
      // Seed some dummy orders for demo
      setOrders([
        {
          id: 'ORD-1001',
          customerName: 'John Doe',
          customerEmail: 'john@example.com',
          items: [{ productId: '1', name: 'Razer Blade 16', quantity: 1, price: 2699.99 }],
          total: 2699.99,
          status: 'Processing',
          date: new Date(Date.now() - 86400000).toISOString(),
          shippingAddress: '123 Main St, New York, NY 10001'
        },
        {
          id: 'ORD-1002',
          customerName: 'Jane Smith',
          customerEmail: 'jane@example.com',
          items: [{ productId: '3', name: 'MacBook Air M2', quantity: 1, price: 1099.00 }],
          total: 1099.00,
          status: 'Shipped',
          date: new Date(Date.now() - 172800000).toISOString(),
          trackingNumber: 'UPS123456789',
          shippingAddress: '456 Oak Ave, San Francisco, CA 94102'
        }
      ]);
    }
  }, []);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('orders', JSON.stringify(orders));
    }
  }, [orders]);

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      status: 'Processing'
    };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const addTrackingNumber = (id: string, trackingNumber: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, trackingNumber, status: 'Shipped' } : o));
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus, addTrackingNumber }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrders must be used within a OrderProvider');
  }
  return context;
};
