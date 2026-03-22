'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { celebrities, brands } from '@/data';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';

export default function CelebrityDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const celebrity = celebrities.find((c) => c.slug === slug);
  
  if (!celebrity) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px]">
        <img
          src={celebrity.coverImage}
          alt={celebrity.nameAr}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-end gap-8"
          >
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-white shadow-2xl flex-shrink-0">
              <img
                src={celebrity.image}
                alt={celebrity.nameAr}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{celebrity.nameAr}</h1>
              <p className="text-white/80 text-lg max-w-2xl mb-6">{celebrity.bioAr}</p>
              <div className="flex gap-4">
                {celebrity.socialLinks.instagram && (
                  <a
                    href={celebrity.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {celebrity.socialLinks.snapchat && (
                  <a
                    href={`https://snapchat.com/add/${celebrity.socialLinks.snapchat}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.404.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06-.06.149-.105.24-.164.269-.18.613-.39 1.074-.599.826-.375 1.226-.72 1.226-1.308 0-.405-.269-.81-.793-1.209-.12-.089-.24-.18-.36-.255-.42-.27-.96-.435-1.83-.563-.27-.224-.39-.435-.36-.675.06-.495.39-.87.87-.87.45 0 .81.255.81.255.426.27.975.45 1.593.585.24.06.45.015.63-.105.269-.195.39-.405.39-.645 0-.18-.06-.36-.165-.54-.03-.044-.06-.09-.09-.149.015.015.015.03.03.06.135.21.3.435.48.645.39.45.899.705 1.507.705.75 0 1.32-.225 1.684-.645.375-.42.525-.96.525-1.605 0-.75-.195-1.365-.57-1.809-.375-.45-.915-.675-1.574-.675-.48 0-.93.075-1.349.24-.105.045-.195.075-.3.105-.089-.015-.165-.03-.24-.045-.24-.06-.36-.225-.42-.375-.06-.135-.105-.3-.18-.465-.075-.15-.18-.285-.3-.405-.12-.12-.27-.18-.42-.18-.165 0-.33.075-.465.24-.135.165-.24.39-.24.63 0 .18.06.36.18.525.015.015.015.03.03.045-.3.135-.57.3-.81.495-.54.39-.945.87-1.245 1.366-.015.03-.03.06-.045.09-.24-.075-.51-.12-.795-.12-.959 0-1.709.793-1.709 1.679 0 .585.345 1.095.885 1.395-.06.21-.105.42-.135.645-.015.045-.015.075-.015.12 0 .3.135.57.375.78.015.015.03.03.045.045-.015.03-.015.075-.015.105-.03.135-.03.27 0 .39.075.405.36.75.735.93.029.015.059.015.104.015.21.03.435.015.645-.03.015 0 .03.015.045.015-.015.03-.015.06-.03.105-.015.045-.015.09-.015.15.015.06.03.12.06.18.18.48.585.809 1.095.809.12 0 .24-.015.36-.06.39-.135.72-.48.81-.885.09-.405-.09-.825-.42-1.02-.18-.105-.27-.3-.24-.48.045-.24.18-.405.18-.615 0-.135-.03-.285-.09-.435l-.006.003z"/>
                    </svg>
                  </a>
                )}
                {celebrity.socialLinks.twitter && (
                  <a
                    href={celebrity.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Brands */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold mb-8">الماركات المميزة</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {celebrity.featuredBrands.map((brand, i) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link href={`/brand/${brand.slug}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl aspect-square">
                      <img
                        src={brand.coverImage}
                        alt={brand.nameAr}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <h3 className="text-white font-bold">{brand.nameAr}</h3>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products from Featured Brands */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-2">منتجات مختارة</h2>
              <p className="text-gray-600">منتجات من الماركات المميزة</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard product={{
                  id: String(i),
                  name: 'Featured Product',
                  nameAr: 'منتج مميز',
                  description: 'Product description',
                  descriptionAr: 'وصف المنتج',
                  price: 199 + i * 50,
                  originalPrice: 249 + i * 50,
                  images: [`https://images.unsplash.com/photo-${1556228720 + i * 100}-195a672e8a03?w=600`],
                  category: 'featured',
                  brand: celebrity.featuredBrands[0]?.nameAr || 'Brand',
                  brandSlug: celebrity.featuredBrands[0]?.slug || 'brand',
                  inStock: true,
                  rating: 4.5,
                  reviews: 100,
                  tags: ['featured'],
                }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Celebrities */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">مشاهير آخرون</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {celebrities.filter((c) => c.id !== celebrity.id).slice(0, 6).map((c) => (
              <Link key={c.id} href={`/celebrity/${c.slug}`} className="group">
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4]">
                  <img
                    src={c.image}
                    alt={c.nameAr}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold">{c.nameAr}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
