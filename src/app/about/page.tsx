'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-l from-primary to-secondary" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1600')] bg-cover bg-center opacity-10" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center text-white"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">حول بوتيكات</h1>
          <p className="text-xl text-white/80">وجهتك الأولى للجمال والعطور</p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800"
                alt="About Us"
                className="rounded-2xl shadow-xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold mb-6">قصتنا</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                بوتيكات هي وجهتك الأولى للعطور الفاخرة والعناية بالبشرة في المملكة العربية السعودية والمنطقة. نؤمن بأن الجمال يجب أن يكون متاحاً للجميع، لذلك نقدم لكِ مجموعة مميزة من أفضل المنتجات العالمية والعربية.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                تأسست بوتيكات برؤية واضحة: تقديم منتجات جمال أصلية 100% بأسعار منافسة مع خدمة عملاء استثنائية. نحرص على اختيار كل منتج بعناية فائقة لضمان رضاك التام.
              </p>
              <p className="text-gray-600 leading-relaxed">
                فريقنا مكون من خبراء في عالم الجمال والعطور، يعملون على مدار الساعة لضمان حصولك على أفضل تجربة تسوق ممكنة.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">قيمنا</h2>
            <p className="text-gray-600">ما يميزنا عن غيرنا</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '✨', title: 'الجودة', desc: 'منتجات أصلية 100% من مصادر موثوقة' },
              { icon: '🤝', title: 'الثقة', desc: 'شفافية كاملة في التعامل مع عملائنا' },
              { icon: '❤️', title: 'الشغف', desc: 'حب الجمال يدفعنا لتقديم الأفضل دائماً' },
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <span className="text-5xl mb-4 block">{value.icon}</span>
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-l from-primary to-secondary rounded-3xl p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">ابدأي رحلتك مع بوتيكات</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              اكتشفِ مجموعة واسعة من العطور الفاخرة ومنتجات العناية بالبشرة من أفضل الماركات العالمية
            </p>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all"
            >
              تصفح المنتجات
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
