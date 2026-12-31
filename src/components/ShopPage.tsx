import { useMemo, useRef, useState } from 'react';
import type { Shop, Product } from '@/data/shops';
import { waLink, PHONE } from '@/data/shops';
import { DEMO_DICTS } from '@/data/pdict';
import { useSpeaker, useVoiceSearch } from '@/hooks/useSpeech';
import {
  ArrowLeft, Phone, MessageCircle, Upload, BadgeCheck, Store, Volume2, Mic, MicOff, Search,
} from 'lucide-react';

type Props = { shop: Shop; onBack: () => void; onOrder: (demoLabel: string) => void; lang: string; setLang: (k: string) => void };

type PriceBand = '' | 'low' | 'mid' | 'high';
type VegFilter = '' | 'veg' | 'nonveg';

const bandOf = (p: Product): 'low' | 'mid' | 'high' =>
  p.price <= 200 ? 'low' : p.price <= 2000 ? 'mid' : 'high';

export default function ShopPage({ shop, onBack, onOrder, lang, setLang }: Props) {
  const t = DEMO_DICTS[lang] ?? DEMO_DICTS.en;
  const locale = ({ en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ur: 'ur-PK' } as Record<string, string>)[lang] ?? 'en-IN';
  const { speak, stop, speaking, supported: speakOk } = useSpeaker(locale);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [color, setColor] = useState('');
  const [size, setSize] = useState('');
  const [occasion, setOccasion] = useState('');
  const [band, setBand] = useState<PriceBand>('');
  const [veg, setVeg] = useState<VegFilter>('');
  const [booking, setBooking] = useState('');
  const [spokenAll, setSpokenAll] = useState(false);
  const [rxName, setRxName] = useState('');
  const resultsRef = useRef<HTMLDivElement>(null);

  const voice = useVoiceSearch(locale, (text) => {
    setSearch(text);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
  });

  const filtered = useMemo(() => {
    return shop.products.filter((p) => {
      if (search && !`${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())) return false;
      if (category && p.category !== category) return false;
      if (color && p.color !== color) return false;
      if (size && String(p.size) !== size) return false;
      if (occasion && p.occasion !== occasion) return false;
      if (band && bandOf(p) !== band) return false;
      if (veg === 'veg' && p.veg !== true) return false;
      if (veg === 'nonveg' && p.veg !== false) return false;
      return true;
    });
  }, [shop, search, category, color, size, occasion, band, veg]);

  const speakAll = () => {
    if (speaking) {
      stop();
      setSpokenAll(false);
      return;
    }
    const parts: string[] = [shop.name];
    filtered.slice(0, 20).forEach((p) => {
      parts.push(`${p.name}, ${p.price} rupees`);
    });
    speak(parts.join('. '));
    setSpokenAll(true);
  };

  const productText = (p: Product) =>
    `${p.name}, ${p.price} ${p.unit ? p.unit.replace('/', ' per ') : 'rupees'}`;

  const showFilters = !!(shop.hasVeg || shop.colors || shop.sizes || shop.occasions);

  const selectCls =
    'w-full rounded-xl border-2 border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:border-blue-500';

  return (
    <div className={`min-h-screen ${shop.soft} pb-28`}>
      {/* MULTI-LANGUAGE TOP BAR */}
      <div className="sticky top-0 z-40 bg-white/95 shadow backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold text-gray-600 hover:bg-gray-200"
          >
            <ArrowLeft className="h-4 w-4" /> {t.backToShops}
          </button>
          <div className="flex gap-1">
            {(['en', 'hi', 'te', 'ur'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setLang(k)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                  lang === k ? 'bg-blue-600 text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {k === 'en' ? 'English' : k === 'hi' ? 'हिंदी' : k === 'te' ? 'తెలుగు' : 'اردو'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-6">
        {/* SHOP HEADER */}
        <header className={`rounded-3xl bg-gradient-to-r ${shop.gradient} p-6 text-white shadow-xl sm:p-8`}>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{shop.emoji}</span>
            <div>
              <h1 className="text-2xl font-black sm:text-4xl">{shop.name}</h1>
              <p className="mt-1 text-sm font-semibold text-white/90 sm:text-base">{shop.tagline}</p>
            </div>
          </div>
          <div
            className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-extrabold shadow ${
              shop.bannerType === 'offer' ? 'animate-pulse bg-yellow-300 text-red-700' : 'bg-white/20 text-white ring-1 ring-white/40'
            }`}
          >
            <BadgeCheck className="h-4 w-4" /> {shop.banner}
          </div>
        </header>

        {/* TOP SPEAK BUTTON */}
        <button
          onClick={speakAll}
          className={`mt-5 flex w-full items-center justify-center gap-3 rounded-2xl py-4 text-base font-black shadow-lg transition sm:text-xl ${
            speaking ? 'bg-red-500 text-white' : 'bg-blue-600 text-white hover:scale-[1.01]'
          }`}
        >
          <Volume2 className="h-6 w-6" />
          {speaking ? '⏹ Stop' : `🔊 ${t.puriJankari}`}
        </button>

        {/* SEARCH + VOICE */}
        <div className="mt-4 flex gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow ring-2 ring-gray-100 focus-within:ring-blue-400">
            <Search className="h-5 w-5 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent text-sm font-semibold outline-none placeholder:font-normal placeholder:text-gray-400"
            />
          </div>
          {voice.supported && (
            <button
              onClick={voice.listening ? voice.stop : voice.start}
              className={`flex items-center justify-center rounded-2xl px-4 shadow transition ${
                voice.listening ? 'animate-pulse bg-red-500 text-white' : 'bg-green-600 text-white hover:scale-105'
              }`}
              title={t.voiceSearch}
            >
              {voice.listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          )}
        </div>
        {voice.listening && <p className="mt-2 text-center text-sm font-bold text-green-700">🎤 {t.listening}</p>}
        {!voice.supported && <p className="mt-2 text-center text-xs text-gray-400">{t.micNotSupported}</p>}
        {!speakOk && <p className="mt-1 text-center text-xs text-gray-400">{t.speakNotSupported}</p>}

        {/* FILTERS */}
        {showFilters && (
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">{t.categoryFilter}</label>
              <select className={selectCls} value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">{t.allCategories}</option>
                {shop.categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">{t.priceFilter}</label>
              <select className={selectCls} value={band} onChange={(e) => setBand(e.target.value as PriceBand)}>
                <option value="">{t.allPrices}</option>
                <option value="low">{t.priceLow}</option>
                <option value="mid">{t.priceMid}</option>
                <option value="high">{t.priceHigh}</option>
              </select>
            </div>
            {shop.hasVeg && (
              <div>
                <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">Veg / Non-Veg</label>
                <select className={selectCls} value={veg} onChange={(e) => setVeg(e.target.value as VegFilter)}>
                  <option value="">{t.allPrices === 'Sab Prices' ? 'All' : 'All'}</option>
                  <option value="veg">🟢 {t.vegOnly}</option>
                  <option value="nonveg">🔴 {t.nonVegOnly}</option>
                </select>
              </div>
            )}
            {shop.colors && (
              <div>
                <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">{t.colourFilter}</label>
                <select className={selectCls} value={color} onChange={(e) => setColor(e.target.value)}>
                  <option value="">{t.allColors}</option>
                  {shop.colors.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            )}
            {shop.sizes && (
              <div>
                <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">{t.sizeFilter}</label>
                <select className={selectCls} value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="">{t.allSizes}</option>
                  {shop.sizes.map((s) => (
                    <option key={s} value={String(s)}>{s}</option>
                  ))}
                </select>
              </div>
            )}
            {shop.occasions && (
              <div>
                <label className="mb-1 block text-[11px] font-black uppercase text-gray-400">{t.occasionFilter}</label>
                <select className={selectCls} value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  <option value="">{t.allOccasions}</option>
                  {shop.occasions.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {/* SHOP-SPECIFIC EXTRA BLOCKS */}
        {shop.id === 'pharmacy' && (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white py-4 text-sm font-black text-blue-700 shadow ring-2 ring-blue-100 hover:ring-blue-400">
              <Upload className="h-5 w-5" /> 📷 {t.uploadRx}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => setRxName(e.target.files?.[0]?.name ?? '')} />
            </label>
            {rxName && <p className="self-center text-sm font-bold text-green-700 sm:hidden">✅ {rxName}</p>}
            <a href={`tel:+91${PHONE}`} className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 py-4 text-sm font-black text-white shadow-lg">
              <Phone className="h-5 w-5" /> 🚑 {t.emergencyCall}
            </a>
            {rxName && <p className="hidden text-sm font-bold text-green-700 sm:block sm:col-span-2">✅ {rxName}</p>}
          </div>
        )}

        {shop.id === 'bakery' && (
          <TableBooking t={t} shop={shop} />
        )}
        {shop.id === 'mobile' && (
          <SimpleBooking t={t} shop={shop} title={`🔧 ${t.repairBooking}`} />
        )}
        {shop.id === 'jewellery' && (
          <SimpleBooking t={t} shop={shop} title={`💎 ${t.enquiryForm}`} />
        )}
        {shop.id === 'clinic' && (
          <ClinicBlock t={t} shop={shop} />
        )}

        {/* FEATURES ROW */}
        <div className="mt-5 flex flex-wrap gap-2">
          {shop.features.map((f) => (
            <span key={f} className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-gray-600 shadow-sm ring-1 ring-gray-100">
              ✅ {f}
            </span>
          ))}
        </div>

        {/* PRODUCTS */}
        <div ref={resultsRef}>
          <p className="mb-3 mt-8 text-lg font-black text-gray-800">
            🛍️ {filtered.length} {filtered.length === 1 ? 'Item' : 'Items'}
          </p>
          {filtered.length === 0 ? (
            <p className="rounded-2xl bg-white p-8 text-center font-bold text-gray-400 shadow">
              No products found. Try another search.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <div key={p.name} className="flex flex-col rounded-2xl bg-white p-4 shadow-md ring-1 ring-gray-100 transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className={`mb-2 flex h-20 items-center justify-center rounded-xl bg-gradient-to-br ${shop.gradient} bg-opacity-10 text-3xl`}>
                    {shop.emoji}
                  </div>
                  {shop.hasVeg && (
                    <span className={`mb-1 h-3 w-3 rounded-sm border-2 ${p.veg ? 'border-green-600' : 'border-red-600'} ${p.veg ? 'bg-green-500' : 'bg-red-500'}`}
                      title={p.veg ? 'Veg' : 'Non-Veg'} />
                  )}
                  <p className="text-sm font-extrabold leading-snug text-gray-800">{p.name}</p>
                  <p className="mt-1 text-base font-black text-green-700">
                    ₹{p.price.toLocaleString('en-IN')} <span className="text-xs font-bold text-gray-400">{p.unit ?? ''}</span>
                  </p>
                  <div className="mt-auto flex gap-1.5 pt-3">
                    <button
                      onClick={() => speak(productText(p))}
                      className="flex flex-1 items-center justify-center rounded-xl bg-amber-100 py-2 text-amber-700 transition hover:bg-amber-200"
                      title="Speak"
                    >
                      🔊
                    </button>
                    <a
                      href={waLink(`Order: ${p.name} - Rs ${p.price} (${shop.name})`)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-1 items-center justify-center rounded-xl bg-[#25D366] py-2 text-white transition hover:scale-105"
                      title="WhatsApp"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CTA UNDER EVERY DEMO */}
        <div className="mt-10 rounded-3xl bg-white p-6 text-center shadow-xl ring-2 ring-yellow-200 sm:p-8">
          <p className="text-lg font-black leading-snug text-gray-900 sm:text-2xl">
            {t.likeDesign}
          </p>
          <p className="mt-2 text-sm font-semibold text-gray-500">{t.extraNote}</p>
          <button
            onClick={() => onOrder(shop.demoLabel)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 px-10 py-4 text-lg font-black text-white shadow-xl transition hover:scale-105"
          >
            <Store className="h-5 w-5" /> {t.orderNow}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Booking mini-forms (demo only) ---------- */

function TableBooking({ t, shop }: { t: (typeof DEMO_DICTS)['en']; shop: Shop }) {
  const [done, setDone] = useState(false);
  return (
    <div className="mt-4 rounded-2xl bg-white p-5 shadow">
      <p className="mb-3 text-base font-black text-gray-800">🍽️ {t.bookTable}</p>
      {done ? (
        <p className="rounded-xl bg-green-50 py-3 text-center font-black text-green-700">✅ {t.bookingDone}</p>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          <input type="text" placeholder={t.name} className="rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input type="date" className="rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input type="time" className="rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <button
            onClick={() => setDone(true)}
            className="col-span-3 rounded-xl bg-orange-500 py-3 text-sm font-black text-white shadow transition hover:scale-[1.01]"
          >
            {t.bookNow}
          </button>
        </div>
      )}
    </div>
  );
}

function SimpleBooking({ t, shop, title }: { t: (typeof DEMO_DICTS)['en']; shop: Shop; title: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="mt-4 rounded-2xl bg-white p-5 shadow">
      <p className="mb-3 text-base font-black text-gray-800">{title}</p>
      {done ? (
        <p className="rounded-xl bg-green-50 py-3 text-center font-black text-green-700">✅ {t.bookingDone}</p>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          <input placeholder={t.name} className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input placeholder={t.fPhone} inputMode="tel" className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <button
            onClick={() => setDone(true)}
            className="col-span-2 rounded-xl bg-blue-600 py-3 text-sm font-black text-white shadow transition hover:scale-[1.01]"
          >
            {t.bookNow}
          </button>
        </div>
      )}
    </div>
  );
}

function ClinicBlock({ t, shop }: { t: (typeof DEMO_DICTS)['en']; shop: Shop }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <div className="mt-4 rounded-2xl bg-white p-5 shadow">
      <p className="text-base font-black text-gray-800">🩺 {t.doctorProfile}</p>
      <p className="mt-1 text-sm font-bold text-gray-600">{t.doctorName} — {t.doctorQual}</p>
      <div className="mt-2 flex flex-wrap gap-2 text-xs font-bold">
        <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-cyan-700">🕐 {t.timing}: Mon-Sat 10am-8pm</span>
        <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-cyan-700">💰 {t.fee}: ₹300</span>
        <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-cyan-700">💊 100+ {t.treatments}</span>
      </div>
      {!open && (
        <button onClick={() => setOpen(true)} className="mt-3 w-full rounded-xl bg-cyan-600 py-3 text-sm font-black text-white shadow transition hover:scale-[1.01]">
          📅 {t.bookAppointment}
        </button>
      )}
      {open && !done && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <input placeholder={t.name} className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input placeholder={t.fPhone} inputMode="tel" className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input type="date" className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <input type="time" className="col-span-1 rounded-xl border-2 border-gray-200 px-3 py-2.5 text-sm font-semibold outline-none focus:border-blue-500" />
          <button onClick={() => setDone(true)} className="col-span-2 rounded-xl bg-cyan-600 py-3 text-sm font-black text-white shadow">
            {t.bookNow}
          </button>
        </div>
      )}
      {done && <p className="mt-3 rounded-xl bg-green-50 py-3 text-center font-black text-green-700">✅ {t.bookingDone}</p>}
    </div>
  );
}
