import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle, Truck, ShieldCheck, RefreshCw, Star, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const CATEGORIES_ROTATION = [
  { label: "View Gaming Laptops", url: "/shop?category=Gaming" },
  { label: "View Business Laptops", url: "/shop?category=Business" },
  { label: "View Creator Laptops", url: "/shop?category=Creator" },
];

export const HomePage = () => {
  const { products } = useProducts();
  const bestSellers = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);
  const [categoryIndex, setCategoryIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCategoryIndex((prev) => (prev + 1) % CATEGORIES_ROTATION.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-20" />
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-6"
          >
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary-foreground rounded-full text-sm font-medium border border-primary/30 backdrop-blur-sm">
              New Arrivals 2026
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Power Your Potential with <span className="text-primary">Next-Gen Tech</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-xl">
              Discover the ultimate collection of gaming, business, and creative laptops.
              Unbeatable prices on top brands like Razer, Apple, Dell, and more.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white active:scale-95 transition-transform" asChild>
                <Link to="/shop">Shop Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 active:scale-95 transition-transform min-w-[200px]" asChild>
                <Link to={CATEGORIES_ROTATION[categoryIndex].url}>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={categoryIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {CATEGORIES_ROTATION[categoryIndex].label}
                    </motion.span>
                  </AnimatePresence>
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-8 border-y border-slate-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Free Shipping</h3>
              <p className="text-xs text-muted-foreground">On all US orders over $500</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-full">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Secure Payment</h3>
              <p className="text-xs text-muted-foreground">100% secure checkout</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-full">
              <RefreshCw className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">30-Day Returns</h3>
              <p className="text-xs text-muted-foreground">Money back guarantee</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
              <Zap className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">24/7 Support</h3>
              <p className="text-xs text-muted-foreground">Expert tech assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Shop by Category</h2>
          <Link to="/shop" className="text-primary hover:underline text-sm font-medium flex items-center">
            View All <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/shop?category=Gaming" className="group relative overflow-hidden rounded-2xl aspect-[16/9]">
            <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=800" alt="Gaming" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Gaming Laptops</h3>
              <p className="text-slate-300 text-sm">High performance for pro gamers</p>
            </div>
          </Link>
          <Link to="/shop?category=Business" className="group relative overflow-hidden rounded-2xl aspect-[16/9]">
            <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800" alt="Business" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Business & Professional</h3>
              <p className="text-slate-300 text-sm">Reliability meets productivity</p>
            </div>
          </Link>
          <Link to="/shop?category=Student" className="group relative overflow-hidden rounded-2xl aspect-[16/9]">
            <img src="https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&q=80&w=800" alt="Student" className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Student & Creative</h3>
              <p className="text-slate-300 text-sm">Power for your imagination</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Best Sellers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Promo Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-slate-900 rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay" />
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-16 relative z-10">
            <div className="space-y-6">
              <span className="text-primary font-bold tracking-wider uppercase text-sm">Limited Time Offer</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white">Upgrade Your Setup Today</h2>
              <p className="text-slate-300 text-lg">Get up to 30% off on select gaming laptops and accessories. Don't miss out on our biggest sale of the season.</p>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/shop">Shop the Sale</Link>
              </Button>
            </div>
            <div className="hidden md:block">
              <img src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=800" alt="Laptop" className="rounded-xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Deals */}
      {newArrivals.length > 0 && (
        <section className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Weekly Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-slate-600 mb-6">"Absolutely amazing service! The laptop arrived in perfect condition and the shipping was incredibly fast. Highly recommend TechVault for anyone looking for quality tech."</p>
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-600">
                    {['JD', 'MS', 'AK'][i-1]}
                  </div>
                  <div>
                    <h4 className="font-semibold">John Doe</h4>
                    <p className="text-xs text-muted-foreground">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
