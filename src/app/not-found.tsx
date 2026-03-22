'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
        <p className="text-2xl font-bold mb-4">الصفحة غير موجودة</p>
        <p className="text-gray-600 mb-8">عذراً، الصفحة التي تبحثين عنها غير موجودة</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all"
        >
          العودة للرئيسية
        </Link>
      </motion.div>
    </div>
  );
}
