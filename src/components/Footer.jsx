"use client";

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#020617] py-16 overflow-hidden">
      {/* تأثير تزييني في الخلفية */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid gap-12 md:grid-cols-3 text-right">
          
          {/* القسم الأول: عن المنصة */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-l from-cyan-400 to-blue-500">
              منصة وضوء 🛰️
            </h3>
            <p className="text-slate-400 leading-relaxed text-base">
              مختبر تعليمي رقمي مخصص لتبسيط علوم الطهارة للأجيال القادمة، ندمج فيه بين أصالة القيم وتكنولوجيا المستقبل.
            </p>
            <div className="flex justify-end gap-3">
               <span className="w-8 h-[2px] bg-cyan-600 rounded-full"></span>
               <span className="w-4 h-[2px] bg-purple-600 rounded-full"></span>
            </div>
          </div>

          {/* القسم الثاني: روابط سريعة */}
          <div className="space-y-6">
            <h4 className="text-lg font-black text-white tracking-widest uppercase">خريطة الموقع</h4>
            <ul className="space-y-4">
              {[
                { name: "الرئيسية", path: "/" },
                { name: "درس الوضوء", path: "/lesson" },
                { name: "اختبر نفسك", path: "/quiz" },
                { name: "عن المنصة", path: "/about" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    href={link.path} 
                    className="text-slate-400 hover:text-cyan-400 hover:translate-x-[-8px] inline-block transition-all duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* القسم الثالث: رسالة تربوية */}
          <div className="space-y-6">
            <h4 className="text-lg font-black text-white tracking-widest uppercase">بروتوكول الطهارة</h4>
            <p className="text-sm text-slate-400 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5 shadow-inner">
              الوضوء هو "مفتاح التشغيل" الأساسي لكل صلاة، فاحرص على إتمام خطواتك بدقة لتنطلق في رحلتك الروحية بأفضل حال.
            </p>
            <div className="flex justify-start gap-4 text-2xl group">
              <span className="grayscale group-hover:grayscale-0 transition-all duration-500 cursor-default">🛸</span>
              <span className="grayscale group-hover:grayscale-0 transition-all duration-500 delay-75 cursor-default">✨</span>
              <span className="grayscale group-hover:grayscale-0 transition-all duration-500 delay-150 cursor-default">🛡️</span>
            </div>
          </div>

        </div>

        {/* حقوق النشر */}
        <div className="mt-20 border-t border-white/5 pt-10 text-center">
          <p className="text-xs font-bold text-slate-600 tracking-[0.3em] uppercase">
             جميع الحقوق محفوظة {currentYear} © 
             <span className="text-slate-500 mx-2 text-sm font-black">WUDHU MISSION CONTROL</span>
          </p>
        </div>
      </div>
    </footer>
  );
}