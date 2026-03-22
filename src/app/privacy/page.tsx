'use client';

import { motion } from 'framer-motion';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8 text-center">سياسة الخصوصية</h1>
          
          <div className="prose max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">1. مقدمة</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                نحن في بوتيكات نحرص على حماية خصوصيتك和个人 data. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدامك لموقعنا.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">2. المعلومات التي نجمعها</h2>
              <ul className="list-disc pr-6 space-y-2 text-gray-600">
                <li>الاسم الكامل</li>
                <li>رقم الهاتف</li>
                <li>البريد الإلكتروني</li>
                <li>العنوان</li>
                <li>معلومات الدفع</li>
                <li>سجل التصفح والطلبات</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">3. كيف نستخدم معلوماتك</h2>
              <p className="text-gray-600 leading-relaxed mb-4">نستخدم معلوماتك للأغراض التالية:</p>
              <ul className="list-disc pr-6 space-y-2 text-gray-600">
                <li>معالجة وتوصيل طلباتك</li>
                <li>التواصل معك بخصوص طلباتك</li>
                <li>تحسين خدماتنا</li>
                <li>إرسال العروض والتخفيضات (بإذنك)</li>
                <li>منع الاحتيال</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">4. حماية المعلومات</h2>
              <p className="text-gray-600 leading-relaxed">
                نستخدم تقنيات تشفير متقدمة لحماية معلوماتك الشخصية والمالية. جميع المعاملات مؤمنة باستخدام بروتوكول SSL.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">5. حقوقك</h2>
              <p className="text-gray-600 leading-relaxed">
                لديك الحق في الوصول إلى معلوماتك الشخصية وتحديثها وحذفها. تواصل معنا في أي وقت لممارسة هذه الحقوق.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">6. التواصل</h2>
              <p className="text-gray-600 leading-relaxed">
                إذا كان لديك أي استفسار حول سياسة الخصوصية، تواصل معنا على: info@boutiqaat.com
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
