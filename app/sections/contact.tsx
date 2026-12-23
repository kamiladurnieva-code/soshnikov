import { useEffect, useRef, useState } from "react";

export default function Contact() {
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

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // здесь позже можно добавить отправку на бэкенд / Telegram / email
    setSent(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contacts"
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
            Связаться с нами
          </p>
          <h2
            className="text-4xl md:text-6xl text-white leading-tight"
            style={{ fontFamily: "Belleza, Georgia, serif" }}
          >
            Контакты
          </h2>
          <div className="w-24 h-px bg-orange-500/70 mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* === ФОРМА === */}
          <div
            className={`lg:col-span-7 transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-8 md:p-10 space-y-6"
            >
              {/* Имя */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  required
                  placeholder="Как к вам обращаться"
                  className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500 transition"
                />
              </div>

              {/* Контакт для связи */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  Контакт для связи
                </label>
                <input
                  type="text"
                  required
                  placeholder="Телефон, email или Telegram"
                  className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500 transition"
                />
              </div>

              {/* Тип проекта */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  Тип проекта
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="radio"
                      name="projectType"
                      value="private"
                      defaultChecked
                      className="accent-orange-500"
                    />
                    Частный
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="radio"
                      name="projectType"
                      value="commercial"
                      className="accent-orange-500"
                    />
                    Коммерческий
                  </label>
                </div>
              </div>

              {/* Доп. информация */}
              <div>
                <label className="block text-white/70 text-sm mb-2">
                  Дополнительная информация
                </label>
                <textarea
                  rows={4}
                  placeholder="Расскажите о задаче, участке, сроках"
                  className="w-full bg-black/30 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-orange-500 transition resize-none"
                />
              </div>

              {/* Согласие */}
              <label className="flex items-start gap-3 text-white/60 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 accent-orange-500"
                />
                <span>
                  Согласен(на) на обработку персональных данных
                </span>
              </label>

              {/* Кнопка */}
              <button
                type="submit"
                className="w-full h-[64px] rounded-[20px] bg-orange-500/70 border-2 border-orange-500 text-white font-bold text-base tracking-wide hover:bg-orange-500/90 transition"
              >
                {sent ? "ЗАЯВКА ОТПРАВЛЕНА" : "ОТПРАВИТЬ ЗАЯВКУ"}
              </button>

              {sent && (
                <p className="text-orange-500 text-sm text-center">
                  Спасибо! Мы свяжемся с вами в ближайшее время.
                </p>
              )}
            </form>
          </div>

          {/* === КОНТАКТЫ === */}
          <div
            className={`lg:col-span-5 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-8 md:p-10 space-y-7">
              <div>
                <p className="text-orange-500 text-sm tracking-[0.25em] uppercase mb-3">
                  Связь
                </p>
                <div className="space-y-4 text-white/80">
                  <p>
                    <span className="text-white/50 text-sm block">Email</span>
                    [уточнить]
                  </p>
                  <p>
                    <span className="text-white/50 text-sm block">Telegram</span>
                    @sa_architects
                  </p>
                  <p>
                    <span className="text-white/50 text-sm block">
                      Instagram*
                    </span>
                    @sa_architects
                  </p>
                  <p>
                    <span className="text-white/50 text-sm block">VK</span>
                    [уточнить]
                  </p>
                </div>
              </div>

              <div className="w-10 h-px bg-orange-500" />

              <div className="space-y-4 text-white/80">
                <p>
                  <span className="text-white/50 text-sm block">Офис</span>
                  [адрес уточнить]
                </p>
                <p>
                  <span className="text-white/50 text-sm block">
                    Представитель в Москве
                  </span>
                  [уточнить]
                </p>
              </div>
            </div>

            {/* Сноска про Instagram */}
            <p className="text-white/40 text-xs mt-6 leading-relaxed">
              *Instagram — продукт компании Meta, признанной экстремистской
              организацией и запрещённой на территории РФ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}