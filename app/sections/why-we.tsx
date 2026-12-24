import { useEffect, useRef, useState } from "react";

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

  const reasons = [
    {
      num: "01",
      title: "Реализация один в один с утверждённым проектом",
      text: "Наши объекты настолько совпадают с утверждённым проектом, что даже люди не отличают, где рендер, а где фотография.",
    },
    {
      num: "02",
      title: "Любой масштаб: от виллы до ТЦ",
      text: "60+ частных домов, 100+ интерьеров; ТРЦ «Корстон» 147 000 м², «Ривьера» 110 000 м², «Европа» 60 000 м², ЖК «Бастион» 22 этажа.",
    },
    {
      num: "03",
      title: "Ведём проект до ввода в эксплуатацию",
      text: "Статус «реализовано», фото со стройплощадок, авторский надзор; награды «Золотая капитель», «Большой русский стиль», «Зодчество ВРН».",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 px-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./numbers-bg.jpg')" }}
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
            Почему именно мы
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Точность воплощения
          </h2>
          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Премиальные частные дома и коммерческая недвижимость более 30 лет
          </p>
          <div className="w-24 h-px bg-orange-500/70 mx-auto mt-6" />
        </div>

        {/* Три причины */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
  {reasons.map((item, i) => (
    <div
      key={item.num}
      className={`relative bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-8 md:p-10 pt-14 md:pt-16 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${i * 150}ms` }}
    >
      {/* Номер — в правом верхнем углу, не наезжает на текст */}
      <span
        className="absolute top-5 right-6 text-4xl md:text-5xl text-white/10 leading-none"
        style={{ fontFamily: "Belleza, Georgia, serif" }}
      >
        {item.num}
      </span>

      <div className="w-10 h-px bg-orange-500 mb-6" />

      <h3 className="text-white text-xl font-bold mb-4 leading-snug pr-10">
        {item.title}
      </h3>

      <p className="text-white/70 text-base leading-relaxed">
        {item.text}
      </p>
    </div>
  ))}
</div>

        {/* Кнопка */}
        <div
          className={`flex justify-center mt-16 transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="#"
            className="w-[340px] max-w-[80vw] h-[64px] flex items-center justify-center rounded-[20px] bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-base tracking-wide hover:bg-orange-500/15 transition text-center"
          >
            ЧИТАТЬ ВСЁ
          </a>
        </div>
      </div>
    </section>
  );
}