"use client";

import React from 'react';
import StepCard from '@/components/StepCard';
import { steps } from '@/data/steps';

export default function LessonPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 transition-colors duration-500 pb-20 selection:bg-cyan-500/30">
      
      {/* رأس الصفحة - Cosmic Hero Section */}
      <header className="relative h-96 w-full overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-[#020617] text-white transition-all duration-500">
        {/* تأثير النجوم المتناثرة خلفية */}
        <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        
        <div className="container relative z-10 mx-auto flex h-full flex-col justify-center px-6 text-right">
          <div className="inline-block w-fit px-4 py-1 mb-4 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold tracking-widest uppercase animate-pulse">
             المرحلة التعليمية الأولى
          </div>
          <h1 className="text-5xl font-black sm:text-7xl bg-clip-text text-transparent bg-gradient-to-l from-cyan-400 via-blue-400 to-purple-500 drop-shadow-sm">
            رحلة الوضوء <span className="text-4xl">✨</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg opacity-80 sm:text-xl leading-relaxed text-slate-300">
            تطهّر كأنك تستعد لرحلة بين النجوم؛ الوضوء ليس مجرد غسل أعضاء، بل هو طاقة ونور للمسلم.
          </p>
        </div>
        
        {/* تلاشي سفلي ناعم */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#020617] to-transparent"></div>
      </header>

      {/* شريط التقدم الفضائي - Star Tracker */}
      <div className="sticky top-0 z-30 bg-[#020617]/80 py-5 shadow-2xl shadow-cyan-900/10 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6 flex justify-between items-center flex-row-reverse">
          <div className="flex items-center gap-3 flex-row-reverse">
             <div className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></div>
             <span className="text-sm font-black tracking-tighter text-cyan-400">
                قيد التقدم: {steps.length} محطات مباركة
             </span>
          </div>
          <div className="flex gap-1.5">
             {steps.map((s) => (
               <div key={s.id} className="h-1.5 w-10 rounded-full bg-slate-800 overflow-hidden border border-white/5">
                 <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 w-full opacity-20 group-hover:opacity-100 transition-all duration-700"></div>
               </div>
             ))}
          </div>
        </div>
      </div>

      <main className="container mx-auto mt-24 max-w-5xl px-6">
        <div className="space-y-40">
          {steps.map((step, index) => (
            <section key={step.id} className="relative group">
              {/* الخط الرابط النيوني */}
              {index !== steps.length - 1 && (
                <div className="absolute right-10 top-36 -z-10 hidden h-full w-[2px] bg-gradient-to-b from-cyan-500/40 via-purple-500/20 to-transparent md:block" />
              )}
              
              <div className="relative z-10 transition-all duration-500 group-hover:translate-x-[-10px]">
                <StepCard 
                  stepNumber={step.id}
                  title={step.title}
                  description={step.description}
                  image={step.image}
                  video={step.video}
                />
              </div>
              
              {/* توهج خلفي للمحطة */}
              <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity -z-20 blur-2xl"></div>
            </section>
          ))}
        </div>

        {/* كارت الاختبار - Galactic Quiz */}
        <div className="mt-40 p-12 rounded-[3rem] bg-gradient-to-br from-slate-900 to-blue-950 border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.1)] text-right relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]"></div>
          
          <h3 className="text-2xl font-black text-white mb-8 flex items-center flex-row-reverse gap-3">
            <span className="p-3 bg-cyan-500/20 rounded-2xl text-cyan-400">🚀</span> 
            تحدي المعلومات:
          </h3>
          <p className="text-2xl mb-10 text-slate-200 font-medium">ما عدد مرات غسل اليدين في الوضوء؟</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <button className="py-5 px-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all text-lg font-bold">مرة واحدة</button>
            <button className="py-5 px-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/50 transition-all text-lg font-bold">مرتين</button>
            <button className="py-5 px-8 rounded-2xl bg-cyan-600 text-white shadow-[0_10px_30px_rgba(8,145,178,0.4)] hover:scale-105 transition-all text-lg font-black italic">ثلاث مرات ✅</button>
          </div>
        </div>

        {/* الخاتمة - Mission Accomplished */}
        <footer className="mt-40 relative overflow-hidden rounded-[4rem] bg-gradient-to-r from-blue-600 to-cyan-500 p-20 text-center shadow-2xl">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl font-black text-white drop-shadow-lg">انتهت المهمة بنجاح! 🌌</h2>
            <p className="mt-6 text-xl text-cyan-50 max-w-2xl mx-auto font-medium opacity-90">
              لقد أتممت تعلم خطوات الطهارة. أنت الآن جاهز للانطلاق نحو الصلاة بقلب نقي ونور يملأ كيانك.
            </p>
            <div className="mt-12">
              <a href="/quiz" 
                 className="group inline-flex items-center gap-4 rounded-full bg-slate-950 px-16 py-6 text-2xl font-black text-white transition-all hover:scale-110 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                ابدأ الاختبار النهائي
                <span className="transition-transform group-hover:translate-x-[-5px]">🏆</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}