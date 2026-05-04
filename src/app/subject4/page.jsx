import React from 'react';

export default function Subject4() {
  const fallReasons = [
    { 
      title: "ضعف الخلفاء", 
      desc: "ظهور خلفاء ضعفاء بعد وفاة هشام بن عبد الملك أدى لاهتزاز هيبة الدولة وصراعات داخل البيت الأموي.",
      icon: "📉",
      color: "border-[#d4af37]"
    },
    { 
      title: "الصراعات القبلية", 
      desc: "اشتداد الفتن والنزاعات القديمة بين القبائل العربية للسيطرة على المناصب، مما مزق وحدة الصف.",
      icon: "⚔️",
      color: "border-[#5d4a36]"
    },
    { 
      title: "الدعوة العباسية", 
      desc: "نشاط الدعوة العباسية السري التي طالبت بالحق في الخلافة ونجحت في تنظيم صفوف المعارضين.",
      icon: "🚩",
      color: "border-[#c5a059]"
    },
    { 
      title: "معركة الزاب", 
      desc: "الهزيمة العسكرية الحاسمة أمام العباسيين عام 132هـ، والتي انتهت بمقتل آخر خلفائهم وسقوط الدولة.",
      icon: "🏇",
      color: "border-[#8e735b]"
    }
  ];

  const timeline = [
    { year: "125 هـ", event: "وفاة الخليفة هشام بن عبد الملك وبداية مرحلة الضعف والاضطراب." },
    { year: "129 هـ", event: "اعلان الثورة العباسية رسمياً في خراسان وبدء الزحف نحو العراق." },
    { year: "132 هـ", event: "وقوع معركة الزاب الكبرى وسقوط دمشق وانتهاء حكم بني أمية في المشرق." }
  ];

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans font-light pb-20">
      
      {/* 1. رأس الصفحة */}
      <section className="bg-[#5d4a36] text-[#fdfbf7] py-12 text-center border-b-4 border-[#d4af37] shadow-sm">
        <h1 className="text-3xl md:text-4xl font-medium mb-3 text-[#d4af37]">الموضوع الرابع: سقوط الدولة الأموية</h1>
        <p className="text-3xl opacity-90 text-[#f7f3eb]">نهاية حقبة وبداية عهد جديد في التاريخ الإسلامي</p>
      </section>

      <div className="container mx-auto px-6 mt-10 space-y-16">
        
        {/* 2. مستطيل السياق التاريخي - تم تكبير الخط هنا */}
        <div className="max-w-5xl mx-auto bg-[#5d4a36] p-10 rounded-3xl shadow-2xl border-r-[12px] border-[#d4af37] text-right">
          <h2 className="text-[#d4af37] text-4xl font-bold mb-6 flex items-center gap-3">
            <span>📜</span> السياق التاريخي لنهاية الدولة
          </h2>
          <p className="text-[#f7f3eb] text-3xl leading-relaxed font-bold">
            بعد قرابة قرن من القوة والفتوحات التي وصلت لمشارق الأرض ومغاربها، بدأت الدولة الأموية تمر بمرحلة من الضعف تدريجياً نتيجة عوامل داخلية وصراعات على السلطة، مما مهد الطريق لظهور قوى جديدة نجحت في إنهاء حكمهم بعد 91 عاماً من العطاء الحضاري.
          </p>
        </div>

        {/* 3. كروت أسباب السقوط - تم تكبير الخط هنا */}
        <div className="text-center">
          <h3 className="text-4xl font-bold inline-block border-b-4 border-[#d4af37] pb-2 mb-10 text-[#5d4a36]">
            عوامل الضعف والسقوط
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {fallReasons.map((reason, index) => (
              <div 
                key={index} 
                className={`bg-white p-8 rounded-2xl shadow-lg border-t-8 ${reason.color} hover:shadow-2xl transition-all transform hover:-translate-y-2 text-center border-x border-b border-[#ede3d5]`}
              >
                <div className="text-6xl mb-4 drop-shadow-sm">{reason.icon}</div>
                <h4 className="text-3xl font-bold mb-4 text-[#5d4a36]">{reason.title}</h4>
                <div className="w-12 h-1 bg-[#f7f3eb] mx-auto mb-4"></div>
                {/* تم تكبير نص الوصف إلى text-xl و font-medium */}
                <p className="text-gray-700 leading-relaxed text-xl font-medium">{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. خط زمني لنهاية الدولة - تم تكبير الخط هنا */}
        <div className="max-w-4xl mx-auto py-10">
          <h3 className="text-4xl font-bold text-center mb-12 text-[#5d4a36]">⏳ الخط الزمني لأواخر أيام الدولة</h3>
          <div className="relative border-r-4 border-[#d4af37] mr-8 space-y-12 pr-10">
            {timeline.map((item, index) => (
              <div key={index} className="relative">
                <div className="absolute -right-[50px] top-0 w-6 h-6 bg-[#5d4a36] rounded-full border-4 border-[#d4af37] z-10"></div>
                <div className="bg-[#fefaf2] p-8 rounded-2xl shadow-md border border-[#e2d7c5] hover:border-[#d4af37] transition-colors">
                  <span className="text-[#d4af37] font-black text-3xl block mb-2">{item.year}</span>
                  <p className="text-[#5d4a36] text-3xl font-bold leading-relaxed">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. جملة الخاتمة */}
        <div className="max-w-5xl mx-auto text-center py-14 px-8 bg-[#efe9dd] rounded-[3.5rem] border-2 border-dashed border-[#d4af37] shadow-inner">
          <p className="text-3xl md:text-4xl text-[#5d4a36] font-serif leading-relaxed italic font-bold">
            "هكذا تركت الدولة الأموية إرثاً حضارياً عظيماً، فبرغم سقوط نظامها السياسي في المشرق، إلا أن بصماتها في العمارة والعلم واللغة العربية ظلت منارة خالدة تتوارثها الأجيال."
          </p>
        </div>

        {/* 6. أزرار التنقل والاختبار النهائي */}
        <div className="flex flex-col items-center gap-10 mt-20">
          <a 
            href="/exam" 
            className="group relative px-20 py-6 bg-[#d4af37] text-[#5d4a36] rounded-full text-4xl font-bold shadow-[0_10px_30px_rgba(212,175,55,0.4)] hover:shadow-none hover:translate-y-1 transition-all animate-pulse"
          >
            <span className="relative z-10"> ابدأ الاختبار النهائي</span>
          </a>
          
          <div className="flex justify-center gap-6 w-full pt-12 border-t border-[#ede3d5]">
            <a 
              href="/subject3" 
              className="px-10 py-3 bg-[#c2b29a] text-white rounded-xl hover:bg-[#5d4a36] transition-all font-bold text-xl shadow-md"
            >
              ← الموضوع السابق
            </a>
            <a 
              href="/" 
              className="px-10 py-3 bg-[#5d4a36] text-[#d4af37] rounded-xl hover:bg-[#3d2b1f] transition-all font-bold text-xl shadow-md border-2 border-[#d4af37]"
            >
              الرئيسية 🏠
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}