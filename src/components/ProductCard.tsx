'use client';

import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from './CartProvider';
import { useWishlist } from './WishlistProvider';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success('تمت الإضافة للسلة');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (isInWishlist(product.id)) {
      toast.success('تمت الإزالة من قائمة الأمنيات');
    } else {
      toast.success('تمت الإضافة لقائمة الأمنيات');
    }
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group">
      <Link href={`/product/${product.id}`} className="block">
        <motion.div
          whileHover={{ y: -5 }}
          className="relative overflow-hidden rounded-2xl bg-gray-50 aspect-square mb-4"
        >
          <img
            src={product.images[0]}
            alt={product.nameAr}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
            {discount > 0 && (
              <span className="bg-[#CB1A1D] text-white text-xs font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
            {product.new && (
              <span className="bg-[#0a0a0a] text-white text-xs font-bold px-3 py-1 rounded-full">
                جديد
              </span>
            )}
          </div>

          {/* Bottom Buttons - Always Visible */}
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex gap-2">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-white text-[#0a0a0a] py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-[#CB1A1D] hover:text-white transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                إضافة للسلة
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all flex-shrink-0 ${
                  inWishlist 
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 text-gray-600 hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="space-y-2">
          <p className="text-xs text-gray-500">{product.brand}</p>
          <h3 className="font-bold text-[#0a0a0a] line-clamp-2">{product.nameAr}</h3>
          
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-xs text-gray-500 mr-1">({product.reviews})</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#CB1A1D]">{product.price} ر.س</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {product.originalPrice} ر.س
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
