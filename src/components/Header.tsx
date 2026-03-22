'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Search, User, Heart } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { useWishlist } from '@/components/WishlistProvider';

const navLinks = [
  { href: '/', label: 'الرئيسية' },
  { href: '/categories', label: 'التصنيفات' },
  { href: '/brands', label: 'الماركات' },
  { href: '/celebrities', label: 'المشاهير' },
  { href: '/perfumes', label: 'العطور' },
  { href: '/skin-care', label: 'العناية بالبشرة' },
  { href: '/body-care', label: 'العناية بالجسم' },
  { href: '/face-care', label: 'العناية بالوجه' },
];

const quickLinks = [
  { href: '/about', label: 'حول الشركة' },
  { href: '/faq', label: 'الأسئلة الشائعة' },
  { href: '/contact', label: 'تواصل معنا' },
  { href: '/shipping', label: 'سياسة الشحن' },
  { href: '/returns', label: 'سياسة الإرجاع' },
  { href: '/privacy', label: 'سياسة الخصوصية' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { items, toggleCart } = useCart();
  const { items: wishlistItems } = useWishlist();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-md py-3'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors text-[#0a0a0a]"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link href="/" className="flex items-center gap-3">
              <div className="relative">
                <img
                  src="https://ninjasellers.shop/wp-content/uploads/2026/01/Design-sans-titre-11-e1767385597669.png"
                  alt="NinjaShop"
                  className="h-12 md:h-14 w-auto"
                />
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.slice(0, 5).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#0a0a0a]/90 hover:text-[#CB1A1D] font-medium transition-all relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#CB1A1D] transition-all group-hover:w-full" />
                </Link>
              ))}
              <div className="relative group">
                <button className="text-[#0a0a0a]/90 hover:text-[#CB1A1D] font-medium transition-colors flex items-center gap-1">
                  المزيد
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-200 shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  {navLinks.slice(5).map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-4 py-2 text-[#0a0a0a]/80 hover:bg-[#CB1A1D] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-3 hover:bg-gray-100 rounded-xl transition-colors text-[#0a0a0a]"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link href="/wishlist" className="p-3 hover:bg-gray-100 rounded-xl transition-colors relative text-[#0a0a0a]">
                <Heart className="w-5 h-5" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 bg-[#CB1A1D] text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
              <Link href="/account" className="hidden md:block p-3 hover:bg-gray-100 rounded-xl transition-colors text-[#0a0a0a]">
                <User className="w-5 h-5" />
              </Link>
              <button
                onClick={toggleCart}
                className="p-3 hover:bg-gray-100 rounded-xl transition-colors relative text-[#0a0a0a]"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -left-1 w-5 h-5 bg-[#CB1A1D] text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <img
                  src="https://ninjasellers.shop/wp-content/uploads/2026/01/Design-sans-titre-11-e1767385597669.png"
                  alt="NinjaShop"
                  className="h-10"
                />
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-[#0a0a0a] hover:text-[#CB1A1D] transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 text-[#0a0a0a]/80 hover:bg-[#CB1A1D] hover:text-white rounded-lg transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="px-4 text-sm text-gray-500 mb-2">روابط سريعة</p>
                  {quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 px-4 text-sm text-gray-600 hover:text-[#CB1A1D] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-32"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mx-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 p-4 border-b">
                <Search className="w-6 h-6 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث عن منتجات، ماركات..."
                  className="flex-1 text-lg outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button onClick={() => setSearchOpen(false)} className="p-2">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-500 mb-3">البحث عن:</p>
                <div className="flex flex-wrap gap-2">
                  {['عطور فاخرة', 'سيروم فيتامين سي', 'مرطبات', 'مكياج'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setSearchQuery(term)}
                      className="px-4 py-2 bg-gray-100 hover:bg-[#CB1A1D]/10 hover:text-[#CB1A1D] rounded-full text-sm transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-20 md:h-24" />
    </>
  );
}
