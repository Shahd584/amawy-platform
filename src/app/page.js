export default function HomePage() {
  const topics = [
    { title: "نشأة الدولة وازدهارها", icon: "🌙", path: "/subject1" },
    { title: "أشهر خلفاء الدولة", icon: "👑", path: "/subject2" },
    { title: "أهم إنجازات الخلفاء", icon: "🏛️", path: "/subject3" },
    { title: "أسباب سقوط الدولة", icon: "⚔️", path: "/subject4" },
  ];

  const timeline = [
    { year: "41 هـ", event: "تأسيس الدولة الأموية على يد معاوية بن أبي سفيان" },
    { year: "65 هـ", event: "تولي عبد الملك بن مروان وتوحيد الدولة" },
    { year: "86 هـ", event: "تولي الوليد بن عبد الملك (العصر الذهبي)" },
    { year: "132 هـ", event: "معركة الزاب وسقوط الدولة الأموية" },
  ];

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans font-medium pb-10">
      
      {/* 1. رأس الصفحة (Header) - بني فاتح هادئ */}
      <section className="bg-[#bda88e] text-[#fdfbf7] py-16 px-4 text-center border-b-4 border-[#d4af37] shadow-sm">
        <h1 className="text-5xl md:text-7xl font-serif font-black mb-4 drop-shadow-sm">
          منصة الدولة الأموية التعليمية
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 opacity-95">
          للصف السادس الابتدائي - الفصل الدراسي الأول
        </h2>
      </section>

      {/* 2. قسم "الدولة الأموية" - التصميم الفخم */}
      <section className="bg-[#5d4a36] text-[#fdfbf7] py-16 px-4 text-center border-b-4 border-[#d4af37] shadow-xl relative -mt-10 mx-4 md:mx-10 rounded-3xl z-10">
        <h3 className="text-5xl md:text-7xl font-serif font-black mb-4 drop-shadow-lg text-[#d4af37]">
          الدولة الأموية 41 هـ - 132هـ
        </h3>
        <p className="text-3xl md:text-4xl font-bold mb-3 opacity-90 text-[#f7f3eb]">
          أحداث وشخصيات بارزة في التاريخ الإسلامي
        </p>
        <p className="text-2xl md:text-3xl tracking-widest opacity-80 font-bold text-[#f0e6d2]">
          تاريخ الحضارة الإسلامية العريقة
        </p>
      </section>

      {/* 3. مربع الترحيب الكريمي */}
      <section className="container mx-auto px-6 mt-12 relative z-0">
        <div className="max-w-5xl mx-auto bg-[#fefaf2] p-10 rounded-3xl shadow-xl border border-[#e2d7c5] text-center">
          <h4 className="text-4xl md:text-5xl font-bold text-[#7a634a] mb-6">
            مرحباً بكم يا مؤرخي المستقبل!
          </h4>
          <p className="text-2xl md:text-3xl leading-relaxed text-slate-700 mb-6 font-bold">
            اليوم، سنفتح معًا صندوق الكنوز.... لكن كنوزنا ليست ذهبًا، بل هي مواقف، قيم، وبطولات إسلامية جعلت لغتنا وديننا في كل مكان.
          </p>
          <p className="text-3xl font-black text-[#c5a059]">
            أهلاً بكم في درس الدولة الأموية.
          </p>
        </div>
      </section>

      {/* 4. كروت محتوى الدرس (أزرار المواضيع) */}
      <section className="container mx-auto px-6 py-20">
        <h3 className="text-center text-5xl font-bold mb-16 border-b-4 border-[#d4af37] w-fit mx-auto pb-2 text-[#7a634a]">
          محتوى الدرس
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topics.map((topic, i) => (
            <div key={i} className="bg-[#ffffff] rounded-[2.5rem] shadow-md border-2 border-[#ede3d5] flex flex-col items-center p-8 hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="text-8xl mb-6">{topic.icon}</div>
              {/* تغيير لون الكلام داخل الكارت للون بني ذهبي وتكبيره */}
              <h4 className="text-3xl font-black text-center mb-8 h-20 text-[#8e6d45]">
                {topic.title}
              </h4>
              <a href={topic.path} className="w-full bg-[#5d4a36] text-[#d4af37] py-4 rounded-2xl font-black text-center text-xl hover:bg-[#3d2b1f] transition-all shadow-lg">
                دخول الموضوع ←
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. الخط الزمني للدولة */}
      <section className="bg-[#efe9dd] py-24 border-y-2 border-[#e2d7c5] text-[#5d4a36]">
        <div className="container mx-auto px-6">
          <h3 className="text-center text-5xl font-black mb-20">الخط الزمني للدولة الأموية</h3>
          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-[#c2b29a] -translate-y-1/2 hidden md:block"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
              {timeline.map((item, index) => (
                <div key={index} className="flex flex-col items-center group">
                  <div className="w-24 h-24 bg-[#5d4a36] rounded-full border-4 border-[#d4af37] flex items-center justify-center text-[#d4af37] font-black text-xl shadow-lg z-10 mb-6 group-hover:scale-110 transition-transform">
                    {item.year}
                  </div>
                  <div className="bg-white p-8 rounded-2xl shadow-md border-2 border-[#e2d7c5] text-center w-full min-h-[120px] flex items-center justify-center">
                    <h5 className="text-2xl font-bold leading-snug">{item.event}</h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. الزرار الكبير (قبل الفوتر) */}
      <section className="py-24 text-center bg-[#f7f3eb]">
        <div className="container mx-auto px-6">
          <p className="text-[#7a634a] text-3xl mb-12 font-black italic">
            "رحلة الألف ميل تبدأ بخطوة.. ابدأ الآن بتعلم نشأة الدولة"
          </p>
          <a 
            href="/subject1" 
            className="inline-flex items-center justify-center px-20 py-6 bg-[#5d4a36] text-[#d4af37] text-4xl font-black rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:bg-[#3d2b1f] hover:scale-105 transition-all border-4 border-[#d4af37] group"
          >
            ابدأ رحلة التعلم 
            <span className="mr-6 group-hover:translate-x-[-15px] transition-transform">←</span>
          </a>
        </div>
      </section>

    </div>
  );
}