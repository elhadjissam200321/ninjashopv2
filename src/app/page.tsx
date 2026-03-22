'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/data';
import ProductCard from '@/components/ProductCard';
import CelebrityCarousel from '@/components/CelebrityCarousel';

export default function HomePage() {
  const skinCareProducts = products.filter((p) => p.category === 'skin-care');
  const faceCareProducts = products.filter((p) => p.category === 'face-care');
  const bodyCareProducts = products.filter((p) => p.category === 'body-care');
  const perfumeProducts = products.filter((p) => p.category === 'perfumes');

  return (
    <div className="overflow-hidden">
      {/* Hero Section - Full Width */}
      <section className="w-full">
        <img
          src="https://ninjasellers.shop/wp-content/uploads/2026/01/WhatsApp-Image-2026-01-14-at-5.32.37-PM.jpeg"
          alt="Hero"
          className="w-full h-auto block"
        />
      </section>

      {/* Celebrity Section */}
      <CelebrityCarousel />

      {/* Celebrity Brand Banner */}
      <section className="pb-12">
        <div className="container mx-auto px-4">
          <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/IMG_7676.jpg" alt="Brand" className="w-full h-auto rounded-xl" />
        </div>
      </section>

      {/* Brand Banner */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <Link href="/brands" className="block">
            <img
              src="https://ninjasellers.shop/wp-content/uploads/2026/01/IMG_7676.jpg"
              alt="Brands"
              className="w-full h-auto rounded-xl"
            />
          </Link>
        </div>
      </section>

      {/* Skin Care Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold">عناية بالبشرة</h2>
            <Link href="/skin-care" className="text-[#CB1A1D] font-medium hover:underline">
              جميع المنتجات
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {skinCareProducts.slice(0, 5).map((product, i) => (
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
        </div>
      </section>

      {/* Brand Images - Skin Care */}
      <section className="pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Pearl-Care-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Omega-3-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      </section>

      {/* Face Care Products */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold">عناية بالوجه</h2>
            <Link href="/face-care" className="text-[#CB1A1D] font-medium hover:underline">
              جميع المنتجات
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {faceCareProducts.slice(0, 5).map((product, i) => (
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
        </div>
      </section>

      {/* Brand Images - Face Care */}
      <section className="pb-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Pearl-Care-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Omega-3-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      </section>

      {/* Body Care Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold">عناية بالجسم</h2>
            <Link href="/body-care" className="text-[#CB1A1D] font-medium hover:underline">
              جميع المنتجات
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {bodyCareProducts.slice(0, 5).map((product, i) => (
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
        </div>
      </section>

      {/* Brand Images - Body Care */}
      <section className="pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Pearl-Care-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
          </div>
          <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Cavalier-1024-1.jpg" alt="Banner" className="w-full h-auto rounded-lg" />
        </div>
      </section>

      {/* Perfumes Products */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <h2 className="text-2xl font-bold">العطور</h2>
            <Link href="/perfumes" className="text-[#CB1A1D] font-medium hover:underline">
              جميع المنتجات
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {perfumeProducts.slice(0, 5).map((product, i) => (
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
        </div>
      </section>

      {/* Brand Images - Perfumes */}
      <section className="pb-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Pearl-Care-1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
            <img src="https://ninjasellers.shop/wp-content/uploads/2026/01/Rovena1024.jpg" alt="Brand" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#CB1A1D]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-4 text-white">
              انضمي إلى نشرتنا البريدية
            </h2>
            <p className="text-white/80 mb-8">
              احصلي على آخر العروض والتخفيضات مباشرة على بريدك الإلكتروني
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="أدخلي بريدك الإلكتروني"
                className="flex-1 px-6 py-4 rounded-xl focus:outline-none"
              />
              <button
                type="submit"
                className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-gray-900 transition-colors"
              >
                اشتراك
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
