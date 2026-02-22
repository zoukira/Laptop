import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../data/products';
import { formatCurrency } from '../lib/utils';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-card rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full overflow-hidden">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.specs?.condition && product.specs.condition !== 'New' && (
          <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded border border-amber-200">
            {product.specs.condition}
          </span>
        )}
        {product.originalPrice && (
          <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded border border-red-200">
            Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </span>
        )}
      </div>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="mb-2 text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {product.brand} • {product.category}
        </div>
        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="font-semibold text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-muted'}`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
        </div>

        {/* Specs Preview */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-xs text-muted-foreground mb-4">
          <div className="truncate">CPU: {product.specs?.cpu || 'N/A'}</div>
          <div className="truncate">RAM: {product.specs?.ram || 'N/A'}</div>
          <div className="truncate">SSD: {product.specs?.storage || 'N/A'}</div>
          <div className="truncate">GPU: {product.specs?.gpu || 'N/A'}</div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-foreground">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>
          <Button size="sm" onClick={() => addToCart(product)} className="shrink-0">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};
