const aboutCards = [
  {
    id: 1,
    emoji: "🚀",
    title: "الابتكار التقني",
    description:
      "نحن في طليعة التكنولوجيا، نقدم أحدث الأجهزة الذكية والحلول التقنية المبتكرة التي تواكب العصر الرقمي وتلبي احتياجات المستقبل.",
    icon: "M9 12l2 2 4-4M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z",
  },
  {
    id: 2,
    emoji: "⚡",
    title: "الأداء العالي",
    description:
      "منتجاتنا مصممة لتحقيق أقصى أداء ممكن، مع معالجات متطورة وتقنيات حديثة تضمن سرعة فائقة وكفاءة عالية في جميع المهام.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: 3,
    emoji: "🛡️",
    title: "الأمان والجودة",
    description:
      "نولي أهمية قصوى لأمان البيانات وجودة التصنيع، مع شهادات أمان عالمية وضمانات شاملة تحمي استثمارك التقني.",
    icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  },
  {
    id: 4,
    emoji: "🌐",
    title: "الاتصال الذكي",
    description:
      "حلول متصلة ذكياً تدعم أحدث معايير الاتصال والشبكات، مما يضمن تجربة سلسة ومتواصلة في عالم رقمي متزايد الترابط.",
    icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0",
  },
  {
    id: 5,
    emoji: "🎯",
    title: "التخصيص والدقة",
    description:
      "نقدم حلول مخصصة تناسب احتياجاتك الفردية، مع إعدادات دقيقة وخيارات متنوعة تلبي متطلباتك الشخصية والمهنية.",
    icon: "M5 13l4 4L19 7",
  },
  {
    id: 6,
    emoji: "💎",
    title: "التصميم الفاخر",
    description:
      "تصاميم أنيقة وفاخرة تجمع بين الجمال والوظائف، مصنوعة من مواد عالية الجودة تدوم طويلاً وتحافظ على رونقها.",
    icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  },
];

function About() {
  return (
    <div className="max-w-7xl flex flex-col items-center justify-center gap-5 mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="font-bold text-xl leading-[1.1] md:text-4xl text-center">
        مُصمم بدقة وهدف ⚙️
      </h2>
      <p className="max-w-[85%] text-center leading-normal text-stone-600 sm:text-lg sm:leading-7">
        كل منتج يحكي قصة من الحرفية الاستثنائية والتصميم العصري المبتكر
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {aboutCards.map((card) => (
          <AboutCard key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}

const AboutCard = ({ card }) => {
  return (
    <div
      className="flex flex-col bg-white items-center justify-center gap-3 border border-stone-200 rounded-xl p-4"
      dir="rtl"
      key={card.id}
    >
        <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={card.icon}></path>
            </svg>
        </div>
      <div className="flex items-center justify-center gap-3 text-xl font-[400]">
        <span>{card.emoji}</span>
        <span>{card.title}</span>
      </div>
      <span className="text-stone-600 text-sm leading-relaxed text-center">
        {card.description}
      </span>
    </div>
  );
};

export default About;
