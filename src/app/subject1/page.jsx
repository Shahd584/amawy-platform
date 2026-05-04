export default function Subject1() {
  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans font-light pb-20">
      
      {/* 1. رأس الصفحة - العنوان بالبني والذهبي */}
      <section className="bg-[#5d4a36] text-[#fdfbf7] py-12 px-4 text-center border-b-4 border-[#d4af37] shadow-sm">
        <h1 className="text-3xl md:text-4xl font-medium mb-3 text-[#d4af37]">
          الموضوع الأول: نشأة الدولة الأموية وازدهارها
        </h1>
        <p className="text-3xl opacity-90 text-[#f7f3eb]">
           كيف بدأت الدولة الأموية وما سر ازدهارها؟
        </p>
      </section>

      <div className="container mx-auto px-6 mt-10 space-y-12">
        
        {/* 2. الهدف التعليمي - مستطيل أوف وايت بكلام بني */}
        <div className="max-w-5xl mx-auto bg-[#fefaf2] p-8 rounded-3xl shadow-md border border-[#e2d7c5] flex flex-col items-center text-center">
          <div className="text-5xl mb-4"></div>
          <h2 className="text-4xl font-medium text-[#5d4a36] mb-4 underline decoration-[#d4af37]">الهدف التعليمي</h2>
          <p className="text-4xl leading-relaxed text-[#5d4a36]">
            أن يذكر الطالب تاريخ تأسيس الدولة الأموية، والعوامل التي أدت إلى ازدهار الحضارة الإسلامية في عصرها.
          </p>
        </div>

        {/* 3. تأسيس الدولة الأموية - كلام بني وتنسيق مرتب */}
        <div className="max-w-5xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-[#ede3d5]">
          <div className="flex items-center gap-4 mb-6 border-b border-[#d4af37] pb-3">
            <span className="text-4xl">📅</span>
            <h3 className="text-4xl font-medium text-[#5d4a36]">تأسيس الدولة الأموية</h3>
          </div>
          <div className="text-3xl leading-loose text-[#5d4a36] space-y-4">
            <p>
              تأسست الدولة الأموية بعد انتهاء عصر الخلفاء الراشدين، واستمرت نحو <span className="font-bold text-[#c5a059]">91 عاماً</span> من عام <span className="font-bold text-[#c5a059]">41 هـ</span> إلى عام <span className="font-bold text-[#c5a059]">132 هـ</span>.
            </p>
            <p>
              أسسها <span className="font-bold text-[#c5a059]">معاوية بن أبي سفيان</span> (رضي الله عنه)، وجعل عاصمتها مدينة <span className="font-bold text-[#c5a059]">دمشق</span> في بلاد الشام، وامتدت دولته لتشمل مساحات شاسعة من العالم الإسلامي.
            </p>
          </div>
        </div>

        {/* 4. أسباب الازدهار - كروت بخلفيات فاتحة ونصوص بنية */}
        <div className="max-w-6xl mx-auto">
          <h3 className="text-center text-3xl font-medium mb-10 text-[#5d4a36]">🌟 أسباب ازدهار الحضارة الإسلامية في عصر الدولة الأموية</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-[#5d4a36]">
            {/* الكارت الأول */}
            <div className="bg-[#fefaf2] p-8 rounded-2xl shadow-sm border border-[#ede3d5] text-center hover:border-[#d4af37] transition-all">
              <div className="text-4xl mb-4">⚔️</div>
              <h4 className="text-3xl font-bold mb-3">استكمال الفتوحات</h4>
              <p className="leading-relaxed opacity-140 font-normal">استكمال الفتوحات الإسلامية، مما أدى إلى اتساع حدود الدولة شرقاً وغرباً.</p>
            </div>
            {/* الكارت الثاني */}
            <div className="bg-[#f0f9ff]/30 p-8 rounded-2xl shadow-sm border border-[#ede3d5] text-center hover:border-[#d4af37] transition-all border-t-4 border-t-[#d4af37]">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-3xl font-bold mb-3">الاهتمام بالعلوم والفنون</h4>
              <p className="leading-relaxed opacity-140 font-normal">الاهتمام بالعلوم والفنون والعمارة، فازدهرت الحضارة الإسلامية وتطورت في شتى المجالات.</p>
            </div>
            {/* الكارت الثالث */}
            <div className="bg-[#fefaf2] p-8 rounded-2xl shadow-sm border border-[#ede3d5] text-center hover:border-[#d4af37] transition-all">
              <div className="text-4xl mb-4">🏛️</div>
              <h4 className="text-3xl font-bold mb-3">تنظيم شؤون الدولة</h4>
              <p className="leading-relaxed opacity-140 font-normal">تنظيم شؤون الدولة داخلياً وخارجياً، مما أتاح استقراراً سياسياً وإدارياً طويلاً.</p>
            </div>
          </div>
        </div>

        {/* 5. خريطة الامتداد - شكل جمالي بالبني الداكن */}
        <div className="max-w-5xl mx-auto bg-[#5d4a36] p-10 rounded-3xl border border-[#d4af37] text-center shadow-lg">
          <h3 className="text-2xl font-medium mb-8 text-[#d4af37] flex items-center justify-center gap-2">
            📖 امتداد الدولة الأموية
          </h3>
          <div className="flex flex-col md:flex-row justify-around items-center gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-[#f7f3eb] rounded-full flex items-center justify-center shadow-sm mb-2 text-2xl">🌊</div>
              <p className="font-bold text-[#d4af37]">غرباً</p>
              <p className="text-[#f7f3eb]">المحيط الأطلنطي</p>
            </div>
            <div className="text-[#d4af37] text-3xl hidden md:block">←───</div>
            <div className="bg-[#f7f3eb] px-10 py-5 rounded-2xl shadow-inner border border-[#d4af37]">
              <p className="text-[#5d4a36] font-bold text-2xl">دمشق</p>
              <p className="text-[#5d4a36]/60 text-sm">العاصمة</p>
            </div>
            <div className="text-[#d4af37] text-3xl hidden md:block">───→</div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-[#f7f3eb] rounded-full flex items-center justify-center shadow-sm mb-2 text-2xl">🌏</div>
              <p className="font-bold text-[#d4af37]">شرقاً</p>
              <p className="text-[#f7f3eb]">بلاد الهند</p>
            </div>
          </div>
        </div>

        {/* 6. الخلاصة الختامية */}
        <div className="max-w-5xl mx-auto bg-[#efe9dd] p-8 rounded-3xl border-r-8 border-[#5d4a36] shadow-sm">
          <p className="text-2xl italic leading-loose text-[#5d4a36] text-center">
            "استمرت الدولة الأموية نحو <span className="font-bold text-[#c5a059]">91 عاماً</span>، وخلال هذه الحقبة ازدهرت الحضارة الإسلامية بشكل غير مسبوق، فامتدت حدود الدولة من المحيط الأطلنطي غرباً حتى سواحل بلاد الهند شرقاً."
          </p>
        </div>

        {/* أزرار التنقل */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-16">
          <a href="/" className="px-10 py-3 bg-[#c2b29a] text-white rounded-xl hover:bg-[#5d4a36] transition-all text-center w-full md:w-auto font-medium shadow-md">
            الرئيسية
          </a>
          <a href="/subject2" className="px-10 py-3 bg-[#5d4a36] text-[#d4af37] rounded-xl hover:bg-[#3d2b1f] transition-all text-center w-full md:w-auto font-bold shadow-lg border border-[#d4af37]">
             الموضوع التالي: أشهر الخلفاء ←
          </a>
        </div>

      </div>
    </div>
  );
}