'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '@/components/WishlistProvider';
import { useCart } from '@/components/CartProvider';
import ProductCard from '@/components/ProductCard';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  const handleAddToCart = (product: any) => {
    addItem(product);
    toast.success('تمت الإضافة للسلة');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-gray-300" />
          </div>
          <h1 className="text-2xl font-bold mb-4">قائمة الأمنيات فارغة</h1>
          <p className="text-gray-500 mb-8">
            لم تضفي أي منتجات إلى قائمة أمنياتك بعد. تصفحي منتجاتنا وأضيفي ما يعجبك!
          </p>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 bg-[#CB1A1D] text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all"
          >
            تصفح المنتجات
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">قائمة أمنياتي</h1>
          <p className="text-gray-600">لديك {items.length} منتج في قائمة أمنياتك</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative group"
            >
              <ProductCard product={product} />
              <button
                onClick={() => removeItem(product.id)}
                className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all z-10"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleAddToCart(product)}
                className="absolute bottom-24 right-4 left-4 bg-[#CB1A1D] text-white py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                إضافة للسلة
              </button>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-[#CB1A1D] font-medium hover:underline"
          >
            تصفح المزيد من المنتجات
          </Link>
        </div>
      </div>
    </div>
  );
}
