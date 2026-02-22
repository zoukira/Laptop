import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  brand: string;
  model?: string;
  description: string;
  images: string[];
  videoUrl?: string;
  price: number;
  salePrice?: number;
  stock: number;
  condition: 'Brand New' | 'Refurbished Grade A' | 'Refurbished Grade B' | 'Open Box';
  cpu?: string;
  ram?: string;
  gpu?: string;
  storageType?: 'HDD' | 'SATA SSD' | 'NVMe SSD';
  storageSize?: string;
  screenSize?: string;
  displayType?: 'FHD' | 'QHD' | '4K' | 'OLED' | 'Touchscreen';
  batteryLife?: string;
  weight?: string;
  shippingTime?: string;
  warranty?: string;
  category?: string;
  subCategory?: string;
  rating: number;
  reviewsCount: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true, required: true },
  brand: { type: String, index: true },
  model: { type: String },
  description: { type: String },
  images: [{ type: String }],
  videoUrl: { type: String },
  price: { type: Number, required: true, index: true },
  salePrice: { type: Number },
  stock: { type: Number, default: 0 },
  condition: { 
    type: String, 
    enum: ['Brand New', 'Refurbished Grade A', 'Refurbished Grade B', 'Open Box'],
    index: true 
  },
  cpu: { type: String, index: true },
  ram: { type: String, index: true },
  gpu: { type: String, index: true },
  storageType: { type: String, enum: ['HDD', 'SATA SSD', 'NVMe SSD'] },
  storageSize: { type: String },
  screenSize: { type: String },
  displayType: { type: String, enum: ['FHD', 'QHD', '4K', 'OLED', 'Touchscreen'] },
  batteryLife: { type: String },
  weight: { type: String },
  shippingTime: { type: String },
  warranty: { type: String },
  category: { type: String, index: true },
  subCategory: { type: String },
  rating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: false },
}, {
  timestamps: true
});

// Compound indexes for common filter combinations could be added here if needed
// ProductSchema.index({ category: 1, price: 1 });

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
