'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Star, MapPin, Calendar } from 'lucide-react';
import Link from 'next/link';
import { brands, products } from '@/data';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';

export default function BrandDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const brand = brands.find((b) => b.slug === slug);
  
  if (!brand) {
    notFound();
  }

  const brandProducts = products.filter((p) => p.brandSlug === slug);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px]">
        <img
          src={brand.coverImage}
          alt={brand.nameAr}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end gap-6"
          >
            <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-xl">
              <span className="text-2xl font-bold">{brand.nameAr}</span>
            </div>
            <div className="flex-1">
              <h1 className="text-5xl font-bold text-white mb-4">{brand.nameAr}</h1>
              <p className="text-white/80 text-lg max-w-2xl">{brand.descriptionAr}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">{brandProducts.length}</p>
              <p className="text-gray-500">منتج</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">4.8</p>
              <p className="text-gray-500">متوسط التقييم</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">2020</p>
              <p className="text-gray-500">سنة التأسيس</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-3xl font-bold mb-6">عن الماركة</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {brand.descriptionAr}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm">المملكة العربية السعودية</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm">تأسست 2020</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">منتجات {brand.nameAr}</h2>
              <p className="text-gray-600">{brandProducts.length} منتج</p>
            </div>
            <div className="flex gap-4">
              <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium">الكل</button>
              <button className="px-4 py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors">الأكثر مبيعاً</button>
              <button className="px-4 py-2 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors">الأحدث</button>
            </div>
          </div>

          {brandProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {brandProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">لا توجد منتجات حالياً</p>
            </div>
          )}
        </div>
      </section>

      {/* Related Brands */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">ماركات مشابهة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {brands.filter((b) => b.id !== brand.id && b.featured).slice(0, 4).map((b) => (
              <Link key={b.id} href={`/brand/${b.slug}`} className="group">
                <div className="bg-white rounded-xl p-6 hover:shadow-lg transition-all">
                  <div className="aspect-video flex items-center justify-center mb-3">
                    <span className="font-bold text-lg">{b.nameAr}</span>
                  </div>
                  <p className="text-center text-gray-500 text-sm">{b.products.length} منتج</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
