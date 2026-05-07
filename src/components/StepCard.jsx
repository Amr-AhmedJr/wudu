import React from 'react';

export default function StepCard({ stepNumber, title, description, image, video }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-xl transition-all hover:shadow-2xl dark:bg-gray-900 dark:shadow-none border border-gray-100 dark:border-gray-800">
      <div className="flex flex-col gap-8 md:flex-row-reverse">
        
        {/* قسم الوسائط: صورة أو فيديو */}
        <div className="w-full shrink-0 overflow-hidden rounded-2xl md:w-1/2">
          {video ? (
            <div className="relative aspect-video w-full bg-black">
              <video 
                src={video} 
                controls 
                className="h-full w-full object-cover"
                poster={image} // استخدام الصورة كغلاف للفيديو إذا وجدت
              >
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>
          ) : image ? (
            <div className="relative aspect-video w-full">
              <img 
                src={image} 
                alt={title} 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ) : (
            <div className="flex aspect-video w-full items-center justify-center bg-emerald-50 dark:bg-emerald-900/20">
              <span className="text-4xl text-emerald-200">💧</span>
            </div>
          )}
        </div>

        {/* قسم النصوص والمعلومات */}
        <div className="flex flex-1 flex-col justify-center text-right">
          <div className="mb-4 flex items-center justify-end gap-3">
            <h2 className="text-2xl font-black text-gray-900 dark:text-white sm:text-3xl">
              {title}
            </h2>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 font-bold text-white shadow-lg">
              {stepNumber}
            </span>
          </div>
          
          <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400 sm:text-xl">
            {description}
          </p>
          
          {/* لمسة جمالية: أيقونة صغيرة أسفل النص */}
          <div className="mt-6 flex justify-end opacity-20">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-600">
              <path d="M12 22C12 22 20 13 20 8C20 3.58172 16.4183 0 12 0C7.58172 0 4 3.58172 4 8C4 13 12 22 12 22Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}