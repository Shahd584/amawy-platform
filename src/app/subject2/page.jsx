import React from 'react';

export default function Subject2() {
  const caliphs = [
    {
      name: "معاوية بن أبي سفيان",
      years: "41 هـ - 60 هـ",
      title: "المؤسس الأول",
      desc: "مؤسس الدولة الأموية، نقل العاصمة لدمشق وأنشأ ديوان الخاتم ونظام البريد ووحد المسلمين.",
      icon: "👑",
      borderColor: "border-[#d4af37]"
    },
    {
      name: "عبد الملك بن مروان",
      years: "65 هـ - 86 هـ",
      title: "المؤسس الثاني",
      desc: "قام بتعريب الدواوين وضرب أول عملة إسلامية وبنى مسجد قبة الصخرة في بيت المقدس.",
      icon: "🏛️",
      borderColor: "border-[#5d4a36]"
    },
    {
      name: "الوليد بن عبد الملك",
      years: "86 هـ - 96 هـ",
      title: "عصر الازدهار",
      desc: "اتسم عهده بالرخاء، بنى المسجد الأموي بدمشق ووصلت الفتوحات في عهده للسند والأندلس.",
      icon: "🕌",
      borderColor: "border-[#c5a059]"
    },
    {
      name: "عمر بن عبد العزيز",
      years: "99 هـ - 101 هـ",
      title: "الخليفة العادل",
      desc: "اشتهر بعدله وزهده، وحرص على تطبيق الشريعة ورد المظالم فلقب بخامس الخلفاء الراشدين.",
      icon: "⚖️",
      borderColor: "border-[#8e735b]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans font-light pb-20">
      
      {/* 1. رأس الصفحة (Header) */}
      <section className="bg-[#5d4a36] text-[#fdfbf7] py-12 px-4 text-center border-b-4 border-[#d4af37] shadow-sm">
        <h1 className="text-3xl md:text-4xl font-medium mb-3 text-[#d4af37]">الموضوع الثاني: أشهر خلفاء الدولة الأموية</h1>
        <p className="text-3xl opacity-90 text-[#f7f3eb]">أحداث وشخصيات بارزة في التاريخ الإسلامي</p>
      </section>

      <div className="container mx-auto px-6 mt-10 space-y-12">
        
        {/* 2. الهدف التعليمي (تصميم مطابق لصفحة النشأة) */}
        <div className="max-w-5xl mx-auto bg-[#fefaf2] p-8 rounded-3xl shadow-md border border-[#e2d7c5] flex flex-col items-center text-center">
          <div className="text-5xl mb-4"></div>
          <h2 className="text-4xl font-medium text-[#5d4a36] mb-4 underline decoration-[#d4af37] underline-offset-8">الهدف التعليمي</h2>
          <p className="text-4xl leading-relaxed text-[#5d4a36]">
            أن يذكر الطالب أسماء أشهر خلفاء الدولة الأموية بالترتيب، والتعرف على أبرز صفاتهم.
          </p>
        </div>

        {/* 3. عنوان قسم الخلفاء */}
        <div className="text-center">
          <h3 className="text-4xl font-bold inline-block border-b-4 border-[#d4af37] pb-2 text-[#5d4a36]">
            🌟 أشهر خلفاء الدولة الأموية الأربعة
          </h3>
        </div>

        {/* 4. كروت الخلفاء (التقسيمة الرباعية) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {caliphs.map((caliph, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl shadow-lg border-t-8 ${caliph.borderColor} p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-all duration-300 border border-[#ede3d5]`}
            >
              <div className="w-16 h-16 bg-[#f7f3eb] rounded-full flex items-center justify-center text-3xl shadow-inner mb-4 border border-[#ede3d5]">
                {caliph.icon}
              </div>
              
              <span className="bg-[#efe9dd] text-[#5d4a36] text-[10px] font-bold px-4 py-1 rounded-full mb-3 uppercase tracking-tighter">
                {caliph.title}
              </span>
              
              <h4 className="text-xl font-bold text-[#5d4a36] mb-1">{caliph.name}</h4>
              <p className="text-[#c5a059] text-sm font-bold mb-4">{caliph.years}</p>
              
              <div className="w-full h-px bg-[#f7f3eb] mb-4"></div>
              
              <p className="text-gray-600 text-sm leading-relaxed font-normal">
                {caliph.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 5. قسم الترتيب الزمني */}
        <section className="mt-20 max-w-5xl mx-auto bg-[#5d4a36] p-10 rounded-[2rem] shadow-xl text-center">
          <h3 className="text-2xl font-bold text-[#fdfbf7] mb-10">
            📋 ترتيب الخلفاء الأربعة
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-6">
            {caliphs.map((c, i) => (
              <React.Fragment key={i}>
                <div className="bg-[#fefaf2] text-[#5d4a36] px-6 py-3 rounded-xl font-bold shadow-md border-2 border-[#d4af37]">
                  {c.name}
                </div>
                {i < 3 && <span className="text-3xl text-[#d4af37] hidden md:block">←</span>}
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* 6. أزرار التنقل (تصميم مطابق لصفحة النشأة) */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-16 pt-10 border-t border-[#ede3d5]">
          <a 
            href="/subject1" 
            className="px-10 py-3 bg-[#c2b29a] text-white rounded-xl hover:bg-[#5d4a36] transition-all text-center w-full md:w-auto font-medium shadow-md"
          >
            ← الموضوع السابق: النشأة والازدهار
          </a>

          <a 
            href="/subject3" 
            className="px-10 py-3 bg-[#5d4a36] text-[#d4af37] rounded-xl hover:bg-[#3d2b1f] transition-all text-center w-full md:w-auto font-bold shadow-lg border-2 border-[#d4af37]"
          >
            الموضوع الثالث: أبرز الأعمال ←
          </a>
        </div>

      </div>
    </div>
  );
}