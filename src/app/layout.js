import "./globals.css";

export const metadata = {
  title: "منصة الدولة الأموية",
  description: "موقع تعليمي للصف السادس الابتدائي",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      {/* تم تغيير لون الخلفية هنا إلى درجة بني فاتح bg-[#efe9dd] */}
      <body className="bg-[#efe9dd] text-[#5d4a36] antialiased font-sans font-bold flex flex-col min-h-screen">
        
        {/* 1. شريط التنقل العلوي (Navbar) */}
        <nav className="bg-[#5d4a36] text-[#f7f3eb] shadow-md border-b-4 border-[#d4af37] sticky top-0 z-50">
          <div className="container mx-auto px-4 py-6"> {/* زيادة الـ padding قليلاً ليتناسب مع الخط الكبير */}
            {/* تم تغيير حجم الخط من text-base إلى text-2xl ليكون أكبر درجتين */}
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xl md:text-2xl font-black">
              <li><a href="/" className="hover:text-[#d4af37] transition-colors border-b border-transparent hover:border-[#d4af37]">الرئيسية</a></li>
              <li><a href="/subject1" className="hover:text-[#d4af37] transition-colors">النشأة والازدهار</a></li>
              <li><a href="/subject2" className="hover:text-[#d4af37] transition-colors">أشهر الخلفاء</a></li>
              <li><a href="/subject3" className="hover:text-[#d4af37] transition-colors">أبرز الأعمال</a></li>
              <li><a href="/subject4" className="hover:text-[#d4af37] transition-colors">السقوط</a></li>
              <li><a href="/exam" className="hover:text-[#d4af37] transition-colors">الاختبار</a></li>
              <li><a href="/about" className="hover:text-[#d4af37] transition-colors">عن المنصة</a></li>
              <li><a href="/contact" className="hover:text-[#d4af37] transition-colors text-[#d4af37]">تواصل معنا</a></li>
            </ul>
          </div>
        </nav>

        {/* 2. محتوى الصفحات */}
        <main className="flex-grow">
          {children}
        </main>

        {/* 3. الفوتر الثابت */}
        <footer className="bg-[#5d4a36] text-[#f7f3eb] py-10 px-8 border-t-4 border-[#d4af37] text-center mt-auto">
          <div className="container mx-auto">
            <div className="text-xl md:text-2xl font-light mb-3">
              إعداد: شهد عادل علي / تحت إشراف: د.أمل حسان ، د.محمد عادل
            </div>
            <div className="text-lg md:text-xl opacity-75 font-extralight italic">
              شعبة معلم حاسب آلي ، قسم تكنولوجيا التعليم ، كلية التربية النوعية ، جامعة عين شمس
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}