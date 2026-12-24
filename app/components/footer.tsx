import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Логотип и слоган */}
          <div>
            <Link
              to="/"
              className="text-3xl tracking-wide"
              style={{ fontFamily: "Georgia, serif" }}
            >
              S&amp;A
            </Link>
            <p className="text-white/50 text-sm mt-4 leading-relaxed max-w-xs">
              Архитектурное бюро «Сошников&amp;Аристовы». Премиальные частные
              дома и коммерческая недвижимость с 1997 года.
            </p>
          </div>

          {/* Навигация */}
          <div>
            <p className="text-orange-500 text-xs tracking-[0.25em] uppercase mb-4">
              Навигация
            </p>
            <nav className="flex flex-col gap-3 text-white/70 text-sm">
              <Link to="/" className="hover:text-white transition">
                Главная
              </Link>
              <Link to="/portfolio" className="hover:text-white transition">
                Портфолио
              </Link>
              <Link to="/about" className="hover:text-white transition">
                О компании
              </Link>
              <a href="./#contacts" className="hover:text-white transition">
                Контакты
              </a>
            </nav>
          </div>

          {/* Соцсети и связь */}
          <div>
            <p className="text-orange-500 text-xs tracking-[0.25em] uppercase mb-4">
              Связь
            </p>
            <div className="flex flex-col gap-3 text-white/70 text-sm">
              <a
                href="https://t.me/sa_architects"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                Telegram: @sa_architects
              </a>
              <a
                href="https://instagram.com/sa_architects"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
              >
                Instagram*: @sa_architects
              </a>
            </div>

            <p className="text-white/30 text-[11px] leading-relaxed mt-6">
              *Instagram — продукт компании Meta, признанной экстремистской
              организацией и запрещённой на территории РФ.
            </p>
          </div>
        </div>

        {/* Нижняя строка */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Сошников&amp;Аристовы</p>
          <p>sa-architects.ru</p>
        </div>
      </div>
    </footer>
  );
}