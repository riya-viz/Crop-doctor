"use client";
import { useState, useEffect, useCallback } from "react";

const L = {
  en: {
    nav: ["How it works", "What it checks", "FAQ"],
    online: "Online", offline: "Offline",
    badge: "AI crop diagnosis",
    h1a: "What is wrong", h1b: "with your crop?",
    sub: "One photo gives you the disease, the exact spray, how much to mix for your land, and what it costs in rupees.",
    cta: "Check my crop", ctaAgain: "Take another photo",
    chips: ["⚡ Answer in ~30 seconds", "📡 Works at zero bars", "💰 Priced in ₹"],
    steps: "Three steps",
    step: [["📷","Photograph the sick leaf","Hold the phone close. Daylight works best."],
           ["🤖","AI reads the photo","It names the crop and what is attacking it."],
           ["💊","Get a costed plan","What to spray, how much, and the price in ₹."]],
    offTitle: "📡 No network in the field?",
    offBody: "The photo is kept on your phone and checked the moment a signal returns.",
    checking: "Checking your crop…",
    queuedMsg: "📡 No internet — your photo is saved. We will check it the moment you are back online.",
    notPlant: "This does not look like a crop photo. Take it in daylight, close to the leaf.",
    netErr: "Could not reach the server. Check your internet.",
    severity: "Severity", confidence: "Confidence",
    lowWarn: "⚠️ Not fully certain. Show this to your nearest Krishi Vigyan Kendra before spraying.",
    rows: ["How to mix","For one bigha","Best time to spray","Spray again","Prevent next season"],
    costTitle: "What it costs", cheaper: "Cheaper option", save: "Save",
    shopAsk: "At the shop:",
    landH: "How much land do you have?", landUnit: "bigha",
    needTitle: "What you need in total",
    needProduct: "Product", needWater: "Water", needCost: "Total cost",
    today: "Do this today",
    disclaimer: "AI guidance, not a replacement for an agronomist. For severe damage, confirm with your local Krishi Vigyan Kendra.",
    whyH: "Why a name is not enough",
    whyP: "Most crop apps stop at the disease name. A farmer already knows something is wrong — what he does not know is what to buy, how much, and whether he can afford it. Crop Doctor answers that part.",
    why: [["🔍","The problem, named","The crop and the disease, with how severe it is and how sure the model is."],
          ["🧪","The exact treatment","The product, whether it is a spray or a fertiliser, and what to ask for at the shop."],
          ["💰","The price, in rupees","Scaled to your land, with a cheaper substitute and the money saved."]],
    covH: "What Crop Doctor checks",
    covP: "It covers the growing stage of the crop cycle — where a wrong guess costs the most.",
    cov: [["🍂","Fungal disease","Blight, rust, mildew, leaf spot and rot on the leaf or stem."],
          ["🐛","Pests and insects","Borers, aphids, hoppers and the damage they leave behind."],
          ["🍃","Nutrient deficiency","Yellowing, curling and stunted growth from missing nutrients."],
          ["💧","Water stress","Signs of too little or too much water around the root."],
          ["📐","Land-sized doses","Enter your bigha and get the exact product, water and cost."],
          ["🏪","Local availability","Products actually stocked by agri-input shops in rural Bihar."]],
    builtH: "Built for a real field, not a demo",
    built: [["Basic smartphones","No heavy graphics, no large downloads. Big buttons and large type that stay readable in sunlight."],
            ["Patchy internet","Photos are compressed before they are sent, and queued on the phone when the signal drops."],
            ["Plain language","Short sentences and no jargon. Every answer says what to do, not what to study."]],
    faqH: "Questions",
    faq: [["Does it work without internet?","Yes. The app opens and takes your photo with no signal. The photo waits on your phone and is checked automatically the moment you are back online."],
          ["How accurate is it?","Every answer carries a confidence level. When the model is not sure it says so and tells you to confirm with your nearest Krishi Vigyan Kendra instead of guessing."],
          ["Does it tell me medicine or fertiliser?","Yes. Every answer labels the product type — fungicide, insecticide, fertiliser or nutrient spray — and gives one line you can say at the shop."],
          ["Can I enter my land size?","Yes. Type your bigha and the product quantity, the water needed and the total cost update instantly."],
          ["Is my photo stored?","No. The photo is sent for the diagnosis and is not saved on any server."],
          ["Which crops does it cover?","Any crop you can photograph. It identifies the crop from the image itself."]],
    ctaH: "Check a crop now", ctaP: "One photo. Thirty seconds. A plan you can act on today.",
    footA: "AgriTech Bihar — empowering farmers through technology.",
    footB: "Works on a basic smartphone, with or without a signal.",
  },
  hi: {
    nav: ["कैसे काम करता है", "क्या जाँचता है", "सवाल"],
    online: "ऑनलाइन", offline: "ऑफ़लाइन",
    badge: "एआई फ़सल जाँच",
    h1a: "आपकी फ़सल में", h1b: "क्या ख़राबी है?",
    sub: "एक फ़ोटो से पता चलेगा कौन सा रोग है, कौन सी दवा छिड़कें, आपकी ज़मीन के हिसाब से कितनी चाहिए, और कितने रुपये लगेंगे।",
    cta: "फ़सल जाँचें", ctaAgain: "दूसरी फ़ोटो लें",
    chips: ["⚡ ३० सेकंड में जवाब", "📡 बिना नेटवर्क भी चलता है", "💰 रुपये में क़ीमत"],
    steps: "तीन कदम",
    step: [["📷","बीमार पत्ते की फ़ोटो लें","फ़ोन पास रखें। दिन की रोशनी सबसे अच्छी है।"],
           ["🤖","एआई फ़ोटो देखता है","फ़सल और रोग दोनों पहचानता है।"],
           ["💊","क़ीमत के साथ उपाय","क्या छिड़कें, कितना, और कितने रुपये में।"]],
    offTitle: "📡 खेत में नेटवर्क नहीं है?",
    offBody: "फ़ोटो आपके फ़ोन में रुकी रहेगी और नेटवर्क आते ही अपने आप जाँच हो जाएगी।",
    checking: "आपकी फ़सल जाँची जा रही है…",
    queuedMsg: "📡 नेटवर्क नहीं है — आपकी फ़ोटो सुरक्षित है। नेटवर्क आते ही जाँच हो जाएगी।",
    notPlant: "यह फ़सल की फ़ोटो नहीं लग रही। दिन की रोशनी में, पत्ते के पास से फ़ोटो लें।",
    netErr: "सर्वर तक नहीं पहुँच पाए। अपना इंटरनेट जाँचें।",
    severity: "कितना फैला है", confidence: "कितना पक्का है",
    lowWarn: "⚠️ पूरी तरह पक्का नहीं। छिड़कने से पहले नज़दीकी कृषि विज्ञान केंद्र को दिखाएँ।",
    rows: ["कैसे मिलाएँ","एक बीघा के लिए","छिड़कने का सही समय","दोबारा कब छिड़कें","अगली बार बचाव"],
    costTitle: "कितना ख़र्च", cheaper: "सस्ता विकल्प", save: "बचत",
    shopAsk: "दुकान पर कहें:",
    landH: "आपके पास कितनी ज़मीन है?", landUnit: "बीघा",
    needTitle: "कुल कितना चाहिए",
    needProduct: "दवा", needWater: "पानी", needCost: "कुल ख़र्च",
    today: "आज यह करें",
    disclaimer: "यह एआई सलाह है, कृषि विशेषज्ञ का विकल्प नहीं। ज़्यादा नुक़सान हो तो कृषि विज्ञान केंद्र से पुष्टि करें।",
    whyH: "सिर्फ़ रोग का नाम काफ़ी नहीं",
    whyP: "ज़्यादातर ऐप सिर्फ़ रोग का नाम बताकर रुक जाते हैं। किसान को पहले से पता है कि कुछ ग़लत है — उसे यह नहीं पता कि क्या ख़रीदे, कितना, और जेब में पैसे हैं या नहीं। Crop Doctor यही बताता है।",
    why: [["🔍","रोग की पहचान","कौन सी फ़सल, कौन सा रोग, कितना फैला और कितना पक्का।"],
          ["🧪","सही दवा","कौन सा उत्पाद, दवा है या खाद, और दुकान पर क्या माँगना है।"],
          ["💰","रुपये में क़ीमत","आपकी ज़मीन के हिसाब से, सस्ते विकल्प और बचत के साथ।"]],
    covH: "Crop Doctor क्या जाँचता है",
    covP: "यह फ़सल चक्र का उगाने वाला हिस्सा देखता है — जहाँ ग़लत अंदाज़ा सबसे महँगा पड़ता है।",
    cov: [["🍂","फफूँद रोग","झुलसा, रतुआ, फफूँदी, पत्ती धब्बा और सड़न।"],
          ["🐛","कीट और सुंडी","तना छेदक, माहू, फुदका और उनका नुक़सान।"],
          ["🍃","पोषक तत्व की कमी","पीलापन, मुड़ाव और रुकी हुई बढ़त।"],
          ["💧","पानी की दिक़्क़त","जड़ के पास कम या ज़्यादा पानी के लक्षण।"],
          ["📐","ज़मीन के हिसाब से मात्रा","अपना बीघा डालिए, दवा-पानी-ख़र्च तुरंत निकल आएगा।"],
          ["🏪","आस-पास मिलने वाली दवा","वही उत्पाद जो बिहार की दुकानों में सच में मिलते हैं।"]],
    builtH: "असली खेत के लिए बना, डेमो के लिए नहीं",
    built: [["साधारण स्मार्टफ़ोन","कोई भारी ग्राफ़िक्स नहीं। बड़े बटन और बड़े अक्षर, धूप में भी पढ़े जाएँ।"],
            ["कमज़ोर नेटवर्क","फ़ोटो भेजने से पहले छोटी की जाती है, और नेटवर्क न हो तो फ़ोन में रुकी रहती है।"],
            ["आसान भाषा","छोटे वाक्य, कोई कठिन शब्द नहीं। हर जवाब बताता है क्या करना है।"]],
    faqH: "सवाल",
    faq: [["क्या बिना इंटरनेट चलता है?","हाँ। बिना नेटवर्क भी ऐप खुलता है और फ़ोटो लेता है। नेटवर्क आते ही अपने आप जाँच हो जाती है।"],
          ["कितना सही है?","हर जवाब के साथ बताया जाता है कि कितना पक्का है। पक्का न हो तो साफ़ कहता है और कृषि विज्ञान केंद्र जाने को कहता है।"],
          ["दवा है या खाद, यह बताता है?","हाँ। हर जवाब में लिखा होता है — फफूँदनाशक, कीटनाशक, खाद या पोषक स्प्रे — और दुकान पर क्या माँगना है।"],
          ["ज़मीन का नाप डाल सकते हैं?","हाँ। अपना बीघा डालिए और दवा, पानी तथा कुल ख़र्च तुरंत बदल जाएगा।"],
          ["मेरी फ़ोटो कहीं रखी जाती है?","नहीं। फ़ोटो सिर्फ़ जाँच के लिए जाती है, कहीं सेव नहीं होती।"],
          ["कौन सी फ़सलें?","कोई भी, जिसकी फ़ोटो ले सकें। फ़सल की पहचान फ़ोटो से ही हो जाती है।"]],
    ctaH: "अभी फ़सल जाँचें", ctaP: "एक फ़ोटो। तीस सेकंड। आज काम आने वाला उपाय।",
    footA: "एग्रीटेक बिहार — तकनीक से किसानों को ताक़त।",
    footB: "साधारण स्मार्टफ़ोन पर चलता है, नेटवर्क हो या न हो।",
  },
};

export default function Home() {
  const [lang, setLang] = useState("en");
  const [dark, setDark] = useState(false);
  const [bigha, setBigha] = useState(1);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [queued, setQueued] = useState(false);
  const [online, setOnline] = useState(true);
  const t = L[lang];

  const send = useCallback(async (payload) => {
    setLoading(true); setError(null); setResult(null);
    try {
      const r = await fetch("/api/diagnose", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (data.error) setError(data.error);
      else { setResult(data); setQueued(false); localStorage.removeItem("queued"); }
    } catch { setError(L[payload.lang === "hi" ? "hi" : "en"].netErr); }
    setLoading(false);
  }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    setOnline(navigator.onLine);
    const sl = localStorage.getItem("lang"); if (sl) setLang(sl);
    const sd = localStorage.getItem("dark");
    const d = sd ? sd === "1" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(d); document.documentElement.classList.toggle("dark", d);
    const saved = localStorage.getItem("queued");
    if (saved && navigator.onLine) send(JSON.parse(saved)); else if (saved) setQueued(true);
    const up = () => { setOnline(true); const q = localStorage.getItem("queued"); if (q) send(JSON.parse(q)); };
    const down = () => setOnline(false);
    window.addEventListener("online", up); window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, [send]);

  const toggleDark = () => {
    const d = !dark; setDark(d);
    document.documentElement.classList.toggle("dark", d);
    localStorage.setItem("dark", d ? "1" : "0");
  };
  const switchLang = (l) => { setLang(l); localStorage.setItem("lang", l); };

  const pick = (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    setResult(null); setError(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const max = 1024, scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = img.width * scale; c.height = img.height * scale;
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const url = c.toDataURL("image/jpeg", 0.7);
        setPreview(url);
        const payload = { image: url.split(",")[1], mimeType: "image/jpeg", lang };
        if (navigator.onLine) send(payload);
        else { localStorage.setItem("queued", JSON.stringify(payload)); setQueued(true); }
        setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth" }), 250);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const started = preview || loading || result || queued;
  const sevW = { mild: "30%", moderate: "62%", severe: "100%" };
  const sevC = { mild: "bg-lime-400", moderate: "bg-amber-400", severe: "bg-red-500" };
  const confW = { high: "100%", medium: "60%", low: "30%" };
  const saving = result?.cost_inr > result?.cheaper_cost_inr
    ? Math.round((result.cost_inr - result.cheaper_cost_inr) * bigha) : 0;

  const card = "bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800";
  const muted = "text-stone-600 dark:text-stone-400";

  const Button = ({ full }) => (
    <label className={`relative block cursor-pointer ${full ? "w-full" : ""}`}>
      {!started && <span className="absolute inset-0 rounded-2xl bg-green-600 ring" />}
      <span className="relative flex items-center justify-center gap-3 rounded-2xl bg-green-700
        hover:bg-green-800 text-white text-xl sm:text-2xl font-bold px-8 py-5 sm:py-6
        shadow-xl shadow-green-900/25 transition-all duration-200 active:scale-[.97]">
        <span className="text-2xl">📷</span>{preview ? t.ctaAgain : t.cta}
      </span>
      <input type="file" accept="image/*" onChange={pick} className="hidden" />
    </label>
  );

  return (
    <main className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100
      antialiased transition-colors duration-300">

      <header className="sticky top-0 z-30 bg-green-900/95 backdrop-blur-md text-white border-b border-green-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 py-3 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 font-black text-lg tracking-tight shrink-0">
            <span className="text-xl">🌿</span> Crop Doctor
          </a>
          <nav className="hidden lg:flex items-center gap-7 text-sm text-green-100">
            <a href="#how" className="hover:text-white transition-colors">{t.nav[0]}</a>
            <a href="#covers" className="hover:text-white transition-colors">{t.nav[1]}</a>
            <a href="#faq" className="hover:text-white transition-colors">{t.nav[2]}</a>
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full bg-green-800 p-0.5 text-xs font-bold">
              {["en","hi"].map((l)=>(
                <button key={l} onClick={()=>switchLang(l)}
                  className={`px-2.5 py-1 rounded-full transition-colors ${
                    lang===l ? "bg-white text-green-900" : "text-green-200 hover:text-white"}`}>
                  {l === "en" ? "EN" : "हिं"}
                </button>))}
            </div>
            <button onClick={toggleDark} aria-label="Toggle dark mode"
              className="w-8 h-8 rounded-full bg-green-800 hover:bg-green-700 flex items-center
                justify-center transition-colors text-sm">{dark ? "☀️" : "🌙"}</button>
            <span className={`hidden sm:flex text-xs px-3 py-1.5 rounded-full font-bold items-center gap-1.5
              ${online ? "bg-green-700 text-green-100" : "bg-amber-400 text-stone-900"}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${online?"bg-green-300":"bg-stone-900"}`} />
              {online ? t.online : t.offline}
            </span>
          </div>
        </div>
      </header>

      <div id="top" className="mx-auto max-w-6xl px-5 sm:px-8">

        <section className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pt-12 sm:pt-20 pb-12">
          <div>
            <span className="pop inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase
              bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600" />{t.badge}
            </span>
            <h1 className="rise d1 mt-5 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight">
              {t.h1a}<br /><span className="text-green-700 dark:text-green-400">{t.h1b}</span>
            </h1>
            <p className={`rise d2 mt-5 text-lg sm:text-xl ${muted} max-w-md leading-relaxed`}>{t.sub}</p>
            <div className="rise d3 mt-8 max-w-sm"><Button full /></div>
            <div className={`rise d4 mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm ${muted} font-medium`}>
              {t.chips.map((c)=><span key={c}>{c}</span>)}
            </div>
          </div>

          <div className="fade d2 relative">
            <div className="absolute -inset-5 bg-green-300/30 dark:bg-green-700/15 rounded-[2.5rem] blur-3xl" />
            <div className={`relative rounded-[1.75rem] ${card} shadow-2xl shadow-green-900/10 p-6 sm:p-8`}>
              {preview ? (
                <img src={preview} alt="The crop photo you uploaded"
                  className="pop w-full rounded-2xl object-cover aspect-[4/3]" />
              ) : (
                <>
                  <p className="text-xs font-black uppercase tracking-widest text-stone-400">{t.steps}</p>
                  <div className="mt-5 space-y-5">
                    {t.step.map(([i,ti,d],n)=>(
                      <div key={ti} className={`flex gap-4 slideL d${n+2}`}>
                        <span className="shrink-0 w-11 h-11 rounded-xl bg-green-50 dark:bg-green-900/30
                          border border-green-200 dark:border-green-800 flex items-center justify-center
                          text-xl float" style={{animationDelay:`${n*0.45}s`}}>{i}</span>
                        <div><div className="font-bold">{ti}</div>
                          <div className={`${muted} text-sm mt-0.5 leading-relaxed`}>{d}</div></div>
                      </div>))}
                  </div>
                  <div className="mt-6 rounded-2xl bg-green-50 dark:bg-green-900/25 border border-green-200
                    dark:border-green-800 p-4">
                    <div className="font-bold text-green-900 dark:text-green-300 text-sm">{t.offTitle}</div>
                    <div className="text-green-800 dark:text-green-200/80 text-sm mt-1 leading-relaxed">{t.offBody}</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section id="result" className="pb-16 scroll-mt-24">
          {loading && (
            <div className="rise">
              <div className="flex items-center gap-3 font-black text-xl text-green-900 dark:text-green-300">
                <span className="w-5 h-5 rounded-full border-4 border-green-700 border-t-transparent animate-spin" />
                {t.checking}
              </div>
              <div className="mt-5 grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 space-y-4"><div className="h-40 rounded-3xl shimmer" /><div className="h-64 rounded-3xl shimmer" /></div>
                <div className="lg:col-span-2 space-y-4"><div className="h-48 rounded-3xl shimmer" /><div className="h-56 rounded-3xl shimmer" /></div>
              </div>
            </div>
          )}

          {error && <Banner tone="red">{error}</Banner>}
          {queued && !loading && <Banner tone="amber">{t.queuedMsg}</Banner>}
          {result && !result.is_plant && <Banner tone="amber">{t.notPlant}</Banner>}

          {result?.is_plant && (
            <div className="grid lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 space-y-5">
                <div className="rise rounded-3xl bg-green-900 text-white p-6 sm:p-8 shadow-2xl shadow-green-900/25">
                  <div className="text-xs uppercase tracking-[0.2em] text-green-300 font-black">{result.crop}</div>
                  <h2 className="text-3xl sm:text-4xl font-black leading-tight mt-2">{result.problem}</h2>
                  <div className="mt-6 grid sm:grid-cols-2 gap-5">
                    <Meter label={t.severity} value={result.severity}
                      width={sevW[result.severity?.toLowerCase()]||"62%"}
                      color={sevC[result.severity?.toLowerCase()]||"bg-amber-400"} />
                    <Meter label={t.confidence} value={result.confidence}
                      width={confW[result.confidence?.toLowerCase()]||"60%"} color="bg-sky-400" />
                  </div>
                </div>

                {result.confidence?.toLowerCase()==="low" && <Banner tone="amber" flush>{t.lowWarn}</Banner>}

                <div className={`rise d2 rounded-3xl ${card} shadow-sm divide-y divide-stone-100
                  dark:divide-stone-800 overflow-hidden`}>
                  {[["🧪",result.dosage],["🌾",result.quantity_per_bigha],["🕕",result.when_to_apply],
                    ["🔁",result.repeat_after],["🛡️",result.prevention]].map(([ic,v],n)=>(
                    <Row key={n} icon={ic} label={t.rows[n]} value={v} />))}
                </div>
              </div>

              <div className="lg:col-span-2 space-y-5 lg:sticky lg:top-24 lg:self-start">
                <div className={`rise d1 rounded-3xl ${card} p-6 shadow-sm`}>
                  <div className="text-xs font-black uppercase tracking-widest text-stone-400">{t.costTitle}</div>
                  <div className="mt-4">
                    <div className="text-5xl font-black tracking-tight">₹{Math.round(result.cost_inr * bigha)}</div>
                    <div className={`${muted} mt-1`}>{result.treatment}</div>
                    {result.treatment_type && (
                      <span className="inline-block mt-2 text-xs font-black uppercase tracking-wider
                        bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 px-2.5 py-1 rounded-full">
                        {result.treatment_type}
                      </span>
                    )}
                  </div>
                  {result.shop_ask && (
                    <div className="mt-4 rounded-2xl bg-stone-100 dark:bg-stone-800 p-3 text-sm leading-relaxed">
                      🏪 <span className="font-bold">{t.shopAsk}</span> {result.shop_ask}
                    </div>
                  )}
                  {saving > 0 && (
                    <div className="mt-5 pt-5 border-t border-dashed border-stone-300 dark:border-stone-700">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <div className="text-xs font-black uppercase tracking-widest text-stone-400">{t.cheaper}</div>
                          <div className="text-3xl font-black text-green-700 dark:text-green-400 mt-1">
                            ₹{Math.round(result.cheaper_cost_inr * bigha)}
                          </div>
                          <div className={`${muted} text-sm`}>{result.cheaper_option}</div>
                        </div>
                        <span className="pop shrink-0 text-sm font-black bg-green-100 dark:bg-green-900/50
                          text-green-800 dark:text-green-300 px-3 py-1.5 rounded-full">{t.save} ₹{saving}</span>
                      </div>
                    </div>
                  )}
                </div>

                {result.grams_per_bigha > 0 && (
                  <div className={`rise d2 rounded-3xl ${card} p-6 shadow-sm`}>
                    <div className="text-xs font-black uppercase tracking-widest text-stone-400">{t.landH}</div>
                    <div className="mt-3 flex items-center gap-3">
                      <input type="number" min="0" step="0.25" value={bigha}
                        onChange={(e) => setBigha(Math.max(0, Number(e.target.value) || 0))}
                        className="w-28 text-3xl font-black bg-transparent border-b-4 border-green-600
                          focus:outline-none py-1" />
                      <span className="text-xl font-bold text-stone-500">{t.landUnit}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[0.5, 1, 2, 5, 10].map((b) => (
                        <button key={b} onClick={() => setBigha(b)}
                          className={`px-3 py-1.5 rounded-full text-sm font-bold transition-colors ${
                            bigha === b ? "bg-green-700 text-white"
                            : "bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700"}`}>
                          {b}
                        </button>
                      ))}
                    </div>
                    <div className="mt-5 pt-5 border-t border-dashed border-stone-300 dark:border-stone-700">
                      <div className="text-xs font-black uppercase tracking-widest text-stone-400">{t.needTitle}</div>
                      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                        <div>
                          <div className="text-2xl font-black">{fmtG(result.grams_per_bigha * bigha)}</div>
                          <div className="text-xs text-stone-500 mt-1">{t.needProduct}</div>
                        </div>
                        <div>
                          <div className="text-2xl font-black">
                            {Math.round((result.water_litres_per_bigha || 0) * bigha)} L
                          </div>
                          <div className="text-xs text-stone-500 mt-1">{t.needWater}</div>
                        </div>
                        <div>
                          <div className="text-2xl font-black text-green-700 dark:text-green-400">
                            ₹{Math.round(result.cost_inr * bigha)}
                          </div>
                          <div className="text-xs text-stone-500 mt-1">{t.needCost}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="rise d3 rounded-3xl bg-stone-900 dark:bg-stone-800 text-white p-6">
                  <div className="text-xl font-black mb-5">{t.today}</div>
                  <ol className="space-y-4">
                    {result.act_today?.map((s,i)=>(
                      <li key={i} className={`flex gap-3 rise d${i+2}`}>
                        <span className="shrink-0 w-7 h-7 rounded-full bg-green-600 flex items-center justify-center font-black text-sm">{i+1}</span>
                        <span className="leading-relaxed">{s}</span>
                      </li>))}
                  </ol>
                </div>

                <div className="rise d4 lg:hidden"><Button full /></div>
                <p className="text-center text-xs text-stone-500 leading-relaxed px-4">{t.disclaimer}</p>
              </div>
            </div>
          )}
        </section>

        <section id="how" className="py-14 border-t border-stone-200 dark:border-stone-800 scroll-mt-20">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.whyH}</h2>
          <p className={`mt-3 text-lg ${muted} max-w-2xl leading-relaxed`}>{t.whyP}</p>
          <div className="mt-8 grid sm:grid-cols-3 gap-5">
            {t.why.map(([i,ti,d],n)=>(
              <div key={ti} className={`rise d${n+1} lift rounded-3xl ${card} p-6`}>
                <div className="text-3xl">{i}</div>
                <div className="font-black text-lg mt-3">{ti}</div>
                <p className={`${muted} mt-2 leading-relaxed`}>{d}</p>
              </div>))}
          </div>
        </section>

        <section id="covers" className="py-14 border-t border-stone-200 dark:border-stone-800 scroll-mt-20">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.covH}</h2>
          <p className={`mt-3 text-lg ${muted} max-w-2xl`}>{t.covP}</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.cov.map(([i,ti,d],n)=>(
              <div key={ti} className={`rise d${(n%6)+1} lift rounded-2xl ${card} p-5`}>
                <div className="flex items-center gap-3"><span className="text-2xl">{i}</span>
                  <span className="font-bold">{ti}</span></div>
                <p className={`${muted} text-sm mt-2 leading-relaxed`}>{d}</p>
              </div>))}
          </div>
        </section>

        <section className="py-14 border-t border-stone-200 dark:border-stone-800">
          <div className="rounded-[1.75rem] bg-green-900 text-white p-8 sm:p-12">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.builtH}</h2>
            <div className="mt-8 grid sm:grid-cols-3 gap-8">
              {t.built.map(([ti,d],n)=>(
                <div key={ti} className={`rise d${n+1}`}>
                  <div className="font-black text-lg text-green-200">{ti}</div>
                  <p className="mt-2 text-green-50/90 leading-relaxed">{d}</p>
                </div>))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-14 border-t border-stone-200 dark:border-stone-800 scroll-mt-20">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.faqH}</h2>
          <div className="mt-8 space-y-3 max-w-3xl">
            {t.faq.map(([q,a],n)=>(
              <details key={q} className={`rise d${(n%6)+1} rounded-2xl ${card} px-5 sm:px-6`}>
                <summary className="flex items-center justify-between gap-4 py-5 font-bold text-lg">
                  {q}<span className="chev shrink-0 text-stone-400">▾</span>
                </summary>
                <p className={`pb-5 ${muted} leading-relaxed`}>{a}</p>
              </details>))}
          </div>
        </section>

        <section className="pb-20">
          <div className="rounded-[1.75rem] border-2 border-dashed border-green-300 dark:border-green-800
            bg-green-50 dark:bg-green-900/20 p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">{t.ctaH}</h2>
            <p className={`mt-3 text-lg ${muted} max-w-md mx-auto`}>{t.ctaP}</p>
            <div className="mt-7 max-w-sm mx-auto"><Button full /></div>
          </div>
        </section>
      </div>

      <footer className="border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 text-sm text-stone-500
          flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div>
            <div className="font-black text-stone-900 dark:text-stone-100 text-base">🌿 Crop Doctor</div>
            <div className="mt-1">{t.footA}</div>
          </div>
          <div className="sm:text-right">
            <div>{t.footB}</div>
            <div className="mt-1">Built for PromptWars × Quad Patna.</div>
          </div>
        </div>
      </footer>
    </main>
  );
}

function fmtG(g) {
  return g >= 1000 ? `${(g / 1000).toFixed(g % 1000 === 0 ? 0 : 1)} kg` : `${Math.round(g)} g`;
}

function Meter({ label, value, width, color }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-green-300">{label}</span>
        <span className="capitalize font-black">{value}</span>
      </div>
      <div className="h-2.5 rounded-full bg-white/20 overflow-hidden">
        <div className={`h-full rounded-full grow ${color}`} style={{ width }} />
      </div>
    </div>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex gap-4 p-5 sm:p-6 hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors duration-200">
      <span className="text-2xl shrink-0">{icon}</span>
      <div>
        <div className="text-xs uppercase tracking-widest text-stone-400 font-black">{label}</div>
        <div className="text-lg mt-1 leading-relaxed">{value}</div>
      </div>
    </div>
  );
}

function Banner({ tone, children, flush }) {
  const tn = {
    red: "bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-900 dark:text-red-200",
    amber: "bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200",
  }[tone];
  return <div className={`rise rounded-3xl border-2 p-5 sm:p-6 text-lg leading-relaxed ${tn} ${flush?"":"max-w-3xl"}`}>{children}</div>;
}