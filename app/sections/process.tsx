import { useEffect, useRef, useState } from "react";

export default function Process() {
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

  const steps = [
    {
      num: "01",
      title: "Знакомство",
      text: "Обсуждаем задачу, участок, бюджет и ожидания. Встречи онлайн или в офисе в Липецке.",
    },
    {
      num: "02",
      title: "Предпроектный анализ",
      text: "Изучаем участок, ограничения и окружающую застройку.",
    },
    {
      num: "03",
      title: "Концепция и эскизный проект",
      text: "Разрабатываем первые варианты планировок, объёмов и фасадов.",
    },
    {
      num: "04",
      title: "Рабочая документация",
      text: "Готовим полный комплект чертежей для стройки, включая 16 разделов проекта. Разделы выполняют смежники под нашим контролем.",
    },
    {
      num: "05",
      title: "Сопровождение и авторский надзор",
      text: "Контролируем процесс строительства до ввода в эксплуатацию.",
    },
  ];

  const moscow = [
    {
      title: "Постоянный представитель",
      text: "Наш сотрудник всегда на связи и готов решить вопросы на месте.",
    },
    {
      title: "Личные встречи на ключевых этапах",
      text: "Приезжаем в ваш город для сдачи этапов проекта и проведения авторского надзора.",
    },
    {
      title: "Столичный уровень проектирования",
      text: "Честный бюджет без наценки за бренд.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-28 px-6 bg-cover bg-center"
      style={{ backgroundImage: "url('./numbers-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Заголовок */}
        <div
          className={`mb-20 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-orange-500 text-sm tracking-[0.3em] uppercase mb-4">
            Как мы работаем
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight max-w-4xl"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Прозрачный процесс — от идеи до точности воплощения
          </h2>
          <p className="text-white/70 text-lg mt-6 max-w-2xl">
            Работаем с московскими и региональными заказчиками
          </p>
          <div className="w-24 h-px bg-orange-500/70 mt-8" />
        </div>

        {/* Основная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Левая колонка — шаги */}
          <div className="lg:col-span-7 space-y-4">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`relative bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-7 md:p-8 transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-6 items-start">
                  <span
                    className="text-4xl md:text-5xl text-orange-500/80 leading-none shrink-0"
                    style={{ fontFamily: "Belleza, Georgia, serif" }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-white text-xl md:text-2xl font-bold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-white/70 text-base leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Правая колонка — Москва */}
          <div
            className={`lg:col-span-5 transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-8 md:p-10 lg:sticky lg:top-28">
              <p className="text-orange-500 text-sm tracking-[0.25em] uppercase mb-4">
                Что важно знать о работе с нами
              </p>

              <div className="space-y-8">
                {moscow.map((m) => (
                  <div key={m.title}>
                    <div className="w-10 h-px bg-orange-500 mb-3" />
                    <h3 className="text-white text-lg font-bold mb-2">
                      {m.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {m.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}