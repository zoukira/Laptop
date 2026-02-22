import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useProducts } from '../context/ProductContext';

export const AdminPage = () => {
  const { products } = useProducts();
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <Button>Add New Product</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Sales</h3>
          <p className="text-3xl font-bold">$12,345.00</p>
        </div>
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Active Orders</h3>
          <p className="text-3xl font-bold">24</p>
        </div>
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Products</h3>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b font-medium">Recent Products</div>
        <div className="divide-y">
          {products.slice(0, 5).map((product) => (
            <div key={product.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 bg-muted rounded overflow-hidden">
                  <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">{product.name}</h4>
                  <p className="text-xs text-muted-foreground">{product.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">${product.price}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t text-center">
          <Button variant="link" asChild>
            <Link to="/shop">View All Products</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
