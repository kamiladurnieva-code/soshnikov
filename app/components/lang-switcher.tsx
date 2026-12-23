import { useState, useEffect } from "react";

type Lang = "ru" | "en" | "es";

export default function LangSwitcher() {
  const [lang, setLang] = useState<Lang>("ru");

  useEffect(() => {
    const saved = localStorage.getItem("site-lang") as Lang | null;
    if (saved) setLang(saved);
  }, []);

  const change = (l: Lang) => {
    setLang(l);
    localStorage.setItem("site-lang", l);
    window.dispatchEvent(new CustomEvent("lang-change", { detail: l }));
  };

  return (
    <div className="flex gap-2 text-sm">
      {(["ru", "en", "es"] as const).map((l) => (
        <button
          key={l}
          onClick={() => change(l)}
          className={
            lang === l
              ? "font-bold underline"
              : "opacity-50 hover:opacity-100 transition"
          }
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}