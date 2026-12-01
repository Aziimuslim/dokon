import { useEffect, useState } from 'react';
import { t, t as tr } from '../lib/i18n';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { ProductGrid, ProductSkeleton } from '../components/ProductCard';

export default function Home() {
  const [promos, setPromos] = useState([]);
  const [cats, setCats] = useState([]);
  const [popular, setPopular] = useState(null);
  const [deals, setDeals] = useState(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    api('/promotions').then(setPromos).catch(() => {});
    api('/categories').then(setCats).catch(() => {});
    api('/products?sort=popular&limit=8').then((d) => setPopular(d.items)).catch(() => setPopular([]));
    api('/products?discounted=1&sort=discount&limit=4').then((d) => setDeals(d.items)).catch(() => setDeals([]));
  }, []);
  useEffect(() => {
    if (promos.length < 2) return;
    const timer = setInterval(() => setSlide((s) => (s + 1) % promos.length), 5000);
    return () => clearInterval(timer);
  }, [promos.length]);

  return (
    <div className="container-x pt-4 sm:pt-6">
      {/* Aksiyalar slayderi */}
      <section className="relative overflow-hidden rounded-3xl">
        {promos.length === 0 ? (
          <div className="h-56 animate-pulse rounded-3xl bg-brand-100 sm:h-[22rem]" />
        ) : (
          <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${slide * 100}%)` }}>
            {promos.map((p) => (
              <Link key={p.id} to={p.category_slug ? `/catalog?category=${p.category_slug}` : '/catalog'}
                className="relative flex h-56 w-full shrink-0 items-end overflow-hidden px-6 pb-10 sm:h-[22rem] sm:items-center sm:px-14 sm:pb-0"
                style={{ background: p.image ? '#111827' : `linear-gradient(120deg, ${p.color}, ${p.color}cc 55%, #111827)` }}>
                {p.image && (
                  <>
                    <img src={p.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${p.color}f2 0%, ${p.color}b3 35%, rgba(17,24,39,.15) 75%)` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent sm:hidden" />
                  </>
                )}
                <div className="relative z-10 max-w-lg text-white">
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur">{p.emoji} {t("Aksiya")}</span>
                  <h2 className="text-3xl font-extrabold leading-tight drop-shadow sm:text-5xl">{p.title}</h2>
                  <p className="mt-2 text-sm text-white/90 sm:text-lg">{p.subtitle}</p>
                  <span className="mt-5 hidden rounded-xl bg-white px-5 py-3 font-semibold text-gray-900 shadow-lg transition hover:scale-105 sm:inline-block">{t("Buyurtma berish →")}</span>
                </div>
                {!p.image && <div className="absolute -right-4 bottom-0 select-none text-[9rem] leading-none drop-shadow-2xl sm:right-10 sm:text-[14rem]">{p.emoji}</div>}
              </Link>
            ))}
          </div>
        )}
        {promos.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {promos.map((_, i) => (
              <button key={i} aria-label={`Slayd ${i + 1}`} onClick={() => setSlide(i)} className={`h-2 rounded-full transition-all ${i === slide ? 'w-6 bg-white' : 'w-2 bg-white/50'}`} />
            ))}
          </div>
        )}
      </section>

      {/* Kategoriyalar */}
      <section className="mt-8">
        <h2 className="mb-4 text-xl font-extrabold sm:text-2xl">{t("Kategoriyalar")}</h2>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          {cats.map((c) => (
            <Link key={c.id} to={`/catalog?category=${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-brand-100 shadow-card transition hover:-translate-y-0.5 hover:shadow-xl sm:aspect-[16/9]">
              {c.image
                ? <img src={c.image} alt={t(c.name)} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                : <span className="absolute inset-0 flex items-center justify-center text-6xl">{c.icon}</span>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-5">
                <div className="text-sm font-extrabold leading-tight sm:text-2xl"><span className="hidden sm:inline">{c.icon} </span>{t(c.name)}</div>
                <div className="text-[11px] text-white/80 sm:text-sm">{t("{n} ta mahsulot", { n: c.product_count })}<span className="hidden sm:inline"> →</span></div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {deals?.length > 0 && (
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-extrabold sm:text-2xl">{t("🔥 Chegirmalar")}</h2>
            <Link to="/catalog?discounted=1" className="text-sm font-semibold text-brand-600 hover:underline">{t("Barchasi →")}</Link>
          </div>
          <ProductGrid items={deals} />
        </section>
      )}

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-extrabold sm:text-2xl">{t("⭐ Mashhur mahsulotlar")}</h2>
          <Link to="/catalog" className="text-sm font-semibold text-brand-600 hover:underline">{t("Katalog →")}</Link>
        </div>
        {popular ? <ProductGrid items={popular} /> : <ProductSkeleton />}
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          ['🛵', 'Tez yetkazish', "O'rtacha 35 daqiqada eshigingizgacha"],
          ['💳', 'Qulay to\'lov', 'Payme, Click, karta yoki naqd'],
          ['🔒', 'Xavfsiz', "Ma'lumotlaringiz shifrlangan holda himoyalangan"],
        ].map(([i, tt, d]) => (
          <div key={tt} className="card flex items-center gap-4 p-5">
            <span className="text-4xl">{i}</span>
            <div><div className="font-bold">{tr(tt)}</div><div className="text-sm text-gray-500">{tr(d)}</div></div>
          </div>
        ))}
      </section>
    </div>
  );
}
