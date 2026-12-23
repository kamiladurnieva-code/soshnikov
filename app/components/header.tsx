import { useEffect, useState } from "react";
import { Link } from "react-router";
import LangSwitcher from "~/components/lang-switcher";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 transition-colors duration-300 ${
        scrolled
          ? "bg-black/70 backdrop-blur-md border-b border-white/20"
          : "bg-transparent border-b border-white/25"
      }`}
    >
      {/* Логотип */}
      <Link
        to="/"
        className="text-2xl text-white tracking-wide"
        style={{ fontFamily: "Georgia, serif" }}
      >
        S&amp;A
      </Link>

      {/* Меню по центру */}
      <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-9 text-base text-white">
        <a href="#top" className="hover:underline">главная</a>
        <a href="#portfolio" className="hover:underline">портфолио</a>
        <a href="#about" className="hover:underline">о компании</a>
        <a href="#contacts" className="hover:underline">контакты</a>
      </nav>

      {/* Языки */}
      <div className="text-white">
        <LangSwitcher />
      </div>
    </header>
  );
}