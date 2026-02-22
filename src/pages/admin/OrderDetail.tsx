import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Truck, Package, User, CreditCard } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useOrders } from '../../context/OrderContext';
import { formatCurrency } from '../../lib/utils';

export const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useOrders();
  const order = orders.find(o => o.id === id);

  if (!order) {
    return <div className="p-8 text-center">Order not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/orders')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">Order #{order.id}</h1>
        <span className={`ml-auto px-3 py-1 rounded-full text-sm font-medium ${
          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Info */}
        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <div className="flex items-center gap-2 font-semibold text-lg border-b pb-2">
            <User className="h-5 w-5 text-muted-foreground" />
            Customer Details
          </div>
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Name:</span>
              <span className="col-span-2 font-medium">{order.customerName}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Email:</span>
              <span className="col-span-2 font-medium">{order.customerEmail}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Phone:</span>
              <span className="col-span-2 font-medium">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <div className="flex items-center gap-2 font-semibold text-lg border-b pb-2">
            <Truck className="h-5 w-5 text-muted-foreground" />
            Shipping Information
          </div>
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Address:</span>
              <span className="col-span-2 font-medium">{order.shippingAddress}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Method:</span>
              <span className="col-span-2 font-medium">Standard Shipping</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-muted-foreground">Tracking:</span>
              <span className="col-span-2 font-medium font-mono">{order.trackingNumber || 'Pending'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Items */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b font-semibold flex items-center gap-2">
          <Package className="h-5 w-5 text-muted-foreground" />
          Order Items
        </div>
        <div className="divide-y">
          {order.items.map((item, idx) => (
            <div key={idx} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-muted rounded flex items-center justify-center text-xs text-muted-foreground">
                  IMG
                </div>
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-muted-foreground">Qty: {item.quantity}</div>
                </div>
              </div>
              <div className="font-medium">{formatCurrency(item.price * item.quantity)}</div>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 p-4 border-t space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span>$0.00</span>
          </div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        {order.status !== 'Cancelled' && (
          <Button variant="destructive" onClick={() => updateOrderStatus(order.id, 'Cancelled')}>
            Cancel Order
          </Button>
        )}
        {order.status === 'Processing' && (
          <Button onClick={() => updateOrderStatus(order.id, 'Shipped')}>
            Mark as Shipped
          </Button>
        )}
      </div>
    </div>
  );
};
