import { Link } from "react-router";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100vh] w-full flex flex-col items-center justify-center bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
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

        <div className="flex flex-col gap-2 mt-4 items-center justify-center">
          {/* Первая кнопка — полупрозрачная оранжевая */}
          <a
            href="#contacts"
            className="w-[300px] max-w-[80vw] h-[50px] flex items-center justify-center rounded-[10px] bg-orange-500/60 border-2 border-orange-500 text-white font-bold text-lg tracking-wide hover:bg-orange-500/85 transition text-center text-sm font-regular"
          >
            НАПИСАТЬ
          </a>

          {/* Вторая кнопка — прозрачная с оранжевым контуром */}
          <Link
            to="/portfolio"
            className="w-[300px] max-w-[80vw] h-[50px] flex items-center justify-center rounded-[10px] bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-lg tracking-wide hover:bg-orange-500/10 transition text-center text-xs font-regular"
          >
            ПЕРЕЙТИ К ПОРТФОЛИО
          </Link>
        </div>
      </div>
    </section>
  );
}