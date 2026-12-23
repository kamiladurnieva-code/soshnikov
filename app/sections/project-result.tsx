import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export default function ProjectResult() {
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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const chain = [
    "Предпроектный анализ",
    "Проект",
    "Чертежи",
    "Авторский надзор",
    "Реализация",
  ];

  return (
    <section
      ref={sectionRef}
      id="project-result"
      className="relative py-28 px-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./numbers-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Заголовок */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">
            Точность воплощения
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Все согласно проекту. Один в один
          </h2>
          <p className="text-white/70 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
            Даже люди не отличают, где визуализация, а где фото. Мы показываем
            не только красивую картинку, но и как она построена: материалы,
            свет, пропорции и детали.
          </p>
          <div className="w-24 h-px bg-orange-500/70 mx-auto mt-8" />
        </div>

        {/* Сравнение визуализация / реализация */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 transition-all duration-700 delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-4">
            <div className="overflow-hidden rounded-xl">
              <img
                src="/project-render.PNG"
                alt="Визуализация проекта"
                className="w-full h-80 md:h-[420px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-white/60 text-xs tracking-[0.25em] uppercase mt-4 px-2">
              Визуализация
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-4">
            <div className="overflow-hidden rounded-xl">
              <img
                src="/project-photo.PNG"
                alt="Реализация проекта"
                className="w-full h-80 md:h-[420px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <p className="text-white/60 text-xs tracking-[0.25em] uppercase mt-4 px-2">
              Реализация
            </p>
          </div>
        </div>

        {/* Цепочка этапов */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 mb-16 transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {chain.map((item, i) => (
            <div key={item} className="flex items-center gap-3">
              <span className="px-4 py-2 rounded-full bg-white/5 border border-white/15 text-white/80 text-sm tracking-wide">
                {item}
              </span>
              {i < chain.length - 1 && (
                <span className="text-orange-500 text-lg">→</span>
              )}
            </div>
          ))}
        </div>

        {/* Кнопка */}
        <div
          className={`flex justify-center transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Link
            to="/portfolio"
            className="w-[420px] max-w-[80vw] h-[68px] flex items-center justify-center rounded-[20px] bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-base tracking-wide hover:bg-orange-500/15 transition text-center"
          >
            СМОТРЕТЬ ПОРТФОЛИО
          </Link>
        </div>
      </div>
    </section>
  );
}