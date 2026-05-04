import React from 'react';

export default function Subject3() {
  const achievements = [
    {
      name: "معاوية بن أبي سفيان",
      works: [
        "اهتم بتنظيم الدولة داخلياً وخارجياً.",
        "أسس ديوان البريد لتسهيل الاتصال بين أجزاء الدولة.",
        "شيد مدينة القيروان بتونس.",
        "اتسعت الدولة في عهده من المحيط الأطلنطي غرباً حتى الهند شرقاً."
      ]
    },
    {
      name: "عبد الملك بن مروان",
      works: [
        "شيد مسجد قبة الصخرة في فلسطين.",
        "سك أول عملة إسلامية (الدنانير والدراهم) باللغة العربية.",
        "واصل حركة الفتوحات في شمال إفريقيا وآسيا الصغرى.",
        "اعتبره المؤرخون المؤسس الثاني للدولة."
      ]
    },
    {
      name: "الوليد بن عبد الملك",
      works: [
        "شيد المسجد الأموي بدمشق واستغرق بناؤه 10 سنوات.",
        "أمر بتوسعة الحرمين النبوي والمكي.",
        "مهد الطرق وحفر الآبار وبنى المستشفيات.",
        "وصلت جيوشه لبلاد السند شرقاً والأندلس غرباً."
      ]
    },
    {
      name: "عمر بن عبد العزيز",
      works: [
        "اشتهر بالعدل والزهد وحسن اختيار الولاة.",
        "اهتم بالعلم وبناء المدارس.",
        "بنى الخانات (أماكن لاستراحة المسافرين).",
        "لقب بخامس الخلفاء الراشدين لعدله."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans font-light pb-20">
      
      {/* 1. رأس الصفحة */}
      <section className="bg-[#5d4a36] text-[#fdfbf7] py-12 px-4 text-center border-b-4 border-[#d4af37] shadow-sm">
        <h1 className="text-3xl md:text-4xl font-medium mb-3 text-[#d4af37]">الموضوع الثالث: أهم أعمال خلفاء الدولة الأموية</h1>
        <p className="text-3xl opacity-90 text-[#f7f3eb]">تحليل شامل لإنجازات العصر الأموي</p>
      </section>

      <div className="container mx-auto px-6 mt-10 space-y-12">
        
        {/* 2. الهدف التعليمي */}
        <div className="max-w-5xl mx-auto bg-[#fefaf2] p-8 rounded-3xl shadow-md border border-[#e2d7c5] flex flex-col items-center text-center">
          <div className="text-5xl mb-4"></div>
          <h2 className="text-4xl font-medium text-[#5d4a36] mb-4 underline decoration-[#d4af37] underline-offset-8">الهدف التعليمي</h2>
          <p className="text-4xl leading-relaxed text-[#5d4a36]">
            أن يحدد الطالب أهم الإنجازات التي قام بها كل خليفة من خلفاء الدولة الأموية بدقة من خلال جدول مقارنة.
          </p>
        </div>

        {/* 3. الجدول التعليمي */}
        <div className="max-w-6xl mx-auto overflow-hidden rounded-4xl shadow-2xl border border-[#e2d7c5] bg-white">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#5d4a36] text-[#d4af37]">
                <th className="p-6 text-4xl border border-[#d4af37] w-1/4">اسم الخليفة</th>
                <th className="p-6 text-4xl border border-[#d4af37]">أهم الأعمال والإنجازات</th>
              </tr>
            </thead>
            <tbody>
              {achievements.map((item, index) => (
                <tr key={index} className={index % 2 === 0 ? "bg-[#fefaf2]" : "bg-white"}>
                  {/* تعديل الخط هنا: تحول من text-xl إلى text-3xl */}
                  <td className="p-6 border border-[#e2d7c5] font-bold text-3xl text-center align-middle bg-[#f9f5f0]">
                    {item.name}
                  </td>
                  <td className="p-6 border border-[#e2d7c5]">
                    {/* تعديل الخط هنا: تحول من text-lg إلى text-2xl */}
                    <ul className="list-disc list-inside space-y-3 text-2xl text-gray-700 font-medium">
                      {item.works.map((work, i) => (
                        <li key={i} className="leading-relaxed">
                          {work}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 4. أزرار التنقل */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-16 pt-10 border-t border-[#ede3d5]">
          <a 
            href="/subject2" 
            className="px-10 py-3 bg-[#c2b29a] text-white rounded-xl hover:bg-[#5d4a36] transition-all text-center w-full md:w-auto font-medium shadow-md"
          >
            ← الموضوع السابق: أشهر الخلفاء
          </a>

          <a 
            href="/subject4" 
            className="px-10 py-3 bg-[#5d4a36] text-[#d4af37] rounded-xl hover:bg-[#3d2b1f] transition-all text-center w-full md:w-auto font-bold shadow-lg border-2 border-[#d4af37]"
          >
            الموضوع الرابع: سقوط الدولة ←
          </a>
        </div>

      </div>
    </div>
  );
}