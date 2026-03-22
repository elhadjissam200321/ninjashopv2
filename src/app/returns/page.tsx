'use client';

import { motion } from 'framer-motion';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8 text-center">سياسة الإرجاع والاستبدال</h1>
          
          <div className="prose max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">1. سياسة الإرجاع</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                نؤمن بأن رضاك هو أولويتنا القصوى. لذلك، نقدم لكِ سياسة إرجاع مرنة:
              </p>
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm">✓</span>
                    <span>يمكنك إرجاع المنتج خلال <strong>14 يوماً</strong> من تاريخ الاستلام</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm">✓</span>
                    <span>المنتج يجب أن يكون في حالته الأصلية وغير مستخدم</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm">✓</span>
                    <span>إرجاع مجاني - سنتحمل تكاليف الشحن</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">2. حالات الإرجاع المقبولة</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-600">
                <li>استلام منتج مختلف عن الطلب</li>
                <li>منتج تالف أو به عيب مصنعي</li>
                <li>عدم مطابقة المنتج للوصف على الموقع</li>
                <li>تغيير في قرار الشراء (خلال 14 يوم)</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">3. حالات لا ينطبق عليها الإرجاع</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-600">
                <li>المنتجات المستخدمة أو المفتوحة</li>
                <li>المنتجات المخصصة حسب الطلب</li>
                <li>العطور (بسبب طبيعتها الصحية)</li>
                <li>المنتجات التي مر عليها 14 يوم من الاستلام</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">4. طريقة طلب الإرجاع</h2>
              <ol className="list-decimal pr-6 space-y-2 text-gray-600">
                <li>تواصلي معنا عبر واتساب أو البريد الإلكتروني</li>
                <li>أرسلي صور للمنتج وصورتي التعبئة</li>
                <li>سنرسل لكِ بوليصة إرجاع مجانية</li>
                <li>أرسلي المنتج عبر شركة الشحن</li>
                <li>بمجرد استلام المنتج، سنقوم بعملية الاسترداد</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">5. استرداد المبلغ</h2>
              <p className="text-gray-600 leading-relaxed">
                يتم استرداد المبلغ خلال <strong>5-7 أيام عمل</strong> بعد مراجعة المنتج المستلم. طريقة الاسترداد ستكون نفس طريقة الدفع الأصلية.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. الاستبدال</h2>
              <p className="text-gray-600 leading-relaxed">
                نعم، يمكنك استبدال المنتج بمنتج آخر من نفس الفئة. تواصل معنا وسنقوم بترتيب العملية بالكامل مجاناً.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
