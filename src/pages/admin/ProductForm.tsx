import React, { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { useProducts } from '../../context/ProductContext';
import { Product } from '../../data/products';
import { useNavigate, useParams } from 'react-router-dom';
import { Trash2, Plus, ArrowLeft, Upload, X } from 'lucide-react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  brand: z.string().min(1, "Brand is required"),
  model: z.string().optional(),
  price: z.number().min(0, "Price must be positive"),
  stock: z.number().min(0, "Stock must be positive"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(10, "Description is required"),
  image: z.string().min(1, "Main image is required"),
  images: z.array(z.string()).optional(),
  video: z.string().optional(),
  specs: z.object({
    cpu: z.string().min(1, "CPU is required"),
    ram: z.string().min(1, "RAM is required"),
    storage: z.string().min(1, "Storage is required"),
    gpu: z.string().min(1, "GPU is required"),
    screen: z.string().min(1, "Screen size is required"),
    displayType: z.string().min(1, "Display type is required"),
    battery: z.string().min(1, "Battery life is required"),
    weight: z.string().min(1, "Weight is required"),
    condition: z.string().min(1, "Condition is required"),
  }),
  shipping: z.string().min(1, "Shipping speed is required"),
  features: z.array(z.string()).min(1, "At least one feature is required"),
  tags: z.string().optional(),
  status: z.enum(['Published', 'Draft']),
});

type ProductFormData = z.infer<typeof productSchema>;

const BRANDS = ["Dell", "HP", "Lenovo", "ASUS", "Apple", "MSI", "Acer", "Razer", "Samsung", "Microsoft", "LG"];
const CATEGORIES = ["Gaming", "Business", "Student", "Ultrabook", "Creator", "2-in-1", "Apple", "Refurbished", "Travel", "Work From Home", "Workstation"];
const CONDITIONS = ["New", "Refurbished Grade A", "Refurbished Grade B", "Open Box", "Used - Good"];
const SHIPPING_OPTIONS = ["2-Day", "3-5 Days", "7+ Days", "2 Weeks", "1 Month", "2 Months", "3 Months"];

export const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addProduct, updateProduct, getProduct } = useProducts();
  const isEditMode = !!id;
  
  const existingProduct = id ? getProduct(id) : undefined;

  const { register, control, handleSubmit, setValue, watch, formState: { errors } } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: existingProduct ? {
      ...existingProduct,
      tags: existingProduct.tags?.join(', '),
    } : {
      name: '',
      price: 0,
      stock: 0,
      description: '',
      image: '',
      features: [''],
      specs: {
        condition: 'New',
      },
      shipping: '3-5 Days',
      status: 'Published',
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "features" as never,
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setValue(field, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: ProductFormData) => {
    const formattedData: any = {
      ...data,
      rating: existingProduct?.rating || 0,
      reviews: existingProduct?.reviews || 0,
      tags: data.tags ? (data.tags as string).split(',').map(t => t.trim()) : [],
    };

    if (isEditMode && id) {
      updateProduct(id, formattedData);
    } else {
      addProduct(formattedData);
    }
    navigate('/admin/products');
  };

  const mainImage = watch('image');

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" onClick={() => navigate('/admin/products')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white p-8 rounded-xl border shadow-sm">
        
        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Product Name</label>
            <Input {...register('name')} placeholder="e.g. Razer Blade 16" />
            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Brand</label>
            <Input list="brands" {...register('brand')} placeholder="Select or type brand..." />
            <datalist id="brands">
              {BRANDS.map(b => <option key={b} value={b} />)}
            </datalist>
            {errors.brand && <span className="text-xs text-red-500">{errors.brand.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Model (Optional)</label>
            <Input {...register('model')} placeholder="e.g. RZ09-0483" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <Input list="categories" {...register('category')} placeholder="Select or type category..." />
            <datalist id="categories">
              {CATEGORIES.map(c => <option key={c} value={c} />)}
            </datalist>
            {errors.category && <span className="text-xs text-red-500">{errors.category.message}</span>}
          </div>
        </div>

        {/* Pricing & Stock */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Price ($)</label>
            <Input type="number" step="0.01" {...register('price', { valueAsNumber: true })} />
            {errors.price && <span className="text-xs text-red-500">{errors.price.message}</span>}
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Stock Quantity</label>
            <Input type="number" {...register('stock', { valueAsNumber: true })} />
            {errors.stock && <span className="text-xs text-red-500">{errors.stock.message}</span>}
          </div>
        </div>

        {/* Media */}
        <div className="space-y-4">
          <h3 className="font-semibold border-b pb-2">Media</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Main Image</label>
              <div className="flex gap-4 items-start">
                <div className="flex-1">
                  <Input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleImageUpload(e, 'image')} 
                  />
                  <p className="text-xs text-muted-foreground mt-1">Upload from computer</p>
                </div>
                {mainImage && (
                  <div className="h-20 w-20 rounded border overflow-hidden relative group">
                    <img src={mainImage} alt="Preview" className="h-full w-full object-cover" />
                    <button 
                      type="button"
                      onClick={() => setValue('image', '')}
                      className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-6 w-6 text-white" />
                    </button>
                  </div>
                )}
              </div>
              {errors.image && <span className="text-xs text-red-500">{errors.image.message}</span>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Video (Optional)</label>
              <Input 
                type="file" 
                accept="video/*" 
                onChange={(e) => handleImageUpload(e, 'video')} 
              />
              <p className="text-xs text-muted-foreground mt-1">Upload from computer</p>
            </div>
          </div>
        </div>

        {/* Specs */}
        <div className="space-y-4">
          <h3 className="font-semibold border-b pb-2">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">CPU</label>
              <Input {...register('specs.cpu')} placeholder="e.g. Intel Core i9-13900H" />
              {errors.specs?.cpu && <span className="text-xs text-red-500">{errors.specs.cpu.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">RAM</label>
              <Input {...register('specs.ram')} placeholder="e.g. 32GB DDR5" />
              {errors.specs?.ram && <span className="text-xs text-red-500">{errors.specs.ram.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">GPU</label>
              <Input {...register('specs.gpu')} placeholder="e.g. NVIDIA RTX 4070" />
              {errors.specs?.gpu && <span className="text-xs text-red-500">{errors.specs.gpu.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Storage</label>
              <Input {...register('specs.storage')} placeholder="e.g. 1TB NVMe SSD" />
              {errors.specs?.storage && <span className="text-xs text-red-500">{errors.specs.storage.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Screen Size</label>
              <Input {...register('specs.screen')} placeholder='e.g. 16"' />
              {errors.specs?.screen && <span className="text-xs text-red-500">{errors.specs.screen.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Display Type</label>
              <Input {...register('specs.displayType')} placeholder="e.g. QHD+ 240Hz OLED" />
              {errors.specs?.displayType && <span className="text-xs text-red-500">{errors.specs.displayType.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Battery Life</label>
              <Input {...register('specs.battery')} placeholder="e.g. 8-10 hours" />
              {errors.specs?.battery && <span className="text-xs text-red-500">{errors.specs.battery.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Weight</label>
              <Input {...register('specs.weight')} placeholder="e.g. 2.4 kg" />
              {errors.specs?.weight && <span className="text-xs text-red-500">{errors.specs.weight.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Condition</label>
              <Input list="conditions" {...register('specs.condition')} placeholder="Select or type condition..." />
              <datalist id="conditions">
                {CONDITIONS.map(c => <option key={c} value={c} />)}
              </datalist>
              {errors.specs?.condition && <span className="text-xs text-red-500">{errors.specs.condition.message}</span>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Shipping Speed</label>
              <Input list="shipping" {...register('shipping')} placeholder="Select or type shipping speed..." />
              <datalist id="shipping">
                {SHIPPING_OPTIONS.map(s => <option key={s} value={s} />)}
              </datalist>
              {errors.shipping && <span className="text-xs text-red-500">{errors.shipping.message}</span>}
            </div>
          </div>
        </div>

        {/* Description & Features */}
        <div className="space-y-4">
          <h3 className="font-semibold border-b pb-2">Details</h3>
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <ReactQuill 
                  theme="snow" 
                  value={field.value} 
                  onChange={field.onChange} 
                  className="bg-white"
                  modules={{
                    toolbar: [
                      [{ 'header': [1, 2, false] }],
                      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
                      [{ 'color': [] }, { 'background': [] }],
                      ['link', 'clean']
                    ],
                  }}
                />
              )}
            />
            {errors.description && <span className="text-xs text-red-500">{errors.description.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Features</label>
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <Input {...register(`features.${index}` as const)} placeholder="Feature highlight" />
                <Button type="button" variant="outline" size="icon" onClick={() => remove(index)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" size="sm" onClick={() => append("")} className="mt-2">
              <Plus className="h-4 w-4 mr-2" /> Add Feature
            </Button>
            {errors.features && <span className="text-xs text-red-500">{errors.features.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Tags (Comma separated)</label>
            <Input {...register('tags')} placeholder="gaming, rtx, 144hz" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <select {...register('status')} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => navigate('/admin/products')}>Cancel</Button>
          <Button type="submit">{isEditMode ? 'Update Product' : 'Create Product'}</Button>
        </div>
      </form>
    </div>
  );
};
