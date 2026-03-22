'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { celebrities } from '@/data';

export default function CelebrityCarousel() {
  const swiperRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (swiperRef.current) {
      const scrollAmount = 214;
      swiperRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div />
          <h2 className="text-2xl font-bold">المشاهير</h2>
          <Link
            href="/celebrities"
            className="inline-flex items-center gap-2 text-[#CB1A1D] font-medium hover:underline"
          >
            عرض الكل
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative">
          <div
            ref={swiperRef}
            className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {celebrities.map((celeb, i) => (
              <motion.div
                key={celeb.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex-shrink-0 w-[170px]"
              >
                <Link href={`/celebrity/${celeb.slug}`} className="block">
                  <div className="overflow-hidden rounded-xl">
                    <img
                      src={celeb.image}
                      alt={celeb.nameAr}
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </div>
                  <h3 className="text-center mt-3 font-bold">{celeb.nameAr}</h3>
                </Link>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
            aria-label="Previous slide"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
            aria-label="Next slide"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
