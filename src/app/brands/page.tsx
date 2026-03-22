'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import Link from 'next/link';
import { brands } from '@/data';

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBrands = brands.filter((brand) => {
    const matchesSearch = brand.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const featuredBrands = filteredBrands.filter((b) => b.featured);
  const otherBrands = filteredBrands.filter((b) => !b.featured);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">الماركات</h1>
          <p className="text-gray-600 text-lg">اكتشفي أفضل الماركات العالمية والعربية</p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث عن ماركة..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:border-[#CB1A1D] focus:ring-2 focus:ring-[#CB1A1D]/20"
            />
          </div>
        </motion.div>

        {/* Featured Brands */}
        {featuredBrands.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">ماركات مميزة</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredBrands.map((brand, i) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link href={`/brand/${brand.slug}`} className="group block">
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                      <img
                        src={brand.coverImage}
                        alt={brand.nameAr}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <h3 className="text-white text-xl font-bold mb-1">{brand.nameAr}</h3>
                        <p className="text-white/70 text-sm">{brand.products.length} منتج</p>
                      </div>
                      <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* All Brands */}
        {otherBrands.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-8">كل الماركات</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {otherBrands.map((brand, i) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link href={`/brand/${brand.slug}`} className="group block">
                    <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all">
                      <div className="aspect-video flex items-center justify-center mb-4">
                        <span className="text-2xl font-bold text-secondary">{brand.nameAr}</span>
                      </div>
                      <p className="text-center text-gray-500 text-sm">{brand.products.length} منتج</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {filteredBrands.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">لم يتم العثور على ماركات</p>
          </div>
        )}
      </div>
    </div>
  );
}
