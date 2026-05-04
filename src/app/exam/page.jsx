"use client";
import React, { useState } from 'react';

export default function FinalQuiz() {
  const [quizStarted, setQuizStarted] = useState(false); // حالة للتحكم في ظهور الاختبار
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const questions = [
    {
      questionText: "من هو مؤسس الدولة الأموية الذي نقل العاصمة إلى دمشق؟",
      answerOptions: [
        { answerText: "عبد الملك بن مروان", isCorrect: false },
        { answerText: "معاوية بن أبي سفيان", isCorrect: true },
        { answerText: "عمر بن عبد العزيز", isCorrect: false },
        { answerText: "الوليد بن عبد الملك", isCorrect: false },
      ],
    },
    {
      questionText: "ما هو الإنجاز الأبرز للخليفة عبد الملك بن مروان في المجال الاقتصادي؟",
      answerOptions: [
        { answerText: "بناء مدينة القيروان", isCorrect: false },
        { answerText: "تعريب الدواوين وسك العملة العربية", isCorrect: true },
        { answerText: "توسعة الحرمين الشريفين", isCorrect: false },
        { answerText: "بناء المسجد الأموي", isCorrect: false },
      ],
    },
    {
      questionText: "أي خليفة لقب بـ 'خامس الخلفاء الراشدين' لعدله وزهده؟",
      answerOptions: [
        { answerText: "عمر بن عبد العزيز", isCorrect: true },
        { answerText: "مروان بن محمد", isCorrect: false },
        { answerText: "يزيد بن معاوية", isCorrect: false },
        { answerText: "سليمان بن عبد الملك", isCorrect: false },
      ],
    },
    {
      questionText: "ما هي المعركة التي انتهت بهزيمة الأمويين وسقوط دولتهم عام 132هـ؟",
      answerOptions: [
        { answerText: "معركة القادسية", isCorrect: false },
        { answerText: "معركة اليرموك", isCorrect: false },
        { answerText: "معركة الزاب", isCorrect: true },
        { answerText: "معركة حطين", isCorrect: false },
      ],
    },
    {
      questionText: "شيد الخليفة الوليد بن عبد الملك المسجد الأموي في مدينة:",
      answerOptions: [
        { answerText: "القدس", isCorrect: false },
        { answerText: "القاهرة", isCorrect: false },
        { answerText: "بغداد", isCorrect: false },
        { answerText: "دمشق", isCorrect: true },
      ],
    },
  ];

  const startQuiz = () => {
    setQuizStarted(true);
    setShowScore(false);
    setScore(0);
    setCurrentQuestion(0);
  };

  const handleAnswerClick = (isCorrect, index) => {
    setSelectedAnswer(index);
    setIsCorrect(isCorrect);
    
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#f7f3eb] text-[#5d4a36] font-sans pb-20">
      
      {/* 1. الهيدر مع زرار الاختبار الفعال */}
      <header className="bg-[#5d4a36] text-[#fdfbf7] py-6 px-10 border-b-4 border-[#d4af37] shadow-md flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="text-2xl">🏛️</span>
          <h1 className="text-xl font-bold text-[#d4af37] hidden md:block">موقع الدولة الأموية التعليمي</h1>
        </div>
        
        {/* زرار الهيدر اللي بيشغل الاختبار */}
        <button 
          onClick={startQuiz}
          className="bg-[#d4af37] text-[#5d4a36] px-6 py-2 rounded-full font-bold hover:bg-[#c5a059] transition-all"
        >
          الاختبار
        </button>
      </header>

      <main className="container mx-auto px-6 py-12 flex flex-col items-center">
        
        {/* حالة ما قبل بدء الاختبار (واجهة ترحيبية) */}
        {!quizStarted ? (
          <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-12 border border-[#e2d7c5] text-center mb-16">
            <div className="text-7xl mb-6">📝</div>
            <h2 className="text-4xl font-bold mb-6 text-[#5d4a36]">جاهز لبدء الاختبار النهائي؟</h2>
            <p className="text-xl mb-10 text-gray-600 leading-relaxed">
              هذا الاختبار يتكون من 5 أسئلة اختيار من متعدد تغطي جميع مواضيع الدولة الأموية. هل أنت مستعد لتحدي معلوماتك؟
            </p>
            <button 
              onClick={startQuiz}
              className="px-16 py-5 bg-[#5d4a36] text-[#d4af37] rounded-full text-2xl font-bold shadow-2xl hover:bg-[#3d2b1f] transition-all transform hover:scale-105"
            >
              ابدأ الاختبار الآن 
            </button>
          </div>
        ) : (
          /* صندوق الاختبار (يظهر فقط عند الضغط على الأزرار) */
          <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-8 border border-[#e2d7c5] mb-16 animate-fadeIn">
            {showScore ? (
              <div className="text-center py-10">
                <div className="text-6xl mb-6">🏆</div>
                <h2 className="text-4xl font-bold mb-4">انتهى الاختبار!</h2>
                <p className="text-2xl mb-8 font-light">
                  لقد حصلت على <span className="text-[#d4af37] font-bold">{score}</span> من أصل <span className="font-bold">{questions.length}</span>
                </p>
                <button 
                  onClick={startQuiz}
                  className="bg-[#d4af37] text-[#5d4a36] px-10 py-3 rounded-xl font-bold hover:bg-[#c5a059] transition-all shadow-lg"
                >
                  إعادة الاختبار 
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <div className="flex justify-between mb-3 font-medium">
                    <span>السؤال {currentQuestion + 1} من {questions.length}</span>
                    <span className="text-[#d4af37]">التقدم: {Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
                  </div>
                  <div className="w-full bg-[#f7f3eb] h-3 rounded-full overflow-hidden border border-[#ede3d5]">
                    <div 
                      className="bg-[#d4af37] h-full transition-all duration-500"
                      style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mb-10 text-right">
                  <h2 className="text-2xl md:text-3xl font-bold leading-relaxed text-[#5d4a36]">
                    {questions[currentQuestion].questionText}
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {questions[currentQuestion].answerOptions.map((option, index) => (
                    <button
                      key={index}
                      disabled={selectedAnswer !== null}
                      onClick={() => handleAnswerClick(option.isCorrect, index)}
                      className={`p-5 text-right text-lg rounded-2xl border-2 transition-all duration-300 font-medium
                        ${selectedAnswer === index 
                          ? (isCorrect ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800')
                          : 'bg-[#fefaf2] border-[#e2d7c5] hover:border-[#d4af37] hover:bg-white'
                        }
                      `}
                    >
                      {option.answerText}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* أزرار التنقل (ثابتة في الصفحة) */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 w-full max-w-3xl pt-10 border-t border-[#ede3d5]">
          <a 
            href="/subject4" 
            className="px-10 py-3 bg-[#c2b29a] text-white rounded-xl hover:bg-[#5d4a36] transition-all text-center w-full md:w-auto font-medium shadow-md"
          >
            ← الموضوع السابق: سقوط الدولة
          </a>

          <a 
            href="/" 
            className="px-10 py-3 bg-[#5d4a36] text-[#d4af37] rounded-xl hover:bg-[#3d2b1f] transition-all text-center w-full md:w-auto font-bold shadow-lg border-2 border-[#d4af37]"
          >
            العودة للرئيسية 🏠
          </a>
        </div>
      </main>

      
    </div>
  );
}