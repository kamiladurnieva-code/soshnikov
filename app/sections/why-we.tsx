import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export default function Numbers() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 px-6 bg-cover bg-center "
      style={{ backgroundImage: "url('./numbers-bg.jpg')" }}
    // bg-[#313236]
    >
      {/* Затемнение */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Заголовок */}
        <div
          className={`text-center mb-20 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">
            О бюро
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            почему именно мы?
          </h2>
          <div className="w-24 h-px bg-orange-500/70 mx-auto mt-6" />
        </div>

        {/* Цифры */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 mb-20">
          {[
            { num: "30+", label: "лет на рынке" },
            { num: "60+", label: "частных домов" },
            { num: "100+", label: "интерьеров" },
            { num: "100 000", label: "м² торговых комплексов" },
          ].map((item, i) => (
            <div
              key={i}
              className={`text-center md:text-left transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div
                className="text-4xl md:text-6xl text-white leading-none"
                style={{ fontFamily: "Belleza, Georgia, serif" }}
              >
                {item.num}
              </div>
              <div className="text-white/70 text-sm md:text-base mt-3 tracking-wide">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Две стеклянные панели */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className={`relative bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-10 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span
              className="absolute top-6 right-8 text-5xl text-white/10"
              style={{ fontFamily: "Belleza, Georgia, serif" }}
            >
              01
            </span>
            <div className="w-10 h-px bg-orange-500 mb-6" />
            <p className="text-white text-lg leading-relaxed">
              Проектируем премиальные частные дома и коммерческую недвижимость
              более 30 лет. Сочетаем столичный уровень архитектуры и внимание к
              каждому клиенту.
            </p>
          </div>

          <div
            className={`relative bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-10 transition-all duration-700 delay-150 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span
              className="absolute top-6 right-8 text-5xl text-white/10"
              style={{ fontFamily: "Belleza, Georgia, serif" }}
            >
              02
            </span>
            <div className="w-10 h-px bg-orange-500 mb-6" />
            <p className="text-white text-lg leading-relaxed">
              Одинаково внимательны и к частной вилле, и к торговому центру:
              более 60 частных домов и более 100 интерьеров, торговые комплексы
              до 100+ тыс. м².
            </p>
          </div>
        </div>

        {/* Нижняя полоса с кнопкой */}
        <div
          className={`flex flex-col md:flex-row items-center justify-between gap-6 mt-16 pt-10 border-t border-white/15 transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-white/70 text-base">
            Более 160 реализованных объектов по всей России
          </p>
          <Link
            to="/portfolio"
            className="w-[340px] max-w-[80vw] h-[64px] flex items-center justify-center rounded-[20px] bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-base tracking-wide hover:bg-orange-500/15 transition text-center"
          >
            ЧИТАТЬ БОЛЬШЕ
          </Link>
        </div>
      </div>
    </section>
  );
}