import { Link } from "react-router";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100vh] w-full flex flex-col items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('./hero-bg.jpg')" }}
    >
      {/* Затемнение */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Контент ниже шапки */}
      <div className="relative z-10 flex flex-col items-center text-center gap-3 px-4 pt-80 pb-16">
        <h1
          className="text-2xl md:text-4xl text-white leading-tight tracking-wide"
          style={{ fontFamily: "Belleza, Georgia, serif" }}
        >
          СОШНИКОВ &amp; АРИСТОВЫ
        </h1>

        <p className="text-base md:text-xl text-white">
          архитектурное бюро
        </p>

        {/* <p className="text-sm md:text-base text-white/80 tracking-wide mt-1 text-center">
          Точность воплощения — премиальные частные дома
          <br />
          и коммерческая недвижимость более 30 лет
        </p> */}

        <div className="flex flex-col gap-2 mt-4 items-center justify-center">
          {/* Первая кнопка — полупрозрачная оранжевая */}
          <a
            href="#contacts"
            className="w-[300px] max-w-[80vw] h-[50px] flex items-center justify-center rounded-[10px] bg-orange-500/60 border-2 border-orange-500 text-white font-bold text-lg tracking-wide hover:bg-orange-500/85 transition text-center text-sm font-regular"
          >
            СМОТРЕТЬ ПОРТФОЛИО
          </a>

          {/* Вторая кнопка — прозрачная с оранжевым контуром */}
          <Link
            to="/portfolio"
            className="w-[300px] max-w-[80vw] h-[50px] flex items-center justify-center rounded-[10px] bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-lg tracking-wide hover:bg-orange-500/10 transition text-center text-xs font-regular"
          >
            ОБСУДИТЬ ПРОЕКТ
          </Link>
          {/* после кнопок */}
          {/* <p className="mt-10 px-6 py-3 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-xs md:text-sm text-white/70 tracking-wide text-center max-w-xl mx-auto">
            Точность воплощения — премиальные частные дома и коммерческая недвижимость более 30 лет
          </p> */}
        </div>
      </div>
    </section>
  );
}