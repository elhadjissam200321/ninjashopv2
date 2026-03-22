'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { categories, products } from '@/data';
import ProductCard from '@/components/ProductCard';

export default function CategoriesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-l from-primary to-secondary" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600')] bg-cover bg-center opacity-20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center text-white"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">التصنيفات</h1>
          <p className="text-xl text-white/80">تصفحي منتجاتنا المميزة</p>
        </motion.div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/${cat.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl aspect-square">
                    <img
                      src={cat.image}
                      alt={cat.nameAr}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-white text-xl font-bold mb-1">{cat.nameAr}</h3>
                      <p className="text-white/70 text-sm">{cat.productCount} منتج</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* All Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-center">جميع المنتجات</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
