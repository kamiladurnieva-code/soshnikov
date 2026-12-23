import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

export default function PortfolioEntry() {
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

  const items = [
    {
      id: "private",
      title: "ЧАСТНАЯ АРХИТЕКТУРА",
      image: "./portfolio-private.PNG",
      alt: "Частный дом",
      to: "./portfolio/private",
    },
    {
      id: "business",
      title: "АРХИТЕКТУРА ДЛЯ БИЗНЕСА",
      image: "./portfolio-business.PNG",
      alt: "Коммерческий объект",
      to: "./portfolio/business",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative py-28 px-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./numbers-bg.jpg')" }}
    >
      {/* Затемнение */}
      <div className="absolute inset-0 bg-black/60" /> 

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Заголовок */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">
            Портфолио
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Выберите направление
          </h2>
          <div className="w-24 h-px bg-orange-500/60 mx-auto mt-6" />
        </div>

        {/* Две карточки */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <div
              key={item.id}
              className={`bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-6 transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Фото */}
              <div className="overflow-hidden rounded-xl mb-6">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-64 md:h-72 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Кнопка */}
              <Link
                to={item.to}
                className="w-full h-[64px] flex items-center justify-center rounded-[20px] bg-orange-500/60 border-2 border-orange-500 text-white font-bold text-base tracking-wide hover:bg-orange-500/90 transition text-center"
              >
                {item.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}