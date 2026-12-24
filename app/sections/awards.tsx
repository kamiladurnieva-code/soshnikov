import { useEffect, useRef, useState } from "react";

export default function Awards() {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const awards = [
    "1-е место на международном конкурсе на лучший проект комплекса зданий банка «Липецккредит»",
    "1-е место на международном конкурсе на лучший проект горнолыжного курорта «Лак-Лук» (Ливан)",
    "1-е место на конкурсе на лучший проект физкультурно-оздоровительного комплекса завода «ЛЕМАЗ»",
    "Премия «Золотая капитель» и золотой диплом за лучшее реализованное архитектурное произведение 2018–2019 гг.",
    "Золотые, серебряные и бронзовые дипломы межрегионального смотра-конкурса «Зодчество Черноземья» за жилые, общественные и ландшафтные проекты 2008–2011 гг.",
    "Диплом Союза архитекторов России «За проекты общественного центра “Ясная поляна”» (Форум «Зодчество VRN 2018»)",
    "Две бронзовые медали конкурса «Большой русский стиль»",
    "Специальная премия «Гвоздь года» 2017 (Лучшая архитектурная мастерская)",
    "Награда «РЕПУТАЦИЯ» им. Сергея Киселева в рамках Международного фестиваля «ЗОДЧЕСТВО-2015»",
  ];

  const certificates = [
    { src: "./cert-1.jpg", caption: "Банк «Липецккредит» — 1-е место" },
    { src: "./cert-2.jpg", caption: "Горнолыжный курорт «Лак-Лук» — 1-е место" },
    { src: "./cert-3.jpg", caption: "ФОК завода «ЛЕМАЗ» — 1-е место" },
    { src: "./cert-4.jpg", caption: "«Золотая капитель» — золотой диплом" },
    { src: "./cert-5.jpg", caption: "«Зодчество Черноземья» — дипломы" },
    { src: "./cert-6.jpg", caption: "«ЗОДЧЕСТВО-2015» — награда «РЕПУТАЦИЯ»" },
  ];

  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const scrollBySlide = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>("[data-slide]");
    const width = slide ? slide.offsetWidth + 24 : 300;
    track.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      const slide = track.querySelector<HTMLElement>("[data-slide]");
      const width = slide ? slide.offsetWidth + 24 : 300;
      setActive(Math.round(track.scrollLeft / width));
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="awards"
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
            Признание
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Признание и награды
          </h2>
          <p className="text-white/70 text-lg mt-6 max-w-2xl mx-auto">
            Лауреаты и победители российских и международных архитектурных
            конкурсов.
          </p>
          <div className="w-24 h-px bg-orange-500/70 mx-auto mt-8" />
        </div>

        {/* Список наград */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 mb-20">
          {awards.map((award, i) => (
            <div
              key={i}
              className={`flex gap-4 py-6 border-b border-white/10 transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span
                className="text-xl text-orange-500 leading-none pt-1 shrink-0"
                style={{ fontFamily: "Belleza, Georgia, serif" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-white/90 text-base leading-relaxed">{award}</p>
            </div>
          ))}
        </div>

        {/* === КАРУСЕЛЬ СЕРТИФИКАТОВ === */}
        <div
          className={`transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center justify-between mb-6">
            <p className="text-white/70 text-sm tracking-[0.25em] uppercase">
              Подтверждающие документы
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => scrollBySlide(-1)}
                className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white/10 transition"
                aria-label="Назад"
              >
                ←
              </button>
              <button
                onClick={() => scrollBySlide(1)}
                className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white/10 transition"
                aria-label="Вперёд"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {certificates.map((cert, i) => (
              <div
                key={i}
                data-slide
                className={`snap-start shrink-0 w-[240px] md:w-[280px] bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-3 transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                <div className="overflow-hidden rounded-xl bg-black/40">
                  <img
                    src={cert.src}
                    alt={cert.caption}
                    className="w-full h-[300px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <p className="text-white/80 text-sm mt-3 px-1 leading-snug">
                  {cert.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Точки */}
          <div className="flex justify-center gap-2 mt-4">
            {certificates.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  const track = trackRef.current;
                  const slide = track?.querySelector<HTMLElement>("[data-slide]");
                  if (!track || !slide) return;
                  const width = slide.offsetWidth + 24;
                  track.scrollTo({ left: i * width, behavior: "smooth" });
                }}
                className={`h-1.5 rounded-full transition-all ${
                  active === i ? "w-6 bg-orange-500" : "w-1.5 bg-white/30"
                }`}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Выставки */}
        <div
          className={`mt-16 bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-8 md:p-10 transition-all duration-700 delay-500 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="w-10 h-px bg-orange-500 mb-4" />
          <p className="text-white/80 text-base md:text-lg leading-relaxed">
            Работы мастерской многократно экспонировались на престижных выставках в Москве, Санкт-Петербурге, Казани, Екатеринбурге, а также за рубежом — в Париже, Лейпциге, Гонконге и Сиднее. Среди заказчиков — НЛМК, ВТБ, «Корзинка», «Ростелеком».
          </p>
        </div>

        {/* Сноска */}
        {/* <p
          className={`text-center text-white/40 text-xs mt-8 transition-all duration-700 delay-700 ${
            visible ? "opacity-100" : "opacity-0"
          }`}
        >
          *названия наград и дипломов согласовать перед публикацией
        </p> */}
      </div>
    </section>
  );
}