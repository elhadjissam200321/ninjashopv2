'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Phone, MapPin, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { cities } from '@/data';
import toast from 'react-hot-toast';

interface UserData {
  name: string;
  phone: string;
  email: string;
  city: string;
  address: string;
}

const mockDatabase = [
  { phone: '0501234567', name: 'نورة محمد', city: 'الرياض', address: 'حي العليا، شارع التخصصي' },
  { phone: '0559876543', name: 'سارة أحمد', city: 'جدة', address: 'حي الروضة، شارع الأمير سلطان' },
  { phone: '0561234567', name: 'لمى خالد', city: 'الدمام', address: 'حي الشاطئ، شارع الكورنيش' },
];

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
  });
  const [orderComplete, setOrderComplete] = useState(false);

  const handlePhoneSubmit = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const user = mockDatabase.find((u) => u.phone === phone || u.phone.includes(phone));
    
    if (user) {
      setUserData({
        name: user.name,
        phone: user.phone,
        email: '',
        city: user.city,
        address: user.address,
      });
      toast.success('تم التعرف على رقم الهاتف');
      setStep(2);
    } else {
      toast.error('رقم الهاتف غير مسجل، سيتم إنشاء حساب جديد');
      setStep(2);
    }
    setIsLoading(false);
  };

  const handleOtpVerify = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success('تم التحقق من رقم الهاتف');
    setStep(3);
    setIsLoading(false);
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setOrderComplete(true);
    clearCart();
    setIsLoading(false);
    toast.success('تم تأكيد الطلب بنجاح!');
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">تم تأكيد طلبك!</h1>
          <p className="text-gray-600 mb-8">
            شكراً لك! تم استلام طلبك بنجاح وسيتم التواصل معك قريباً لتأكيد الشحن.
          </p>
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <p className="text-sm text-gray-500 mb-2">رقم الطلب</p>
            <p className="text-2xl font-bold text-[#CB1A1D]">#ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#CB1A1D] text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all"
          >
            العودة للرئيسية
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">السلة فارغة</h1>
          <Link href="/" className="text-[#CB1A1D] hover:underline">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8 text-center">إتمام الطلب</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[
            { num: 1, label: 'رقم الهاتف' },
            { num: 2, label: 'التحقق' },
            { num: 3, label: 'بيانات التوصيل' },
            { num: 4, label: 'الدفع' },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  step >= s.num
                    ? 'bg-[#CB1A1D] text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step > s.num ? <Check className="w-5 h-5" /> : s.num}
              </div>
              <span className={`mx-2 text-sm ${step >= s.num ? 'text-[#CB1A1D]' : 'text-gray-500'}`}>
                {s.label}
              </span>
              {i < 3 && <div className={`w-12 h-0.5 mx-2 ${step > s.num ? 'bg-[#CB1A1D]' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {/* Step 1: Phone */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#CB1A1D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Phone className="w-8 h-8 text-[#CB1A1D]" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">أدخلي رقم هاتفك</h2>
                    <p className="text-gray-500">سنرسل لك رمز تحقق لإتمام الطلب</p>
                  </div>
                  <div className="max-w-md mx-auto">
                    <div className="flex gap-4 mb-6">
                      <select className="px-4 py-3 border rounded-lg bg-gray-50">
                        <option>+966</option>
                        <option>+971</option>
                        <option>+20</option>
                      </select>
                      <input
                        type="tel"
                        placeholder="5XXXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:border-[#CB1A1D]"
                        dir="ltr"
                      />
                    </div>
                    <button
                      onClick={handlePhoneSubmit}
                      disabled={phone.length < 9 || isLoading}
                      className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          التالي
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: OTP Verification */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold mb-2">التحقق من رقم الهاتف</h2>
                    <p className="text-gray-500">أدخلي رمز التحقق المرسل لـ {phone}</p>
                  </div>
                  <div className="max-w-md mx-auto">
                    <div className="flex justify-center gap-4 mb-6" dir="rtl">
                      {[0, 1, 2, 3].map((i) => (
                        <input
                          key={i}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          className="w-14 h-14 text-center text-2xl border rounded-xl focus:outline-none focus:border-[#CB1A1D] focus:ring-2 focus:ring-[#CB1A1D]/20 font-tajawal"
                          onChange={(e) => {
                            const val = e.target.value;
                            setOtp((prev) => prev.slice(0, i) + val + prev.slice(i + 1));
                          }}
                        />
                      ))}
                    </div>
                    <p className="text-center text-sm text-gray-500 mb-6">
                      لم تستلم رمز التحقق؟{' '}
                      <button className="text-[#CB1A1D] font-medium hover:underline">إعادة الإرسال</button>
                    </p>
                    <button
                      onClick={handleOtpVerify}
                      disabled={otp.length < 4 || isLoading}
                      className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all disabled:opacity-50"
                    >
                      {isLoading ? 'جاري التحقق...' : 'تحقق'}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Shipping Info */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#CB1A1D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MapPin className="w-8 h-8 text-[#CB1A1D]" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">بيانات التوصيل</h2>
                  </div>
                  <div className="space-y-6 max-w-lg mx-auto">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم الكامل</label>
                      <input
                        type="text"
                        value={userData.name}
                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#CB1A1D]"
                        placeholder="أدخلي اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">المدينة</label>
                      <select
                        value={userData.city}
                        onChange={(e) => setUserData({ ...userData, city: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#CB1A1D]"
                      >
                        <option value="">اختر المدينة</option>
                        {cities.map((city) => (
                          <option key={city.name} value={city.name}>
                            {city.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">العنوان</label>
                      <textarea
                        value={userData.address}
                        onChange={(e) => setUserData({ ...userData, address: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-[#CB1A1D] resize-none"
                        rows={3}
                        placeholder="الحي، الشارع، رقم المبنى..."
                      />
                    </div>
                    <button
                      onClick={() => setStep(4)}
                      disabled={!userData.name || !userData.city || !userData.address}
                      className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      التالي
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Payment */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-[#CB1A1D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard className="w-8 h-8 text-[#CB1A1D]" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">طريقة الدفع</h2>
                  </div>
                  <div className="space-y-4 max-w-lg mx-auto">
                    <label className="flex items-center gap-4 p-4 border rounded-xl cursor-pointer hover:border-[#CB1A1D] transition-colors">
                      <input type="radio" name="payment" value="cod" defaultChecked className="w-5 h-5 accent-[#CB1A1D]" />
                      <div className="flex-1">
                        <p className="font-medium">الدفع عند الاستلام</p>
                        <p className="text-sm text-gray-500">ادفعي نقداً عند استلام الطلب</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 border rounded-xl cursor-pointer hover:border-[#CB1A1D] transition-colors">
                      <input type="radio" name="payment" value="card" className="w-5 h-5 accent-[#CB1A1D]" />
                      <div className="flex-1">
                        <p className="font-medium">البطاقة الائتمانية</p>
                        <p className="text-sm text-gray-500">ادفعي باستخدام بطاقتك</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-4 p-4 border rounded-xl cursor-pointer hover:border-[#CB1A1D] transition-colors">
                      <input type="radio" name="payment" value="apple" className="w-5 h-5 accent-[#CB1A1D]" />
                      <div className="flex-1">
                        <p className="font-medium">Apple Pay</p>
                        <p className="text-sm text-gray-500">ادفعي باستخدام Apple Pay</p>
                      </div>
                    </label>

                    <button
                      onClick={handlePlaceOrder}
                      disabled={isLoading}
                      className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all disabled:opacity-50 mt-6"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          جاري تأكيد الطلب...
                        </div>
                      ) : (
                        `تأكيد الطلب - ${total} ر.س`
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-xl font-bold mb-6">ملخص الطلب</h3>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.nameAr}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{item.product.nameAr}</h4>
                      <p className="text-gray-500 text-sm">الكمية: {item.quantity}</p>
                    </div>
                    <p className="font-bold">{item.product.price * item.quantity} ر.س</p>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">المجموع الفرعي</span>
                  <span>{total} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">الشحن</span>
                  <span className="text-green-600">مجاني</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t">
                  <span>المجموع</span>
                  <span className="text-[#CB1A1D]">{total} ر.س</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
