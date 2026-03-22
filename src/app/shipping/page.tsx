'use client';

import { motion } from 'framer-motion';

export default function ShippingPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8 text-center">سياسة الشحن والتوصيل</h1>
          
          <div className="prose max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">1. مدة التوصيل</h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span>الرياض: 2-3 أيام عمل</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span>جدة ومكة: 2-4 أيام عمل</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span>المدن الرئيسية: 3-5 أيام عمل</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    <span>المناطق البعيدة: 5-7 أيام عمل</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">2. تكاليف الشحن</h2>
              <div className="bg-primary/5 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-medium">الطلبات فوق 200 ريال</span>
                  <span className="font-bold text-green-600">شحن مجاني</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">الطلبات أقل من 200 ريال</span>
                  <span className="font-bold">25 ريال</span>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">3. تتبع الشحنة</h2>
              <p className="text-gray-600 leading-relaxed">
                بمجرد شحن طلبك، ستصلك رسالة نصية و بريد إلكتروني يحتوي على رقم التتبع. يمكنك متابعة شحنتك من خلال حسابك أو بالضغط على الرابط المرسل.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">4. ملاحظات مهمة</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-600">
                <li>التوصيل متاح في جميع مناطق المملكة العربية السعودية</li>
                <li>نقوم بالتوصيل من السبت إلى الخميس (except الأعياد)</li>
                <li>يجب التأكد من صحة العنوان المدخل</li>
                <li>في حالة عدم توفر المنتج، سنتواصل معك فوراً</li>
              </ul>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
