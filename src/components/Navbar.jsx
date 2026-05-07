"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الدرس', href: '/lesson' },
    { name: 'الاختبار', href: '/quiz' },
    { name: 'عن المنصة', href: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-islamic-green/10 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between flex-row">
          
          {/* الشعار - Logo (جهة اليمين) */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-3xl transition-transform group-hover:scale-110">💧</span>
            <span className="text-2xl font-black text-islamic-green dark:text-gold-soft tracking-tight">
              وضوء
            </span>
          </Link>

          {/* روابط التنقل للشاشات الكبيرة (جهة اليسار) */}
          <div className="hidden md:flex items-center gap-1">
            <div className="flex items-center gap-6 ml-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative text-lg font-bold text-slate-700 hover:text-islamic-green dark:text-slate-300 dark:hover:text-gold-soft transition-colors px-2 py-1 group"
                >
                  {link.name}
                  {/* خط سفلي متحرك عند التحويم */}
                  <span className="absolute bottom-0 right-0 h-0.5 w-0 bg-islamic-green dark:bg-gold-accent transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>
            
            <div className="mr-4 border-r border-slate-200 pr-4 dark:border-slate-800">
              <ThemeToggle />
            </div>
          </div>

          {/* أزرار الجوال (تظهر في اليسار تلقائياً في الـ Flex) */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-islamic-green/5 rounded-xl transition-colors"
              aria-label="Toggle Menu"
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* قائمة الجوال المنبثقة */}
        {isOpen && (
          <div className="md:hidden overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-islamic-green/10 dark:border-slate-800 mb-4 shadow-xl animate-in slide-in-from-top duration-300">
            <div className="flex flex-col py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-6 py-4 text-right text-lg font-bold text-slate-700 hover:bg-islamic-green/5 hover:text-islamic-green dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-gold-soft transition-all"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}