import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'منصة وضوء التعليمية | تعلم الطهارة',
  description: 'منصة تفاعلية لتعليم الأطفال خطوات الوضوء الصحيحة بطريقة عصرية ومبسطة',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        {/* استيراد الخط العربي المناسب للتصميم الإسلامي العصري */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;700;900&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
        {/* القائمة العلوية الثابتة */}
        <Navbar />
        
        {/* محتوى الصفحات المتغير */}
        <main className="flex-1">
          {children}
        </main>
        
        {/* التذييل الثابت لكل الصفحات */}
        <Footer />
      </body>
    </html>
  );
}