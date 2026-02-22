export interface Product {
  id: string;
  name: string;
  brand: string;
  model?: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  video?: string;
  category: string;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    gpu: string;
    screen: string;
    displayType: string;
    battery: string;
    weight: string;
    condition: string;
  };
  shipping: string;
  stock: number;
  description: string;
  features: string[];
  tags?: string[];
  createdAt?: string;
  status: 'Published' | 'Draft';
}

export const products: Product[] = [];

export const filterOptions = {
  price: [
    { label: "Under $500", value: "0-500" },
    { label: "$500 - $1000", value: "500-1000" },
    { label: "$1000 - $1500", value: "1000-1500" },
    { label: "Premium $1500+", value: "1500-10000" },
  ],
  ram: ["4GB", "8GB", "16GB", "32GB", "64GB"],
  cpu: ["Intel Core i3", "Intel Core i5", "Intel Core i7", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7", "AMD Ryzen 9", "Apple M1", "Apple M2", "Apple M3"],
  gpu: ["Integrated Graphics", "NVIDIA GTX Series", "RTX 3050", "RTX 3060", "RTX 3070", "RTX 4050", "RTX 4060", "RTX 4070", "AMD Radeon Series"],
  storage: ["256GB", "512GB", "1TB", "2TB+"],
  screen: ["13\"", "13.5\"", "13.6\"", "14\"", "15.6\"", "16\"", "17.3\""],
  displayType: ["FHD", "QHD", "4K", "OLED", "Touchscreen", "Liquid Retina"],
  battery: ["5-8 hours", "8-12 hours", "12+ hours"],
  weight: ["Ultra-light (<1.3kg)", "Standard", "Gaming Heavy"],
  condition: ["New", "Refurbished Grade A", "Refurbished Grade B", "Open Box"],
  brand: ["Dell", "HP", "Lenovo", "ASUS", "Apple", "MSI", "Acer", "Razer"],
  rating: ["4★ & Up", "4.5★ & Up"],
  shipping: ["2-Day", "3-5 Days", "7+ Days"],
};
