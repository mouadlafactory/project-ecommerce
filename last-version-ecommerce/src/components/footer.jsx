import React from 'react';

const Footer = () => {
  return (
    <div className="bg-black text-stone-300 w-full" dir="rtl">
      <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ fontFamily: "'Cairo', 'Amiri', 'Noto Sans Arabic', sans-serif" }}>
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-reverse space-x-2">
                <div className="h-8 w-8 bg-stone-100 rounded-sm flex items-center justify-center">
                  <span className="text-black font-bold text-sm">⚡</span>
                </div>
                <span className="font-bold text-xl text-white">تيك ستور</span>
              </div>
              <p className="text-stone-400 max-w-md leading-relaxed">
                نرتقي بتجربتك التقنية من خلال منتجات فاخرة تجمع بين الجودة الاستثنائية 
                والتصميم المبتكر والممارسات المستدامة في عالم التكنولوجيا.
              </p>
              <div className="flex space-x-reverse space-x-4">
                <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.2.3c-6.6 0-11.9 5.3-11.9 11.9 0 5.3 3.4 9.8 8.2 11.4.6-.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2 1-.3 2-.4 3-.4s2 .1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.8-1.6 8.2-6.1 8.2-11.4C24.1 5.6 18.8.3 12.2.3z"/>
                  </svg>
                </a>
                <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors">
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">🔗 روابط سريعة</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    من نحن
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    المنتجات
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    اتصل بنا
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    الأسئلة الشائعة
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    المدونة التقنية
                  </a>
                </li>
              </ul>
            </div>

            {/* Customer Service */}
            <div className="space-y-4">
              <h3 className="font-semibold text-white">🛠️ الدعم التقني</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    معلومات الشحن
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    الإرجاع والاستبدال
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    دليل المواصفات
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    سياسة الخصوصية
                  </a>
                </li>
                <li>
                  <a href="#" className="text-stone-400 hover:text-stone-100 transition-colors text-sm">
                    الضمان والصيانة
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-stone-800 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="space-y-2">
              <h3 className="font-semibold text-white">📧 ابق على اطلاع</h3>
              <p className="text-stone-400 text-sm">
                اشترك للحصول على العروض الخاصة وآخر التحديثات التقنية
              </p>
            </div>
            <div className="flex space-x-reverse space-x-3">
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-50 bg-stone-100 text-black hover:bg-stone-200 h-10 px-4 py-2">
                اشتراك
              </button>
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex h-10 w-full rounded-md border border-stone-700 bg-stone-900 px-3 py-2 text-sm text-stone-100 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent max-w-xs text-right"
                dir="ltr"
              />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-800 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <p className="text-stone-500 text-sm">
              © 2024 تيك ستور. جميع الحقوق محفوظة.
            </p>
            <div className="flex space-x-reverse space-x-6">
              <a href="#" className="text-stone-500 hover:text-stone-300 transition-colors text-sm">
                شروط الخدمة
              </a>
              <a href="#" className="text-stone-500 hover:text-stone-300 transition-colors text-sm">
                سياسة الخصوصية
              </a>
              <a href="#" className="text-stone-500 hover:text-stone-300 transition-colors text-sm">
                اتفاقية المستخدم
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
