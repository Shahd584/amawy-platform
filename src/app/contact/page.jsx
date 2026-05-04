"use client";
import React, { useEffect, useState } from 'react';

export default function ContactPage() {
  // حل مشكلة الـ Hydration لضمان توافق السيرفر مع المتصفح
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-[#f7f3eb] min-h-screen text-[#5d4a36] py-16 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* عنوان الصفحة الكبير */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-[#5d4a36] mb-6 tracking-tight">
            تواصل معنا
          </h1>
          <div className="w-40 h-3 bg-[#d4af37] mx-auto rounded-full shadow-sm"></div>
          <p className="text-2xl md:text-3xl mt-8 text-gray-600 font-bold">
            نحن هنا للإجابة على جميع استفساراتك حول المنصة التعليمية
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* 1. كارت بيانات التواصل */}
          <div className="bg-[#5d4a36] text-[#f7f3eb] p-10 md:p-14 rounded-[3rem] shadow-2xl border-r-[20px] border-[#d4af37] flex flex-col justify-center animate-fadeIn">
            <h2 className="text-4xl font-black mb-12 border-b-2 border-[#d4af37] pb-4 inline-block">
              معلومات التواصل
            </h2>
            
            <div className="space-y-12">
              <div className="flex items-center gap-8 group">
                <div className="bg-[#d4af37] p-5 rounded-3xl text-4xl shadow-lg transform group-hover:scale-110 transition-transform">
                  📧
                </div>
                <div>
                  <p className="text-xl opacity-70 font-bold mb-1">البريد الإلكتروني</p>
                  <p className="text-2xl md:text-3xl font-black">info@umayyad-history.com</p>
                </div>
              </div>

              <div className="flex items-center gap-8 group">
                <div className="bg-[#d4af37] p-5 rounded-3xl text-4xl shadow-lg transform group-hover:scale-110 transition-transform">
                  💬
                </div>
                <div>
                  <p className="text-xl opacity-70 font-bold mb-1">واتساب</p>
                  <p className="text-2xl md:text-3xl font-black">01234567890</p>
                </div>
              </div>

              <div className="flex items-center gap-8 group">
                <div className="bg-[#d4af37] p-5 rounded-3xl text-4xl shadow-lg transform group-hover:scale-110 transition-transform">
                  📍
                </div>
                <div>
                  <p className="text-xl opacity-70 font-bold mb-1">الموقع</p>
                  <p className="text-2xl md:text-3xl font-black text-[#d4af37]">المنصة التعليمية الرقمية</p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. كارت فورم الإرسال */}
          <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-[#e2d7c5] animate-slideUp">
            <h2 className="text-3xl md:text-4xl font-black mb-10 text-[#5d4a36]">أرسل استفسارك الآن</h2>
            
            <form className="space-y-8 text-right" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-2xl font-bold mb-4 text-[#5d4a36]">الاسم بالكامل</label>
                <input 
                  type="text" 
                  className="w-full p-6 rounded-[1.5rem] border-2 border-[#f0ede5] focus:border-[#d4af37] outline-none text-2xl transition-all bg-[#fcf9f2] font-medium shadow-inner" 
                  placeholder="اكتب اسمك هنا..." 
                />
              </div>
              
              <div>
                <label className="block text-2xl font-bold mb-4 text-[#5d4a36]">رسالتك أو سؤالك</label>
                <textarea 
                  rows="5" 
                  className="w-full p-6 rounded-[1.5rem] border-2 border-[#f0ede5] focus:border-[#d4af37] outline-none text-2xl transition-all bg-[#fcf9f2] font-medium shadow-inner" 
                  placeholder="كيف يمكننا مساعدتك؟"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#d4af37] text-[#5d4a36] py-6 rounded-[1.5rem] text-3xl font-black hover:bg-[#c5a059] transition-all shadow-xl transform active:scale-95 mt-4"
              >
                إرسال الرسالة 🚀
              </button>
            </form>
          </div>

        </div>

        {/* زر العودة للرئيسية */}
        <div className="mt-20 text-center">
          <a 
            href="/" 
            className="px-20 py-5 bg-[#5d4a36] text-[#d4af37] rounded-2xl text-3xl font-black hover:bg-[#3d2b1f] transition-all shadow-2xl inline-block border-b-8 border-[#d4af37]"
          >
            العودة للرئيسية 🏠
          </a>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
}