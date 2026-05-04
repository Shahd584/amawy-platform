"use client";
import React from 'react';

export default function AboutPage() {
  // الموضوعات التعليمية المستخرجة من مستند "تحليل المحتوى"
  const subjects = [
    {
      id: "01",
      title: "نشأة الدولة الأموية وازدهارها",
      desc: "التعرف على تاريخ التأسيس والعوامل التي أدت إلى ازدهار الدولة وتنظيم شؤونها."
    },
    {
      id: "02",
      title: "أشهر خلفاء الدولة الأموية",
      desc: "نبذة عن أبرز القادة مثل معاوية بن أبي سفيان، عبد الملك بن مروان، والوليد بن عبد الملك."
    },
    {
      id: "03",
      title: "أهم أعمال الخلفاء",
      desc: "الإنجازات العمرانية والفتوحات وسك العملة وتأسيس الدواوين والبريد."
    },
    {
      id: "04",
      title: "أسباب سقوط الدولة الأموية",
      desc: "تحليل الصراعات الداخلية وظهور الدعوة العباسية التي أنهت الحكم الأموي عام 132هـ."
    }
  ];

  return (
    <div className="bg-[#f7f3eb] min-h-screen text-[#5d4a36] py-12 px-4 md:px-0">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* قسم العنوان والتعريف الأساسي بعد تكبير الخط */}
<section className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl border border-[#e2d7c5] text-right">
  <h1 className="text-4xl md:text-5xl font-black mb-8 border-r-[12px] border-[#d4af37] pr-6 text-[#5d4a36]">
    عن المنصة التعليمية
  </h1>
  <p className="text-2xl md:text-3xl leading-loose text-slate-700 font-bold mb-8">
    هذه المنصة مخصصة لتدريس وحدة "الدولة الأموية" وتستهدف تحقيق أهداف تعليمية محددة:
  </p>
  <ul className="list-none space-y-6 text-xl md:text-2xl text-slate-600 font-medium">
    <li className="flex items-center gap-4">
      <span className="text-[#d4af37] text-4xl">✦</span>
      <span>ذكر تاريخ تأسيس الدولة الأموية وعوامل ازدهارها.</span>
    </li>
    <li className="flex items-center gap-4">
      <span className="text-[#d4af37] text-4xl">✦</span>
      <span>التعرف على أشهر الخلفاء مثل معاوية بن أبي سفيان وعبد الملك بن مروان.</span>
    </li>
    <li className="flex items-center gap-4">
      <span className="text-[#d4af37] text-4xl">✦</span>
      <span>التعرف على أشهرأعمال خلفاء الدولة الأموية</span>
    </li>
    <li className="flex items-center gap-4">
      <span className="text-[#d4af37] text-4xl">✦</span>
      <span>التعرف على أسباب سقوط الدولة الأموية</span>
    </li>
  </ul>
</section>

        {/* قسم فهرس الموضوعات (المحتوى التعليمي) */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center mb-8 text-[#5d4a36] uppercase tracking-widest">
            فهرس محتويات المنصة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {subjects.map((item) => (
              <div 
                key={item.id} 
                className="group bg-white p-6 rounded-3xl border-2 border-transparent hover:border-[#d4af37] transition-all duration-300 shadow-md hover:shadow-2xl flex flex-row-reverse items-start gap-4 text-right"
              >
                <div className="bg-[#fcf9f2] text-[#d4af37] text-2xl font-black w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#5d4a36] transition-colors">
                  {item.id}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#5d4a36]">{item.title}</h3>
                  <p className="text-gray-500 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        

      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
      `}</style>
    </div>
  );
}