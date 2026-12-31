import { useMemo, useRef, useState } from 'react';
import { db } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { PDICTS, PLANGS, SPEECH_LOCALES, type PDict } from '@/data/pdict';
import { SHOPS, PHONE, PHONE_2, waLink, MAPS_URL } from '@/data/shops';
import { useSpeaker, useVoiceSearch } from '@/hooks/useSpeech';
import ShopPage from '@/components/ShopPage';
import {
  Phone, MessageCircle, Volume2, Mic, MicOff, Search, MapPin, QrCode,
  Navigation, Sparkles, Play, Smartphone, CheckCircle2,
} from 'lucide-react';

const HERO_IMG =
  'https://images.pexels.com/photos/7172783/pexels-photo-7172783.jpeg?auto=compress&cs=tinysrgb&w=800';

type Section = { id: string; text: (t: PDict) => string };

export default function PosterSite() {
  const [lang, setLang] = useState<string>(() => {
    try {
      return localStorage.getItem('ww-poster-lang') || 'en';
    } catch {
      return 'en';
    }
  });
  const t = useMemo<PDict>(() => PDICTS[lang] ?? PDICTS.en, [lang]);
  const locale = SPEECH_LOCALES[lang] ?? 'en-IN';
  const { speak, stop, speaking, supported: speakOk } = useSpeaker(locale);
  const [search, setSearch] = useState('');
  const [activeShop, setActiveShop] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const voice = useVoiceSearch(locale, (text) => {
    setSearch(text);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
  });

  const setL = (k: string) => {
    setLang(k);
    try {
      localStorage.setItem('ww-poster-lang', k);
    } catch {
      // ignore
    }
  };

  const speakText = (text: string) => speak(text, locale);
  const stopAll = () => {
    stop();
    voice.stop();
  };

  const sections: Section[] = [
    { id: 'hero', text: (d) => `${d.heroLine}. ${d.offerTitle}. ${d.offerLine}. ${d.yellowBox} ${d.bluePill} ${d.domainIn}. ${d.domainCom}. ${d.greenBox} ${d.pinkBoxCheck}. ${d.appBox} ${d.appRed}.` },
    { id: 'demos', text: (d) => `${d.demoHeading}. ${SHOPS.map((s) => s.name).join('. ')}.` },
    { id: 'form', text: (d) => `${d.formHeading}. ${d.fShop}. ${d.fType}. ${d.fProducts}. ${d.fPhone}. ${d.fAddress}. ${d.fDomain}. ${d.fLang}. ${d.fSpeaker}. ${d.submit}.` },
    { id: 'contact', text: (d) => `${d.contactTitle} ${PHONE}, ${PHONE_2}. ${d.addressLabel} ${d.address}.` },
  ];

  if (activeShop) {
    const shop = SHOPS.find((s) => s.id === activeShop)!;
    return (
      <ShopPage
        shop={shop}
        lang={lang}
        setLang={setL}
        onBack={() => setActiveShop(null)}
        onOrder={() => {
          setActiveShop(null);
          document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    );
  }

  const SpeakBtn = ({ text, label }: { text: string; label: string }) => (
    <button
      onClick={() => speakText(text)}
      title={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-300 text-lg text-blue-900 shadow-md transition hover:scale-110"
    >
      🔊
    </button>
  );

  const inputCls =
    'w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-base font-semibold text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-blue-500';
  const labelCls = 'flex items-center gap-2 text-base font-black text-gray-800';

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-pink-50 pb-32 text-gray-900"
      style={{ direction: lang === 'ur' ? 'rtl' : 'ltr' }}
    >
      {/* ============ TOP BAR ============ */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-800 via-blue-700 to-sky-700 shadow-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-3 py-2.5">
          <p className="text-lg font-black text-white sm:text-2xl">🌐 {t.brand}</p>
          <div className="flex items-center gap-2">
            <div className="flex gap-1 rounded-full bg-white/10 p-1">
              {PLANGS.map((l) => (
                <button
                  key={l.key}
                  onClick={() => setL(l.key)}
                  className={`rounded-full px-3 py-2 text-sm font-black transition ${
                    lang === l.key ? 'bg-amber-400 text-blue-900 shadow' : 'text-white hover:bg-white/20'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <a href={`tel:+91${PHONE}`} className="flex items-center gap-1.5 rounded-full bg-green-500 px-4 py-2 text-sm font-black text-white shadow lg:hidden">
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
        {/* LISTEN FULL PAGE */}
        <div className="mx-auto max-w-6xl px-3 pb-3">
          <button
            onClick={() => (speaking ? stopAll() : speakText(sections.map((s) => s.text(t)).join(' ')))}
            className={`flex w-full items-center justify-center gap-3 rounded-2xl py-3.5 text-lg font-black shadow-lg transition sm:text-xl ${
              speaking ? 'bg-red-500 text-white' : 'bg-amber-400 text-blue-900 hover:scale-[1.01]'
            }`}
          >
            {speaking ? '⏹' : '🔊'} {speaking ? t.stopSpeaking : t.listenAll}
          </button>
          {/* SEARCH + MIC */}
          <div className="mt-2 flex gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </div>
            {voice.supported && (
              <button
                onClick={voice.listening ? voice.stop : voice.start}
                className={`flex items-center justify-center rounded-full px-4 shadow transition ${
                  voice.listening ? 'animate-pulse bg-red-500 text-white' : 'bg-green-600 text-white hover:scale-105'
                }`}
              >
                {voice.listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>
            )}
          </div>
          {voice.listening && <p className="mt-1.5 text-center text-sm font-black text-green-700">🎤 {t.listening}</p>}
          {!voice.supported && <p className="mt-1.5 text-center text-xs text-gray-300">{t.micNotSupported}</p>}
          {!speakOk && <p className="text-center text-xs text-gray-300">{t.speakNotSupported}</p>}
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section id="hero" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-yellow-200/60 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-32 h-72 w-72 rounded-full bg-pink-300/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-14">
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-pink-400 to-amber-300 opacity-70 blur-sm" />
              <img
                src={HERO_IMG}
                alt="Happy businesswoman"
                className="relative aspect-[4/5] w-64 rounded-[2.5rem] object-cover shadow-2xl ring-4 ring-white sm:w-80"
                loading="eager"
              />
              <span className="absolute -bottom-3 left-1/2 w-max -translate-x-1/2 rounded-full bg-pink-500 px-5 py-2 text-sm font-black text-white shadow-lg">
                💗 WebsiteWali
              </span>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black leading-tight sm:text-5xl">{t.heroLine}</h1>
            <div className="mt-5 flex justify-center gap-2 md:justify-start">
              <span className="rounded-full bg-green-500 px-4 py-1.5 text-sm font-black text-white shadow">{t.getOnline}</span>
              <span className="rounded-full bg-pink-500 px-4 py-1.5 text-sm font-black text-white shadow">{t.sellMore}</span>
              <span className="rounded-full bg-blue-500 px-4 py-1.5 text-sm font-black text-white shadow">{t.reachMore}</span>
            </div>
            <div className="mt-5 rounded-2xl bg-yellow-300 p-4 text-sm font-bold text-blue-950 shadow-lg ring-4 ring-yellow-200 sm:text-base">
              ⚠️ {t.yellowBox}
            </div>
            <div className="mt-4 inline-block rounded-full bg-blue-700 px-5 py-2.5 text-base font-black text-white shadow-lg">
              {t.bluePill}
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2 md:justify-start">
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-black text-green-800 ring-2 ring-green-300">💰 {t.domainIn}</span>
              <span className="rounded-full bg-pink-100 px-4 py-2 text-sm font-black text-pink-800 ring-2 ring-pink-300">💰 {t.domainCom}</span>
            </div>
            <div className="mt-4 flex justify-end md:justify-start">
              <SpeakBtn text={sections[0].text(t)} label={t.listenAll} />
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: green / pink boxes */}
        <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-10 md:grid-cols-3">
          <div className="rounded-3xl bg-green-500 p-6 text-white shadow-xl">
            <p className="text-base font-black leading-relaxed sm:text-lg">{t.greenBox}</p>
          </div>
          <div className="rounded-3xl bg-pink-500 p-6 text-white shadow-xl">
            <p className="text-base font-black leading-relaxed sm:text-lg">{t.pinkBoxCheck}</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl ring-4 ring-pink-200">
            <p className="text-sm font-bold leading-relaxed text-gray-800">{t.appBox}</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-xs font-black text-green-800">
                <Play className="h-3.5 w-3.5" fill="currentColor" /> Google Play
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-black text-blue-800">
                <Smartphone className="h-3.5 w-3.5" /> Order Now
              </span>
            </div>
            <div className="mt-3 rounded-2xl bg-red-600 p-3 text-center text-base font-black text-white shadow-lg">
              {t.appRed}
            </div>
          </div>
        </div>

        {/* OFFER STRIP */}
        <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 py-6 text-center">
          <p className="flex items-center justify-center gap-2 text-2xl font-black text-blue-950 sm:text-3xl">
            <Sparkles className="h-6 w-6" /> {t.offerTitle}
          </p>
          <p className="mx-auto mt-2 max-w-2xl px-4 text-base font-bold text-blue-900">{t.offerLine}</p>
          <p className="mt-2 text-xl font-black text-pink-700 sm:text-2xl">🌟 {t.growLine} 🌟</p>
        </div>
      </section>

      {/* ============ DEMOS ============ */}
      <section id="demos" className="py-12" ref={resultsRef}>
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-center gap-3">
            <h2 className="text-center text-3xl font-black sm:text-4xl">🖥️ {t.demoHeading}</h2>
            <SpeakBtn text={sections[1].text(t)} label={t.listenAll} />
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SHOPS.filter((s) => {
              if (!search) return true;
              const q = search.toLowerCase();
              return (
                s.name.toLowerCase().includes(q) ||
                s.tagline.toLowerCase().includes(q) ||
                s.demoLabel.toLowerCase().includes(q)
              );
            }).map((s) => (
              <article key={s.id} className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-100 transition hover:-translate-y-1.5 hover:shadow-2xl">
                <div className={`bg-gradient-to-r ${s.gradient} p-5 text-white`}>
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{s.emoji}</span>
                    <div>
                      <h3 className="text-lg font-black leading-tight">{s.name}</h3>
                      <p className="text-xs font-semibold text-white/85">{s.tagline}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <p className="text-xs font-bold text-gray-400">{s.features.join(' • ')}</p>
                  <div className="mt-auto flex gap-2">
                    <button
                      onClick={() => setActiveShop(s.id)}
                      className="flex-1 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-3 text-base font-black text-white shadow-lg transition hover:scale-[1.02]"
                    >
                      {t.liveDemo}
                    </button>
                    <button
                      onClick={() => speakText(`${s.name}. ${s.tagline}. ${s.features.join('.')}`)}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-300 text-xl text-blue-900 shadow transition hover:scale-110"
                      title={t.listenAll}
                    >
                      🔊
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FORM ============ */}
      <section id="form" className="bg-gradient-to-b from-sky-50 to-white py-12">
        <LeadForm t={t} lang={lang} />
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="py-12">
        <div className="mx-auto grid max-w-4xl gap-5 px-4 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 shadow-xl ring-4 ring-green-200">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-black text-gray-900">📞 {t.contactTitle}</p>
              <SpeakBtn text={sections[3].text(t)} label={t.listenAll} />
            </div>
            <a href={`tel:+91${PHONE}`} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-green-600 py-4 text-lg font-black text-white shadow-lg transition hover:scale-[1.02]">
              <Phone className="h-5 w-5" /> {PHONE}
            </a>
            <a href={`tel:+91${PHONE_2}`} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-blue-700 py-4 text-lg font-black text-white shadow-lg transition hover:scale-[1.02]">
              <Phone className="h-5 w-5" /> {PHONE_2}
            </a>
            <p className="mt-4 flex items-start gap-2 text-sm font-bold text-gray-600">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-500" />
              {t.addressLabel} {t.address}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-7 text-center shadow-xl ring-4 ring-blue-200">
            <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 to-sky-100 ring-4 ring-blue-300">
              <QrCode className="h-32 w-32 text-blue-900" />
            </div>
            <p className="mt-4 text-lg font-black text-gray-900">📍 {t.scanTitle}</p>
            <p className="mt-1 text-sm font-semibold text-gray-500">{t.scanLine}</p>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 rounded-full bg-pink-600 px-6 py-3 text-sm font-black text-white shadow transition hover:scale-105">
              <Navigation className="h-4 w-4" /> {t.address.split('-').slice(-1)[0].trim()}
            </a>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-blue-950 py-8 text-center">
        <p className="text-xl font-black text-white">🌐 {t.brand}</p>
        <p className="mt-1 text-sm font-bold text-amber-300">{t.growLine}</p>
        <p className="mt-2 text-xs text-blue-300">{t.address} • {PHONE} • {PHONE_2}</p>
      </footer>

      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
        <a
          href={`tel:+91${PHONE}`}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-white shadow-xl transition hover:scale-110"
          aria-label="Call"
        >
          <Phone className="h-6 w-6" />
        </a>
        <a
          href={waLink('Hi! I want a website.')}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 w-14 animate-float items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
          aria-label="WhatsApp"
        >
          <MessageCircle className="h-7 w-7" fill="currentColor" />
        </a>
      </div>
    </div>
  );
}

/* ============ LEAD FORM ============ */
function LeadForm({ t, lang }: { t: PDict; lang: string }) {
  const locale = SPEECH_LOCALES[lang] ?? 'en-IN';
  const { speak } = useSpeaker(locale);
  const inputCls =
    'w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-base font-semibold text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-blue-500';
  const labelCls = 'flex items-center gap-2 text-base font-black text-gray-800';
  const [shopName, setShopName] = useState('');
  const [type, setType] = useState('');
  const [products, setProducts] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [domain, setDomain] = useState('');
  const [langs, setLangs] = useState<string[]>([lang === 'ur' ? 'Urdu' : lang === 'te' ? 'Telugu' : lang === 'hi' ? 'Hindi' : 'English']);
  const [speaker, setSpeaker] = useState('Yes');
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setAddress((a) => `${a ? a + ' ' : ''}GPS: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 10000 }
    );
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!shopName.trim() || !phone.trim()) {
      setError(t.errRequired);
      return;
    }
    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
      setError(t.errPhone);
      return;
    }
    setSubmitting(true);
    try {
      await addDoc(collection(db, 'leads'), {
        name: shopName,
        business: type,
        message: [products, address, domain, `Languages: ${langs.join(', ')}`, `Speaker: ${speaker}`]
          .filter((v) => v && !v.startsWith('Languages: -') && !v.startsWith('Speaker: -'))
          .join(' | '),
        phone,
        shop_name: shopName,
        business_type: type,
        products_services: products,
        address,
        domain_name: domain,
        website_language: langs.join(', '),
        speaker_feature: speaker,
        created_at: new Date().toISOString(),
      });

      const lines = [
        `New Website Order!`,
        `${t.fShop}: ${shopName}`,
        `${t.fType}: ${type || '-'}`,
        `${t.fProducts}: ${products || '-'}`,
        `${t.fPhone}: ${phone}`,
        `${t.fAddress}: ${address || '-'}`,
        `${t.fDomain}: ${domain || '-'}`,
        `${t.fLang}: ${langs.join(', ') || '-'}`,
        `${t.fSpeaker}: ${speaker}`,
      ];
      window.open(waLink(lines.join('\n')), '_blank');
      setDone(true);
    } catch {
      setError(t.errDb);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-10 text-center shadow-xl ring-8 ring-green-100">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">✅ {t.thankYou}</h3>
        <button
          onClick={() => setDone(false)}
          className="mt-6 rounded-full bg-blue-700 px-8 py-3 text-base font-black text-white shadow"
        >
          {t.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl rounded-3xl bg-white p-6 shadow-2xl ring-8 ring-blue-600 sm:p-10">
      <h2 className="text-center text-2xl font-black text-blue-900 sm:text-3xl">📝 {t.formHeading}</h2>

      <div className="mt-7 space-y-5">
        <div>
          <label className={labelCls}>1. {t.fShop} <SpeakerDot text={t.fShop} onSpeak={speak} locale={locale} /></label>
          <input className={inputCls} value={shopName} onChange={(e) => setShopName(e.target.value)} required />
        </div>
        <div>
          <label className={labelCls}>2. {t.fType} <SpeakerDot text={t.fType} onSpeak={speak} locale={locale} /></label>
          <select className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">—</option>
            {[t.typeShop, t.typeService, t.typeClinic, t.typeRestaurant, t.typeBoutique, t.typeKirana, t.typeBakery, t.typeMobile, t.typeSalon, t.typeJewellery, t.typePharmacy, t.typeFootwear, t.typeGift, t.typeOther].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>3. {t.fProducts} <SpeakerDot text={t.fProducts} onSpeak={speak} locale={locale} /></label>
          <textarea className={inputCls} rows={3} value={products} onChange={(e) => setProducts(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>4. {t.fPhone} <SpeakerDot text={t.fPhone} onSpeak={speak} locale={locale} /></label>
          <input className={inputCls} inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </div>
        <div>
          <label className={labelCls}>5. {t.fAddress} <SpeakerDot text={t.fAddress} onSpeak={speak} locale={locale} /></label>
          <textarea className={inputCls} rows={2} value={address} onChange={(e) => setAddress(e.target.value)} />
          <button
            type="button"
            onClick={useMyLocation}
            className="mt-2 flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-black text-green-800 ring-2 ring-green-300 transition hover:bg-green-200"
          >
            <Navigation className="h-4 w-4" /> {locating ? t.locating : `📍 ${t.useLocation}`}
          </button>
        </div>
        <div>
          <label className={labelCls}>6. {t.fDomain} <SpeakerDot text={t.fDomain} onSpeak={speak} locale={locale} /></label>
          <input className={inputCls} placeholder={t.fDomainEx} value={domain} onChange={(e) => setDomain(e.target.value)} />
        </div>
        <div>
          <span className={labelCls}>7. {t.fLang} <SpeakerDot text={t.fLang} onSpeak={speak} locale={locale} /></span>
          <div className="mt-2 flex flex-wrap gap-3">
            {['English', 'Hindi', 'Telugu', 'Urdu'].map((l) => (
              <label key={l} className="flex cursor-pointer items-center gap-2 rounded-full bg-gray-50 px-4 py-2.5 text-sm font-black text-gray-700 ring-2 ring-gray-200 has-[:checked]:bg-blue-100 has-[:checked]:ring-blue-500">
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-blue-600"
                  checked={langs.includes(l)}
                  onChange={(e) =>
                    setLangs((prev) => (e.target.checked ? [...prev, l] : prev.filter((x) => x !== l)))
                  }
                />
                {l}
              </label>
            ))}
          </div>
        </div>
        <div>
          <span className={labelCls}>8. {t.fSpeaker} <SpeakerDot text={t.fSpeaker} onSpeak={speak} locale={locale} /></span>
          <div className="mt-2 flex gap-3">
            {[t.yes, t.no].map((v) => (
              <label key={v} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gray-50 px-4 py-3 text-base font-black text-gray-700 ring-2 ring-gray-200 has-[:checked]:bg-pink-100 has-[:checked]:ring-pink-500">
                <input type="radio" name="speaker" className="h-5 w-5 accent-pink-600" checked={speaker === v} onChange={() => setSpeaker(v)} />
                {v}
              </label>
            ))}
          </div>
        </div>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-center font-black text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-8 py-4 text-lg font-black text-white shadow-xl transition hover:scale-[1.02] disabled:opacity-60"
      >
        <MessageCircle className="h-6 w-6" /> {submitting ? t.submitting : t.submit}
      </button>
    </form>
  );
}

function SpeakerDot({ text, onSpeak, locale }: { text: string; onSpeak: (t: string, l?: string) => void; locale: string }) {
  return (
    <button
      type="button"
      onClick={() => onSpeak(text, locale)}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 text-blue-900 shadow transition hover:scale-110"
      title="Speak"
    >
      🔊
    </button>
  );
}
