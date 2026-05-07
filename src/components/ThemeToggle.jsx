"use client";

import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  // عند التحميل: التحقق من التفضيلات السابقة أو تفضيلات النظام
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // تبديل الوضع وحفظه في localStorage
  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 transition-all hover:bg-emerald-100 dark:bg-gray-800 dark:hover:bg-gray-700"
      aria-label="Toggle Dark Mode"
    >
      {/* أيقونة الشمس للوضع الفاتح */}
      <svg
        className={`h-6 w-6 text-orange-500 transition-all ${darkMode ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth="2"
      >
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>

      {/* أيقونة القمر للوضع المظلم */}
      <svg
        className={`absolute h-6 w-6 text-blue-400 transition-all ${darkMode ? 'rotate-0 scale-100' : '-rotate-90 scale-0'}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth="2"
      >
        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
      </svg>
    </button>
  );
}