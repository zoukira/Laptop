import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, RefreshCw, Check, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Product } from '../data/products';
import { useProducts } from '../context/ProductContext';
import { formatCurrency, cn } from '../lib/utils';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Button asChild>
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm text-muted-foreground mb-8">
        <Link to="/" className="hover:text-primary">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-primary">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/3] bg-muted rounded-xl overflow-hidden border">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[product.image, product.image, product.image, product.image].map((img, idx) => (
              <button
                key={idx}
                className={cn(
                  "aspect-square rounded-lg overflow-hidden border-2 transition-colors",
                  activeImage === idx ? "border-primary" : "border-transparent hover:border-muted-foreground/25"
                )}
                onClick={() => setActiveImage(idx)}
              >
                <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("h-5 w-5", i < Math.floor(product.rating) ? "fill-current" : "text-muted")} />
                ))}
                <span className="text-foreground ml-2 font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">({product.reviews} reviews)</span>
              <span className="text-muted-foreground">•</span>
              <span className={cn(
                "font-medium",
                product.stock > 0 ? "text-green-600" : "text-red-600"
              )}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-primary">{formatCurrency(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">{formatCurrency(product.originalPrice)}</span>
              )}
            </div>
          </div>

          <div className="border-t border-b py-6 space-y-4">
            <p className="text-lg leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            <ul className="space-y-2">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/30 rounded-lg border">
              <div className="flex items-center gap-2 mb-1 font-medium">
                <Truck className="h-4 w-4 text-primary" />
                Free Shipping
              </div>
              <p className="text-xs text-muted-foreground">Arrives by {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg border">
              <div className="flex items-center gap-2 mb-1 font-medium">
                <ShieldCheck className="h-4 w-4 text-primary" />
                2 Year Warranty
              </div>
              <p className="text-xs text-muted-foreground">Included with purchase</p>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button size="lg" className="flex-1 text-lg h-14" onClick={() => addToCart(product)}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-6">
              <Heart className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-6">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Specs & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-6">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex justify-between py-3 border-b">
                <span className="font-medium capitalize text-muted-foreground">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="font-medium text-right">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-6">Why Buy From Us?</h2>
          <div className="space-y-6 bg-muted/30 p-6 rounded-xl border">
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-full h-fit">
                <RefreshCw className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">30-Day Money Back</h3>
                <p className="text-sm text-muted-foreground">Not satisfied? Return it within 30 days for a full refund, no questions asked.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-primary/10 p-3 rounded-full h-fit">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Certified Quality</h3>
                <p className="text-sm text-muted-foreground">Every unit passes a rigorous 40-point inspection process by certified technicians.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
