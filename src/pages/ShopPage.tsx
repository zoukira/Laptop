import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ProductCard } from '../components/ProductCard';
import { filterOptions, Product } from '../data/products';
import { useProducts } from '../context/ProductContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const ShopPage = () => {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);

  // Extract filters from URL
  const currentFilters: Record<string, string[]> = useMemo(() => {
    const filters: Record<string, string[]> = {};
    for (const [key, value] of searchParams.entries()) {
      if (key === 'price_min' || key === 'price_max' || key === 'search') continue;
      if (!filters[key]) filters[key] = [];
      filters[key].push(value);
    }
    return filters;
  }, [searchParams]);

  const searchQuery = searchParams.get('search') || '';

  // Filter Logic
  const filteredProducts = useMemo(() => {
    console.log('All Products:', products);
    return products.filter((product) => {
      // Status Check
      if (product.status !== 'Published') return false;

      // Search
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Price
      const minPrice = Number(searchParams.get('price_min')) || 0;
      const maxPrice = Number(searchParams.get('price_max')) || 100000;
      if (product.price < minPrice || product.price > maxPrice) return false;

      // Categories & Specs
      for (const [key, values] of Object.entries(currentFilters)) {
        if (values.length === 0) continue;

        if (key === 'category') {
          if (!values.includes(product.category)) return false;
        } else if (key === 'brand') {
          if (!values.includes(product.brand)) return false;
        } else if (key === 'condition') {
           // Exact match for condition
           if (!values.includes(product.specs.condition)) return false;
        } else if (key === 'rating') {
           const minRating = parseFloat(values[0].split(' ')[0]);
           if (product.rating < minRating) return false;
        } else if (key in product.specs) {
          // Flexible matching for specs (e.g. "16GB" in "16GB DDR5")
          const specValue = String((product.specs as any)[key]);
          // Check if ANY of the selected filter values are contained in the product spec
          const match = values.some(val => specValue.toLowerCase().includes(val.toLowerCase()));
          if (!match) return false;
        }
      }

      return true;
    });
  }, [currentFilters, searchParams, searchQuery, products]);

  const toggleFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    const currentValues = newParams.getAll(key);
    
    if (currentValues.includes(value)) {
      newParams.delete(key);
      currentValues.filter(v => v !== value).forEach(v => newParams.append(key, v));
    } else {
      newParams.append(key, value);
    }
    setSearchParams(newParams);
  };

  const setPriceFilter = (min: number, max: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('price_min', min.toString());
    newParams.set('price_max', max.toString());
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Shop Laptops</h1>
          <Button variant="outline" onClick={() => setIsMobileFiltersOpen(true)}>
            <Filter className="mr-2 h-4 w-4" /> Filters
          </Button>
        </div>

        {/* Filters Sidebar */}
        <aside className={cn(
          "fixed inset-0 z-50 bg-background p-6 overflow-y-auto transition-transform duration-300 md:relative md:inset-auto md:bg-transparent md:p-0 md:w-64 md:block md:transform-none md:overflow-visible",
          isMobileFiltersOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}>
          <div className="flex justify-between items-center mb-6 md:hidden">
            <h2 className="text-xl font-bold">Filters</h2>
            <Button variant="ghost" size="icon" onClick={() => setIsMobileFiltersOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Filters</h3>
              {(Array.from(searchParams.entries()).length > 0) && (
                <Button variant="link" className="text-xs h-auto p-0 text-muted-foreground" onClick={clearFilters}>
                  Clear All
                </Button>
              )}
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Price Range</h4>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  className="h-8 text-xs"
                  value={searchParams.get('price_min') || ''}
                  onChange={(e) => setPriceFilter(Number(e.target.value), Number(searchParams.get('price_max')) || 10000)}
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  className="h-8 text-xs"
                  value={searchParams.get('price_max') || ''}
                  onChange={(e) => setPriceFilter(Number(searchParams.get('price_min')) || 0, Number(e.target.value))}
                />
              </div>
            </div>

            {/* Dynamic Filters */}
            {Object.entries(filterOptions).map(([key, options]) => (
              <div key={key} className="border-t pt-4">
                <details className="group" open={['category', 'brand', 'price'].includes(key)}>
                  <summary className="flex justify-between items-center cursor-pointer list-none text-sm font-medium mb-2">
                    <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-2 pl-1">
                    {options.map((option: any) => {
                      const value = typeof option === 'string' ? option : option.value;
                      const label = typeof option === 'string' ? option : option.label;
                      const isChecked = searchParams.getAll(key).includes(value);
                      
                      return (
                        <label key={value} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-primary focus:ring-primary"
                            checked={isChecked}
                            onChange={() => toggleFilter(key, value)}
                          />
                          <span className={cn(isChecked && "font-medium text-primary")}>{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredProducts.length}</span> results
            </p>
            {/* Sort Dropdown could go here */}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/30 rounded-lg">
              <h3 className="text-lg font-medium">No products found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or search query.</p>
              <Button onClick={clearFilters}>Clear Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
