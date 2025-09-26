const stats = [
  { title: "معدل الرضا", value: "%99" },
  { title: "منتج فاخر", value: "+500" },
  { title: "عميل سعيد", value: "+10K" },
];

function Hero() {
  return (
    <div className="min-h-screen max-w-2xl mx-auto flex flex-col items-center justify-center gap-7 w-full">
      <span className="text-sm font-bold text-right px-4 py-2 rounded-full border border-stone-200 bg-white text-stone-600">
        <svg
          className="h-3 w-3 inline-block"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 17L7 7"></path>
          <path d="M17 7H7v10"></path>
        </svg>{" "}
        مجموعة فاخرة✨
      </span>
      <h1 className="text-4xl font-bold leading-tight tracking-wide md:text-6xl lg:text-7xl text-black">
        ⚡ ارتقِ بتجربتك التقنية
      </h1>
      <p className="text-xl font-[500] text-stone-500 text-center" dir="rtl">
        اكتشف مجموعتنا من الأجهزة والإكسسوارات الإلكترونية الحديثة المصممة
        لتبسيط حياتك اليومية وجعلها أكثر ذكاءً. الجودة، الأداء، والأناقة في منتج
        واحد.
      </p>
      <div className="flex gap-3 justify-center items-center">
        <button className="bg-white border border-stone-200 text-black px-6 py-3 rounded-lg hover:bg-stone-100 transition-colors">
          اعرف المزيد
        </button>
        <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-stone-800 transition-colors">
          <svg
            className="h-4 w-4 inline-block"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
          </svg>{" "}
          تسوق المجموعة
        </button>
      </div>

      <div className="w-[70%] h-[1px] bg-stone-200" />

      <div className="flex gap-3 justify-between items-center w-[60%]">
        {stats.map((item) => (
          <Stats key={item.title} title={item.title} value={item.value} />
        ))}
      </div>
    </div>
  );
}

const Stats = ({ title, value }) => {
  return (
    <div className="flex flex-col gap-3 justify-center items-center">
      <div className="text-2xl font-bold text-black">{value}</div>
      <div className="text-xs text-stone-500">{title}</div>
    </div>
  );
};

export default Hero;
