'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Minus, Plus, Heart, Share2, Truck, Shield, RotateCcw, Check, X, Link2, Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data';
import { useCart } from '@/components/CartProvider';
import { useWishlist } from '@/components/WishlistProvider';
import ProductCard from '@/components/ProductCard';
import toast from 'react-hot-toast';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'howToUse'>('description');
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!product) {
    notFound();
  }

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success(`تمت إضافة ${product.nameAr} للسلة`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    if (isInWishlist(product.id)) {
      toast.success('تمت الإزالة من قائمة الأمنيات');
    } else {
      toast.success('تمت الإضافة لقائمة الأمنيات');
    }
  };

  const handleShare = () => {
    setShareOpen(true);
  };

  const copyLink = () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success('تم نسخ الرابط');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `${product.nameAr} - ${product.price} ر.س`;

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const upsellProducts = products.filter((p) => p.price > product.price && p.id !== product.id).slice(0, 3);

  const inWishlist = isInWishlist(product.id);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-[#CB1A1D]">الرئيسية</Link>
          <span>/</span>
          <Link href="/categories" className="hover:text-[#CB1A1D]">التصنيفات</Link>
          <span>/</span>
          <Link href={`/${product.category}`} className="hover:text-[#CB1A1D]">{product.category === 'perfumes' ? 'العطور' : product.category}</Link>
          <span>/</span>
          <span className="text-[#0a0a0a]">{product.nameAr}</span>
        </nav>

        {/* Product Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.nameAr}
                className="w-full aspect-square object-cover rounded-2xl"
              />
              {discount > 0 && (
                <span className="absolute top-4 right-4 bg-[#CB1A1D] text-white text-sm font-bold px-4 py-2 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === i ? 'border-[#CB1A1D]' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <Link href={`/brand/${product.brandSlug}`} className="text-[#CB1A1D] text-sm font-medium hover:underline">
                {product.brand}
              </Link>
              <h1 className="text-3xl font-bold mt-2 mb-4">{product.nameAr}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-500">({product.reviews} تقييم)</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-[#CB1A1D]">{product.price} ر.س</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">{product.originalPrice} ر.س</span>
                )}
              </div>
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed">{product.descriptionAr}</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-green-600 font-medium">متوفر في المخزون</span>
                </>
              ) : (
                <span className="text-red-500 font-medium">غير متوفر</span>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-medium">الكمية:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all flex items-center justify-center gap-3"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                إضافة للسلة
              </button>
              <button
                onClick={handleToggleWishlist}
                className={`p-4 border-2 rounded-xl transition-colors ${
                  inWishlist
                    ? 'border-red-500 text-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-[#CB1A1D] hover:text-[#CB1A1D]'
                }`}
              >
                <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#CB1A1D] hover:text-[#CB1A1D] transition-colors"
              >
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-[#CB1A1D]" />
                <div>
                  <p className="font-medium">شحن مجاني</p>
                  <p className="text-sm text-gray-500">للطلبات فوق 200 ر.س</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-[#CB1A1D]" />
                <div>
                  <p className="font-medium">منتج أصلي 100%</p>
                  <p className="text-sm text-gray-500">ضمان الجودة</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-6 h-6 text-[#CB1A1D]" />
                <div>
                  <p className="font-medium">إرجاع مجاني</p>
                  <p className="text-sm text-gray-500">خلال 14 يوم</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Tabs */}
        <div className="mb-20">
          <div className="flex border-b mb-8">
            {[
              { key: 'description', label: 'الوصف' },
              { key: 'ingredients', label: 'المكونات' },
              { key: 'howToUse', label: 'طريقة الاستخدام' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-6 py-4 font-medium border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'border-[#CB1A1D] text-[#CB1A1D]'
                    : 'border-transparent text-gray-500 hover:text-[#0a0a0a]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose max-w-3xl"
          >
            {activeTab === 'description' && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.descriptionAr}</p>
            )}
            {activeTab === 'ingredients' && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.ingredients}</p>
            )}
            {activeTab === 'howToUse' && (
              <p className="text-gray-600 leading-relaxed text-lg">{product.howToUse}</p>
            )}
          </motion.div>
        </div>

        {/* Upsell Section */}
        {upsellProducts.length > 0 && (
          <section className="mb-20">
            <div className="bg-gradient-to-l from-[#CB1A1D]/10 to-[#0a0a0a]/10 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl font-bold mb-2">قد يعجبك أيضاً</h2>
              <p className="text-gray-600 mb-8">اكتشفي منتجات مشابهة بأفضل جودة</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {upsellProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Related Products */}
        <section>
          <h2 className="text-2xl font-bold mb-8">منتجات مشابهة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {shareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setShareOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-xl font-bold">مشاركة المنتج</h3>
                <button
                  onClick={() => setShareOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6">
                {/* Copy Link */}
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">نسخ الرابط</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={shareUrl}
                      readOnly
                      className="flex-1 px-4 py-3 bg-gray-50 border rounded-xl text-sm"
                    />
                    <button
                      onClick={copyLink}
                      className={`px-4 py-3 rounded-xl font-medium transition-colors ${
                        copied
                          ? 'bg-green-500 text-white'
                          : 'bg-[#CB1A1D] text-white hover:bg-opacity-90'
                      }`}
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Link2 className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Social Media */}
                <p className="text-sm text-gray-500 mb-4">مشاركة عبر</p>
                <div className="grid grid-cols-4 gap-4">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                  >
                    <Facebook className="w-6 h-6" />
                    <span className="text-xs font-medium">Facebook</span>
                  </a>
                  <a
                    href={`https://www.instagram.com/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 text-white rounded-xl hover:opacity-90 transition-opacity"
                  >
                    <Instagram className="w-6 h-6" />
                    <span className="text-xs font-medium">Instagram</span>
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-sky-500 text-white rounded-xl hover:bg-sky-600 transition-colors"
                  >
                    <Twitter className="w-6 h-6" />
                    <span className="text-xs font-medium">Twitter</span>
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <span className="text-xs font-medium">WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
