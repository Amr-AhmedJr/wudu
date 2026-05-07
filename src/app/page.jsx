import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="relative flex min-h-[85vh] flex-col items-center justify-center px-4 py-20 text-center overflow-hidden">
      
      {/* خلفية جمالية (Islamic Patterns & Glow) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* توهج مركزي ناعم */}
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-islamic-green/10 blur-[120px] dark:bg-islamic-green/5"></div>
        {/* الباترن الإسلامي */}
        <div className="islamic-pattern opacity-[0.03] dark:opacity-[0.02]"></div>
      </div>

      {/* Hero Content */}
      <section className="relative z-10 max-w-4xl space-y-12">
        <div className="space-y-6">
          {/* شعار صغير فوق العنوان */}
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-islamic-green/10 text-4xl shadow-inner dark:bg-slate-900">
            💧
          </div>
          
          <h1 className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl dark:text-white transition-colors duration-500">
            تعلم الوضوء <br />
            <span className="gold-highlight">بطريقة تفاعلية</span>
          </h1>
          
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-slate-600 sm:text-2xl dark:text-slate-400">
            رحلة إيمانية ممتعة لتعلم صفة الوضوء الصحيحة <br className="hidden sm:block" />
            خطوة بخطوة مع دعم كامل بالصور والفيديوهات.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row-reverse">
          <Link
            href="/lesson"
            className="group relative w-full overflow-hidden rounded-2xl bg-islamic-green px-12 py-5 text-xl font-bold text-white shadow-xl shadow-islamic-green/20 transition-all hover:scale-105 hover:bg-islamic-green/90 sm:w-auto"
          >
            <span className="relative z-10">ابدأ التعلم الآن</span>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
          </Link>
          
          <Link
            href="/quiz"
            className="w-full rounded-2xl border-2 border-islamic-green px-12 py-5 text-xl font-bold text-islamic-green transition-all hover:bg-islamic-green/5 dark:text-gold-soft dark:border-slate-800 dark:hover:bg-slate-900 sm:w-auto"
          >
            اختبر معلوماتك
          </Link>
        </div>

        {/* مميزات سريعة */}
        <div className="pt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 text-right">
          {[
            { icon: "✅", text: "خطوات دقيقة" },
            { icon: "🎥", text: "شرح مرئي" },
            { icon: "🏆", text: "أوسمة نجاح" }
          ].map((feature, i) => (
            <div key={i} className="flex items-center justify-center gap-3 rounded-2xl bg-white/50 p-4 border border-islamic-green/5 dark:bg-slate-900/50 dark:border-slate-800">
              <span className="text-2xl">{feature.icon}</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{feature.text}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}