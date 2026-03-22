import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartProvider from '@/components/CartProvider';
import WishlistProvider from '@/components/WishlistProvider';
import NinjaChatbot from '@/components/NinjaChatbot';

export const metadata: Metadata = {
  title: 'NinjaShop | متجر الجمال والعطور',
  description: 'متجر الجمال والعطور الفاخرة - أفضل العطور العربية والعناية بالبشرة',
  icons: {
    icon: 'https://ninjasellers.shop/wp-content/uploads/2026/01/Design-sans-titre-11-e1767385597669.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-tajawal bg-white">
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <Toaster 
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#0a0a0a',
                  color: '#fff',
                  fontFamily: 'Tajawal',
                  border: '1px solid #CB1A1D',
                },
              }}
            />
            <NinjaChatbot />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
