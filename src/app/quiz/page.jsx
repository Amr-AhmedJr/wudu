"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const quizQuestions = [
  {
    id: 1,
    question: "ما أول خطوة في الوضوء؟",
    options: ["غسل اليدين", "النية وقول 'بسم الله'", "غسل الوجه", "غسل القدمين"],
    answer: "النية وقول 'بسم الله'"
  },
  {
    id: 2,
    question: "كم مرة نغسل اليدين في بداية الوضوء؟",
    options: ["مرة واحدة", "مرتين", "ثلاث مرات", "أربع مرات"],
    answer: "ثلاث مرات"
  },
  {
    id: 3,
    question: "ماذا نفعل بعد المضمضة؟",
    options: ["غسل الوجه", "الاستنشاق", "غسل اليدين", "مسح الرأس"],
    answer: "الاستنشاق"
  },
  {
    id: 4,
    question: "كم مرة يتم مسح الرأس؟",
    options: ["مرة واحدة", "مرتين", "ثلاث مرات", "أربع مرات"],
    answer: "مرة واحدة"
  },
  {
    id: 5,
    question: "بأي قدم نبدأ عند غسل القدمين؟",
    options: ["اليسرى", "اليمنى", "لا فرق", "الاثنتين معاً"],
    answer: "اليمنى"
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswerClick = (option) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);
    const correct = option === quizQuestions[currentQuestion].answer;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < quizQuestions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (showResult) {
    return (
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center px-4 text-center bg-[#020617]">
        <div className="w-full max-w-lg rounded-[3rem] bg-slate-900/50 backdrop-blur-xl p-12 border border-white/10 shadow-[0_0_80px_rgba(6,182,212,0.15)] relative overflow-hidden">
          {/* تأهج خلفي */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="mb-8 text-7xl animate-pulse">{score >= 3 ? '🏆' : '👨‍🚀'}</div>
            <h2 className="mb-4 text-4xl font-black text-white">اكتمال المهمة!</h2>
            <div className="mb-8 inline-block px-8 py-4 rounded-3xl bg-cyan-500/10 border border-cyan-500/30">
                <span className="text-5xl font-black text-cyan-400">{score}</span>
                <span className="text-2xl text-cyan-400/50"> / {quizQuestions.length}</span>
            </div>
            
            <p className="mb-10 text-xl text-slate-300 font-medium">
              {score === quizQuestions.length 
                ? "مذهل! لقد أصبحت خبيراً في طهارة المسلم 🌟" 
                : "عمل جيد أيها المسافر! راجع المحطات لتصل للعلامة الكاملة 🌌"}
            </p>
            
            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => window.location.reload()}
                className="w-full rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 py-5 text-xl font-black text-white transition-all hover:scale-[1.02] shadow-lg shadow-cyan-900/40"
              >
                إعادة المحاولة 🔄
              </button>
              <Link 
                href="/lesson"
                className="w-full rounded-2xl bg-white/5 py-5 text-xl font-bold text-slate-300 border border-white/10 transition-all hover:bg-white/10"
              >
                العودة للدرس 📖
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const q = quizQuestions[currentQuestion];

  return (
    <main className="min-h-screen bg-[#020617] text-slate-200 px-4 py-16 selection:bg-cyan-500/30">
      <div className="container mx-auto max-w-2xl">
        
        {/* مؤشر التقدم الفضائي */}
        <div className="mb-16">
          <div className="mb-4 flex justify-between items-end">
            <div className="text-right">
                <p className="text-xs uppercase tracking-widest text-cyan-500 font-black">المحطة الحالية</p>
                <h4 className="text-2xl font-black text-white">السؤال {currentQuestion + 1}</h4>
            </div>
            <div className="text-right">
                <p className="text-xs uppercase tracking-widest text-purple-500 font-black">النقاط</p>
                <h4 className="text-2xl font-black text-white">{score}</h4>
            </div>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-900 border border-white/5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-all duration-700 shadow-[0_0_15px_rgba(6,182,212,0.6)]"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* بطاقة السؤال - Glassmorphism */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900/40 backdrop-blur-md p-10 border border-white/10 shadow-2xl">
          
          {/* التغذية الراجعة */}
          {selectedAnswer !== null && (
            <div className={`absolute inset-0 z-20 flex flex-col items-center justify-center backdrop-blur-md transition-all duration-500 ${isCorrect ? 'bg-cyan-500/10' : 'bg-red-500/10'}`}>
              <div className={`p-6 rounded-full mb-4 ${isCorrect ? 'bg-cyan-500/20 text-cyan-400' : 'bg-red-500/20 text-red-400'}`}>
                 {isCorrect ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                 ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                 )}
              </div>
              <span className={`text-3xl font-black tracking-tight ${isCorrect ? 'text-cyan-400' : 'text-red-400'}`}>
                {isCorrect ? 'إجابة دقيقة!' : 'فقدنا المسار!'}
              </span>
            </div>
          )}

          <h2 className="mb-12 text-3xl font-black text-white leading-snug text-right">
            {q.question}
          </h2>

          <div className="grid gap-5">
            {q.options.map((option, index) => {
              let buttonStyle = "border-white/5 bg-white/5 hover:bg-white/10 hover:border-cyan-500/40 text-slate-300";
              
              if (selectedAnswer === option) {
                buttonStyle = isCorrect 
                    ? "border-cyan-500 bg-cyan-500/20 text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
                    : "border-red-500 bg-red-500/20 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)]";
              }

              return (
                <button
                  key={index}
                  disabled={selectedAnswer !== null}
                  onClick={() => handleAnswerClick(option)}
                  className={`w-full rounded-[1.5rem] border-2 p-6 text-right text-xl font-bold transition-all duration-300 active:scale-[0.98] ${buttonStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* تزيين سفلي */}
        <p className="mt-8 text-center text-slate-500 text-sm font-medium tracking-widest uppercase">
            نظام التقييم الذكي v2.0
        </p>
      </div>
    </main>
  );
}