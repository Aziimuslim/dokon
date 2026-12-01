// Ko'p tillilik (uz / ru / en) va tungi / kunduzgi rejim.
// Kalit sifatida o'zbekcha matnning o'zi ishlatiladi: t("Savat") → ru: "Корзина", en: "Cart".
// Tarjima topilmasa o'zbekcha matn qaytariladi (dastur hech qachon "buzilmaydi").
import { createContext, useContext, useEffect, useState } from 'react';
import { RU, EN } from './translations';

export const LANGS = [
  { code: 'uz', label: "O'zbekcha", short: 'UZ' },
  { code: 'ru', label: 'Русский', short: 'RU' },
  { code: 'en', label: 'English', short: 'EN' },
];
const DICT = { ru: RU, en: EN };
const LOCALE = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-GB' };

const read = (k, def) => { try { return localStorage.getItem(k) || def; } catch { return def; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* xotira yopiq */ } };

let current = read('lang', 'uz');
if (!DICT[current] && current !== 'uz') current = 'uz';

/** Tarjima: t("Salom, {name}!", { name: "Ali" }) */
export function t(text, vars) {
  let s = (current !== 'uz' && DICT[current]?.[text]) || text;
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  return s;
}
export const getLang = () => current;
export const locale = () => LOCALE[current];

const Ctx = createContext(null);

export function PrefsProvider({ children }) {
  const [lang, setLangState] = useState(current);
  const [theme, setThemeState] = useState(() => read('theme', window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = (l) => { current = l; write('lang', l); setLangState(l); };
  const setTheme = (th) => { write('theme', th); setThemeState(th); };
  return <Ctx.Provider value={{ lang, setLang, theme, setTheme }}>{children}</Ctx.Provider>;
}
export const usePrefs = () => useContext(Ctx);

/** Til o'zgarganda butun sahifani qayta chizish uchun (t() oddiy funksiya bo'lgani sababli) */
export function LangKeyed({ children }) {
  const { lang } = usePrefs();
  return <div key={lang} className="contents">{children}</div>;
}
