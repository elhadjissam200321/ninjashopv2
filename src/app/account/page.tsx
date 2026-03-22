'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, User, LogOut, ShoppingBag, Heart, MapPin, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

const mockUsers = [
  { phone: '0501234567', name: 'نورة محمد', email: 'noura@email.com', city: 'الرياض', otp: '1234' },
  { phone: '0559876543', name: 'سارة أحمد', email: 'sara@email.com', city: 'جدة', otp: '5678' },
];

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [step, setStep] = useState<'login' | 'register' | 'otp' | 'profile'>('login');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('orders');

  const handleLogin = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    const found = mockUsers.find((u) => u.phone === phone || u.phone.includes(phone));
    if (found) {
      setUser(found);
      setIsLoggedIn(true);
      toast.success('تم تسجيل الدخول بنجاح');
    } else {
      toast.error('رقم الهاتف غير مسجل');
    }
    setIsLoading(false);
  };

  const handleRegister = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('تم إنشاء الحساب بنجاح');
    setStep('otp');
    setIsLoading(false);
  };

  const handleOtpVerify = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setUser({ name, phone, email, city });
    setIsLoggedIn(true);
    toast.success('تم التحقق بنجاح');
    setIsLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setStep('login');
    setPhone('');
    setOtp('');
    toast.success('تم تسجيل الخروج');
  };

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                  <div className="w-16 h-16 bg-[#CB1A1D]/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#CB1A1D]">{user.name?.[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-bold">{user.name}</h3>
                    <p className="text-gray-500 text-sm">{user.phone}</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {[
                    { key: 'orders', label: 'طلباتي', icon: ShoppingBag },
                    { key: 'wishlist', label: 'قائمة الأمنيات', icon: Heart },
                    { key: 'addresses', label: 'العناوين', icon: MapPin },
                    { key: 'profile', label: 'البيانات الشخصية', icon: User },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => setActiveTab(item.key)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                        activeTab === item.key
                          ? 'bg-[#CB1A1D]/10 text-[#CB1A1D] font-medium'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  ))}
                </nav>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 mt-4 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  تسجيل الخروج
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">طلباتي</h2>
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 mb-4">لا توجد طلبات سابقة</p>
                    <Link
                      href="/categories"
                      className="inline-flex items-center gap-2 bg-[#CB1A1D] text-white px-6 py-3 rounded-xl font-medium hover:bg-opacity-90"
                    >
                      تسوقي الآن
                      <ChevronLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">قائمة أمنياتي</h2>
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 mb-4">قائمة الأمنيات فارغة</p>
                    <Link
                      href="/categories"
                      className="inline-flex items-center gap-2 bg-[#CB1A1D] text-white px-6 py-3 rounded-xl font-medium hover:bg-opacity-90"
                    >
                      تصفحي المنتجات
                      <ChevronLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-8"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">عناويني</h2>
                    <button className="text-[#CB1A1D] font-medium">+ إضافة عنوان</button>
                  </div>
                  <div className="text-center py-12">
                    <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-500 mb-4">لا توجد عناوين محفوظة</p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-8"
                >
                  <h2 className="text-2xl font-bold mb-6">البيانات الشخصية</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">الاسم</label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        defaultValue={user.phone}
                        dir="ltr"
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">المدينة</label>
                      <select
                        defaultValue={user.city}
                        className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                      >
                        <option value="الرياض">الرياض</option>
                        <option value="جدة">جدة</option>
                        <option value="مكة">مكة المكرمة</option>
                        <option value="المدينة">المدينة المنورة</option>
                        <option value="الدمام">الدمام</option>
                      </select>
                    </div>
                    <button className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90">
                      تحديث البيانات
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <img
              src="https://ninjasellers.shop/wp-content/uploads/2026/01/Design-sans-titre-11-e1767385597669.png"
              alt="Logo"
              className="h-16 mx-auto mb-4"
            />
            <h1 className="text-2xl font-bold">
              {step === 'login' && 'تسجيل الدخول'}
              {step === 'register' && 'إنشاء حساب جديد'}
              {step === 'otp' && 'التحقق من رقم الهاتف'}
            </h1>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            {/* Login Step */}
            {step === 'login' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">رقم الهاتف</label>
                    <div className="flex gap-3">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="5XXXXXXXX"
                        className="flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                        dir="ltr"
                      />
                      <select className="px-4 py-3 border rounded-xl bg-gray-50">
                        <option>+966</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleLogin}
                    disabled={phone.length < 9 || isLoading}
                    className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 disabled:opacity-50 flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'تسجيل الدخول'
                    )}
                  </button>

                  <p className="text-center text-gray-600">
                    ليس لديك حساب؟{' '}
                    <button
                      onClick={() => setStep('register')}
                      className="text-[#CB1A1D] font-medium hover:underline"
                    >
                      إنشاء حساب جديد
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {/* Register Step */}
            {step === 'register' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">الاسم</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="أدخلي اسمك الكامل"
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">رقم الهاتف</label>
                    <div className="flex gap-3">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="5XXXXXXXX"
                        className="flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                        dir="ltr"
                      />
                      <select className="px-4 py-3 border rounded-xl bg-gray-50">
                        <option>+966</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">المدينة</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:border-[#CB1A1D]"
                    >
                      <option value="">اختر المدينة</option>
                      <option value="الرياض">الرياض</option>
                      <option value="جدة">جدة</option>
                      <option value="مكة">مكة المكرمة</option>
                      <option value="المدينة">المدينة المنورة</option>
                      <option value="الدمام">الدمام</option>
                    </select>
                  </div>

                  <button
                    onClick={handleRegister}
                    disabled={!name || !phone || !email || !city || isLoading}
                    className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 disabled:opacity-50"
                  >
                    {isLoading ? 'جاري إنشاء الحساب...' : 'إنشاء الحساب'}
                  </button>

                  <p className="text-center text-gray-600">
                    لديك حساب بالفعل؟{' '}
                    <button
                      onClick={() => setStep('login')}
                      className="text-[#CB1A1D] font-medium hover:underline"
                    >
                      تسجيل الدخول
                    </button>
                  </p>
                </div>
              </motion.div>
            )}

            {/* OTP Step */}
            {step === 'otp' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#CB1A1D]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-[#CB1A1D]" />
                  </div>
                  <p className="text-gray-600">
                    أدخلي رمز التحقق المرسل لـ {phone}
                  </p>
                </div>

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
                  className="w-full bg-[#CB1A1D] text-white py-4 rounded-xl font-bold hover:bg-opacity-90 disabled:opacity-50"
                >
                  {isLoading ? 'جاري التحقق...' : 'تحقق'}
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
