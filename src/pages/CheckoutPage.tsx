import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../lib/utils';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Link } from 'react-router-dom';
import { CheckCircle, Truck, CreditCard, Lock } from 'lucide-react';

export const CheckoutPage = () => {
  const { cart, cartTotal } = useCart();
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState('standard');

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Button asChild>
          <Link to="/shop">Start Shopping</Link>
        </Button>
      </div>
    );
  }

  const shippingCost = shippingMethod === 'express' ? 25 : shippingMethod === 'priority' ? 15 : 0;
  const tax = cartTotal * 0.08; // 8% tax
  const total = cartTotal + shippingCost + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Steps Indicator */}
          <div className="flex items-center justify-between mb-8">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className="h-8 w-8 rounded-full border-2 flex items-center justify-center font-bold">1</div>
              <span>Shipping</span>
            </div>
            <div className="h-px bg-border flex-1 mx-4" />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className="h-8 w-8 rounded-full border-2 flex items-center justify-center font-bold">2</div>
              <span>Payment</span>
            </div>
            <div className="h-px bg-border flex-1 mx-4" />
            <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className="h-8 w-8 rounded-full border-2 flex items-center justify-center font-bold">3</div>
              <span>Review</span>
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
              <h2 className="text-xl font-semibold">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="First Name" />
                <Input placeholder="Last Name" />
                <Input placeholder="Email Address" className="col-span-2" />
                <Input placeholder="Street Address" className="col-span-2" />
                <Input placeholder="Apartment, suite, etc." className="col-span-2" />
                <Input placeholder="City" />
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="State" />
                  <Input placeholder="ZIP Code" />
                </div>
                <Input placeholder="Phone Number" className="col-span-2" />
              </div>

              <h2 className="text-xl font-semibold pt-4">Shipping Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${shippingMethod === 'standard' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} className="accent-primary" />
                    <div>
                      <span className="font-medium block">Standard Shipping (USPS)</span>
                      <span className="text-sm text-muted-foreground">5-7 Business Days</span>
                    </div>
                  </div>
                  <span className="font-bold">Free</span>
                </label>
                <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${shippingMethod === 'priority' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" checked={shippingMethod === 'priority'} onChange={() => setShippingMethod('priority')} className="accent-primary" />
                    <div>
                      <span className="font-medium block">Priority Shipping (UPS)</span>
                      <span className="text-sm text-muted-foreground">3-5 Business Days</span>
                    </div>
                  </div>
                  <span className="font-bold">$15.00</span>
                </label>
                <label className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${shippingMethod === 'express' ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} className="accent-primary" />
                    <div>
                      <span className="font-medium block">Express Shipping (FedEx)</span>
                      <span className="text-sm text-muted-foreground">1-2 Business Days</span>
                    </div>
                  </div>
                  <span className="font-bold">$25.00</span>
                </label>
              </div>

              <div className="flex justify-end pt-4">
                <Button size="lg" onClick={() => setStep(2)}>Continue to Payment</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
              <h2 className="text-xl font-semibold">Payment Method</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors border-primary bg-primary/5">
                  <CreditCard className="h-6 w-6 mb-2" />
                  <span className="text-sm font-medium">Card</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
                  <span className="font-bold text-lg mb-1">PayPal</span>
                  <span className="text-xs text-muted-foreground">PayPal</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 border rounded-lg hover:border-primary hover:bg-primary/5 transition-colors">
                  <span className="font-bold text-lg mb-1">Klarna.</span>
                  <span className="text-xs text-muted-foreground">Installments</span>
                </button>
              </div>

              <div className="space-y-4 p-6 border rounded-lg bg-muted/20">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">Credit Card Details</h3>
                  <div className="flex gap-2">
                    <div className="h-6 w-10 bg-white rounded border"></div>
                    <div className="h-6 w-10 bg-white rounded border"></div>
                    <div className="h-6 w-10 bg-white rounded border"></div>
                  </div>
                </div>
                <Input placeholder="Card Number" />
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="MM / YY" />
                  <Input placeholder="CVC" />
                </div>
                <Input placeholder="Cardholder Name" />
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                <Button size="lg" onClick={() => setStep(3)}>Review Order</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-green-900">Almost there!</h3>
                  <p className="text-sm text-green-700">Please review your order details before placing it.</p>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <div className="bg-muted px-4 py-3 border-b font-medium">Order Items</div>
                <div className="divide-y">
                  {cart.map((item) => (
                    <div key={item.id} className="p-4 flex gap-4">
                      <div className="h-16 w-16 bg-muted rounded overflow-hidden">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="font-medium text-sm">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button size="lg" className="bg-green-600 hover:bg-green-700">Place Order</Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Lock className="h-3 w-3" />
                Secure Checkout with SSL Encryption
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Truck className="h-3 w-3" />
                Fast Delivery Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
