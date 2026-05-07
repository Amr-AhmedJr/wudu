"use client";

import React from 'react';

export default function AboutPage() {
  const features = [
    {
      title: "تعليم تفاعلي",
      description: "نستخدم تقنيات العرض الحديثة والصور عالية الجودة لتبسيط مفاهيم الطهارة بأسلوب بصري مذهل.",
      icon: "🛰️"
    },
    {
      title: "نظام التقييم الذكي",
      description: "خوارزمية اختبارات تفاعلية تقيس مدى استيعاب المسافر الصغير للمعلومات وتشجعه على الإتقان.",
      icon: "🧪"
    },
    {
      title: "هوية عصرية",
      description: "تصميم يدمج بين القيم الروحية والجماليات التكنولوجية لغرس الاعتزاز بالهوية في جيل المستقبل.",
      icon: "🌌"
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] transition-colors duration-700 pb-32 selection:bg-cyan-500/30">
      
      {/* 1. Hero Section - Deep Space Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-blue-950 to-[#020617] py-32 border-b border-white/5">
        {/* تأثير النجوم المتناثرة */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-500/5 to-purple-500/5"></div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-black tracking-[0.2em] uppercase">
             مركز القيادة والتحكم
          </div>
          <h1 className="text-5xl font-black sm:text-7xl mb-8 bg-clip-text text-transparent bg-gradient-to-l from-cyan-400 via-blue-400 to-purple-500">
            عن منصة <span className="text-white">وضوء</span>
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-slate-400 leading-relaxed font-medium">
            مهمتنا هي إعادة تعريف تجربة التعلم الديني للأطفال، عبر دمج التكنولوجيا الحديثة بالقيم الروحية السامية في رحلة بصرية لا تُنسى.
          </p>
        </div>
      </section>

      {/* 2. Mission & Image - Side by Side */}
      <main className="container mx-auto mt-32 px-6">
        <div className="grid gap-20 lg:grid-cols-2 items-center">
          <div className="text-right space-y-8 order-2 lg:order-1">
            <h2 className="text-4xl font-black text-white flex items-center justify-end gap-4">
               رؤيتنا المستقبيلة <span className="text-cyan-500 text-3xl">🚀</span>
            </h2>
            <p className="text-xl text-slate-400 leading-[2] border-r-4 border-cyan-500 pr-8 bg-gradient-to-l from-cyan-500/5 to-transparent py-4 rounded-l-2xl">
              نطمح لتطوير جيل مسلم متصل بعبادته عبر أدوات رقمية تفاعلية، حيث تصبح "الطهارة" رحلة استكشافية ممتعة، وليس مجرد خطوات للتنفيذ.
            </p>
            <div className="pt-6 flex justify-end gap-4">
               {["ابتكار", "إتقان", "استدامة"].map((text) => (
                 <span key={text} className="px-6 py-2 rounded-xl bg-slate-900 border border-white/10 text-cyan-400 text-sm font-black tracking-wider shadow-xl">
                   {text}
                 </span>
               ))}
            </div>
          </div>
          
          {/* Cosmic Image Container */}
          <div className="order-1 lg:order-2 relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity"></div>
            <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 border border-white/10 shadow-2xl p-4">
               <div className="rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-slate-800 to-[#020617] flex items-center justify-center p-12">
                 <img 
                   src="/assets/image/water.png" 
                   alt="Energy Drop" 
                   className="w-full h-80 object-contain drop-shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-6" 
                 />
               </div>
            </div>
          </div>
        </div>

        {/* 3. Features Grid - Cyber Style Cards */}
        <div className="mt-48">
          <h2 className="text-center text-4xl font-black text-white mb-20 tracking-tight">لماذا تختار منصة وضوء؟</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-slate-900/50 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/5 transition-all hover:border-cyan-500/50 hover:-translate-y-3 text-right"
              >
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]"></div>
                
                <div className="mb-8 text-5xl w-20 h-20 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-500 shadow-2xl">
                  {feature.icon}
                </div>
                <h3 className="mb-4 text-2xl font-black text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed group-hover:text-slate-300 transition-colors">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Call to Action - The Final Launch */}
        <div className="mt-48 relative rounded-[4rem] bg-gradient-to-r from-blue-600 to-cyan-500 p-20 text-center shadow-[0_20px_80px_rgba(6,182,212,0.3)] overflow-hidden group">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          {/* Animated Glow */}
          <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-to-br from-white/20 to-transparent rotate-45 translate-y-[-50%] group-hover:translate-y-[50%] transition-transform duration-[2000ms]"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl font-black mb-8 text-white drop-shadow-2xl">جاهز للانطلاق؟ 👨‍🚀</h2>
            <p className="text-2xl text-cyan-50 mb-14 font-medium opacity-90 max-w-2xl mx-auto">ابدأ رحلة طفلك التعليمية الآن واكتشف بُعداً جديداً للطهارة.</p>
            <a 
              href="/lesson" 
              className="inline-flex items-center gap-4 rounded-full bg-slate-950 px-20 py-7 text-2xl font-black text-white shadow-2xl transition-all hover:scale-110 hover:shadow-cyan-500/40 active:scale-95"
            >
              بدء المهمة التعليمية 
              <span className="text-3xl">🚀</span>
            </a>
          </div>
        </div>
      </main>

      {/* Footer Decoration */}
      <div className="mt-32 text-center text-slate-600 font-bold tracking-widest text-xs uppercase opacity-30">
         WUDHU OS // VERSION 4.0.0
      </div>
    </div>
  );
}