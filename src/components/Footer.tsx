'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-[#0a0a0a]">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://ninjasellers.shop/wp-content/uploads/2026/01/Design-sans-titre-11-e1767385597669.png"
                alt="NinjaShop"
                className="h-14"
              />
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              وجهتك الأولى للعطور الفاخرة والعناية بالبشرة. نقدم لك أفضل المنتجات من أشهر الماركات العالمية.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-[#CB1A1D] text-white rounded-xl flex items-center justify-center hover:bg-[#a01518] transition-all duration-300 hover:scale-110"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              التصنيفات
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-[#CB1A1D]"></span>
            </h3>
            <ul className="space-y-3">
              {['العطور', 'العناية بالبشرة', 'العناية بالجسم', 'العناية بالوجه'].map((item) => (
                <li key={item}>
                  <Link href="/categories" className="text-gray-600 hover:text-[#CB1A1D] transition-colors inline-flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#CB1A1D] rounded-full"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              روابط سريعة
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-[#CB1A1D]"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'المتجر', href: '/store' },
                { label: 'الماركات', href: '/brands' },
                { label: 'المشاهير', href: '/celebrities' },
                { label: 'الأسئلة الشائعة', href: '/faq' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-gray-600 hover:text-[#CB1A1D] transition-colors inline-flex items-center gap-2">
                    <span className="w-1 h-1 bg-[#CB1A1D] rounded-full"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              تواصل معنا
              <span className="absolute -bottom-2 right-0 w-12 h-0.5 bg-[#CB1A1D]"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-600">
                <div className="w-10 h-10 bg-[#CB1A1D]/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#CB1A1D]" />
                </div>
                <span dir="ltr">+966 50 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600">
                <div className="w-10 h-10 bg-[#CB1A1D]/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#CB1A1D]" />
                </div>
                <span>info@ninjashop.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-600">
                <div className="w-10 h-10 bg-[#CB1A1D]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#CB1A1D]" />
                </div>
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2024 NinjaShop. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6 text-sm">
              {[
                { label: 'سياسة الخصوصية', href: '/privacy' },
                { label: 'سياسة الإرجاع', href: '/returns' },
                { label: 'سياسة الشحن', href: '/shipping' },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="text-gray-600 hover:text-[#CB1A1D] transition-colors">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
