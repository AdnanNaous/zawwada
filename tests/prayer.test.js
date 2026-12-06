/* اختبار دقة مواقيت الصلاة — بلا أي مكتبة خارجية.
   بنحمّل src/js/prayer.js كما هو، وبنقارنه بحساب مستقل لموقع الشمس بخوارزمية NOAA
   (معادلات Meeus عالية الدقة) بنفس زوايا كل طريقة. الفرق المسموح دقيقة (التقريب لأقرب دقيقة بالطرفين).
   وبنفحص: ترتيب الأوقات، خطوط العرض العالية (الشمس ما بتنزل للزاوية بالصيف)، والتوقيت الصيفي.
   تشغيل: node tests/prayer.test.js */
'use strict';
const vm = require('vm'), fs = require('fs'), path = require('path');
const SRC = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', 'prayer.js'), 'utf8');

/* تحميل حساب التطبيق نفسه */
function loadApp(G) {
  const ZW = new Map();
  const ctx = { Intl, Date, Math, console, setInterval: () => 0, navigator: { language: 'ar' },
    zwDF: (l, o) => { const k = l + JSON.stringify(o || 0); if (!ZW.has(k)) ZW.set(k, new Intl.DateTimeFormat(l, o)); return ZW.get(k); },
    G };
  vm.createContext(ctx);
  vm.runInContext(SRC + '\n;this.__p={prayers,setCity,METHODS,CITIES,CTRY,tzOff};', ctx);
  return ctx.__p;
}

/* ---------- المرجع المستقل: NOAA ---------- */
const R = Math.PI / 180, sin = x => Math.sin(x * R), cos = x => Math.cos(x * R), tan = x => Math.tan(x * R);
const asinD = x => Math.asin(x) / R, acosD = x => Math.acos(x) / R, atanD = x => Math.atan(x) / R;
function sunAt(jd) {
  const jc = (jd - 2451545) / 36525;
  const L0 = ((280.46646 + jc * (36000.76983 + jc * 0.0003032)) % 360 + 360) % 360;
  const M = 357.52911 + jc * (35999.05029 - 0.0001537 * jc);
  const e = 0.016708634 - jc * (0.000042037 + 0.0000001267 * jc);
  const C = sin(M) * (1.914602 - jc * (0.004817 + 0.000014 * jc)) + sin(2 * M) * (0.019993 - 0.000101 * jc) + sin(3 * M) * 0.000289;
  const om = 125.04 - 1934.136 * jc, app = L0 + C - 0.00569 - 0.00478 * sin(om);
  const obl = 23 + (26 + (21.448 - jc * (46.815 + jc * (0.00059 - jc * 0.001813))) / 60) / 60 + 0.00256 * cos(om);
  const dec = asinD(sin(obl) * sin(app)), y = tan(obl / 2) ** 2;
  const eqt = 4 * (y * sin(2 * L0) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L0) - 0.5 * y * y * sin(4 * L0) - 1.25 * e * e * sin(2 * M)) / R;
  return { dec, eqt };
}
const jdUTC = (y, m, d, min) => Date.UTC(y, m - 1, d) / 864e5 + 2440587.5 + min / 1440;
/* وقت (دقائق UTC) لارتفاع شمس معيّن؛ before=قبل الظهر. بيرجع NaN إذا الشمس ما بتوصل */
function eventUTC(y, m, d, lat, lng, altFn, before) {
  let t = before ? 360 : 1080;
  for (let i = 0; i < 6; i++) {
    const s = sunAt(jdUTC(y, m, d, t)), noon = 720 - 4 * lng - s.eqt, alt = altFn(s.dec);
    const x = (sin(alt) - sin(lat) * sin(s.dec)) / (cos(lat) * cos(s.dec));
    if (x < -1 || x > 1) return NaN;
    t = noon + (before ? -1 : 1) * 4 * acosD(x);
  }
  return t;
}
function noonUTC(y, m, d, lng) { let t = 720; for (let i = 0; i < 4; i++) t = 720 - 4 * lng - sunAt(jdUTC(y, m, d, t)).eqt; return t; }
function reference(P, key, date, mkey, hanafi) {
  const c = P.CITIES[key], lat = c[1], lng = c[2], M = P.METHODS[mkey];
  const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate(), off = P.tzOff(c[3], date) * 60;
  const L = t => Math.round(t + off);
  const asrAlt = dec => atanD(1 / ((hanafi ? 2 : 1) + tan(Math.abs(lat - dec))));
  const o = {
    fajr: L(eventUTC(y, m, d, lat, lng, () => -M.f, true)),
    sunrise: L(eventUTC(y, m, d, lat, lng, () => -0.833, true)),
    dhuhr: L(noonUTC(y, m, d, lng)),
    asr: L(eventUTC(y, m, d, lat, lng, asrAlt, false)),
    maghrib: L(eventUTC(y, m, d, lat, lng, () => -0.833, false)),
  };
  o.isha = M.im ? null : L(eventUTC(y, m, d, lat, lng, () => -M.i, false));
  return o;
}

/* ---------- الحالات ---------- */
const CITY_KEYS = ['mak', 'ruh', 'dxb', 'doh', 'mct', 'dam', 'amm', 'cai', 'tun', 'alg', 'rba', 'ist', 'lon', 'nyc', 'yyz', 'khi', 'jkt', 'kul', 'syd', 'sto', 'osl', 'hel'];
const DATES = [];
for (let mo = 0; mo < 12; mo++) DATES.push(new Date(2026, mo, 15));
/* أيام تغيير التوقيت الصيفي (أوروبا وأمريكا وأستراليا) وأطول وأقصر يوم */
DATES.push(new Date(2026, 2, 8), new Date(2026, 2, 29), new Date(2026, 9, 25), new Date(2026, 10, 1), new Date(2026, 3, 5), new Date(2026, 5, 21), new Date(2026, 11, 21));
const NAMES = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
const hhmm = v => v == null || isNaN(v) ? '—' : String(Math.floor(((v % 1440) + 1440) % 1440 / 60)).padStart(2, '0') + ':' + String(((v % 60) + 60) % 60).padStart(2, '0');

let fails = 0, checks = 0, maxDiff = 0;
const fail = msg => { fails++; if (fails <= 40) console.log('  ✗ ' + msg); };

for (const hanafi of [false, true]) {
  for (const mkey of ['auto', 'mwl', 'egy', 'isna', 'kar', 'uaq']) {
    for (const key of CITY_KEYS) {
      const G = { asr: hanafi ? 2 : 1 }; if (mkey !== 'auto') G.method = mkey;
      const P = loadApp(G); P.setCity(key);
      const mk = mkey === 'auto' ? ((P.CTRY[P.CITIES[key][4]] || [])[2] || 'mwl') : mkey, M = P.METHODS[mk];
      const lat = Math.abs(P.CITIES[key][1]);
      for (const d of DATES) {
        const a = P.prayers(d), r = reference(P, key, d, mk, hanafi), tag = `${key} ${mk}${hanafi ? ' حنفي' : ''} ${d.toISOString().slice(0, 10)}`;
        /* 1) كل وقت رقم صحيح ومنطقي */
        for (const n of NAMES) if (!Number.isFinite(a[n])) fail(`${tag}: ${n} مش رقم (${a[n]})`);
        /* 2) الترتيب */
        for (let i = 1; i < NAMES.length; i++) { checks++; if (!(a[NAMES[i]] > a[NAMES[i - 1]])) fail(`${tag}: ${NAMES[i]} ${hhmm(a[NAMES[i]])} مش بعد ${NAMES[i - 1]} ${hhmm(a[NAMES[i - 1]])}`); }
        /* 3) المقارنة مع المرجع (لما الشمس بتوصل للزاوية) */
        for (const n of NAMES) {
          if (r[n] == null) continue;
          if (isNaN(r[n])) { /* خطوط عرض عالية: لازم التطبيق يعطي قيمة معقولة بين الغروب والشروق */
            if (n === 'fajr' && !(a.fajr < a.sunrise && a.fajr > a.sunrise - 6 * 60)) fail(`${tag}: فجر العرض العالي غير معقول ${hhmm(a.fajr)}`);
            if (n === 'isha' && !(a.isha > a.maghrib && a.isha < a.maghrib + 6 * 60)) fail(`${tag}: عشاء العرض العالي غير معقول ${hhmm(a.isha)}`);
            continue;
          }
          /* قاعدة الليل للعرض العالي بتسبق الزاوية أحياناً بالصيف — هاد مقصود، منفحصه بس بحدود الليل */
          const night = 1440 - (a.maghrib - a.sunrise);
          if (n === 'fajr' && a.sunrise - r.fajr > night * M.f / 60 + 1) continue;
          if (n === 'isha' && M.i && r.isha - a.maghrib > night * M.i / 60 + 1) continue;
          checks++;
          const diff = Math.abs(a[n] - r[n]); maxDiff = Math.max(maxDiff, diff);
          if (diff > 1) fail(`${tag}: ${n} التطبيق ${hhmm(a[n])} المرجع ${hhmm(r[n])} (فرق ${diff} د)`);
        }
        /* 4) أم القرى: العشاء بعد المغرب بـ 90 دقيقة (120 برمضان) */
        if (M.im) { checks++; const want = a.ram && M.ram ? M.ram : M.im; if (a.isha - a.maghrib !== want) fail(`${tag}: العشاء بعد المغرب بـ ${a.isha - a.maghrib} بدل ${want}`); }
      }
    }
  }
}
/* زوايا الطرق المعتمدة مثبّتة هون بشكل مستقل عن جدول التطبيق — أي تعديل عليها لازم يكون مقصود ومراجَع.
   (الفجر بالدرجات، والعشاء بالدرجات أو im = دقائق بعد المغرب). المصادر: الجهات نفسها كما توثّقها حاسبات المواقيت المعروفة.
   الطرق غير المذكورة هون (syr, jor, omn, tun, alg) ما لقينا لها توثيق نتأكد منه، فما منثبّتها. */
const OFFICIAL = { uaq: { f: 18.5, im: 90, ram: 120 }, egy: { f: 19.5, i: 17.5 }, mwl: { f: 18, i: 17 }, isna: { f: 15, i: 15 },
  kar: { f: 18, i: 18 }, sea: { f: 20, i: 18 }, uae: { f: 18.2, i: 18.2 }, kwt: { f: 18, i: 17.5 }, qat: { f: 18, im: 90 },
  tur: { f: 18, i: 17 }, mar: { f: 19, i: 17 } };
{ const P = loadApp({}); for (const [k, o] of Object.entries(OFFICIAL)) for (const [f, v] of Object.entries(o)) { checks++; const got = (P.METHODS[k] || {})[f]; if (got !== v) fail(`طريقة ${k}: ${f}=${got} والمعتمد ${v}`); } }
/* رمضان 1448 (تقريباً شباط 2027): أم القرى لازم تعطي 120 دقيقة */
{ const P = loadApp({ method: 'uaq' }); P.setCity('mak'); const d = new Date(2027, 1, 20), a = P.prayers(d); checks++;
  if (!a.ram || a.isha - a.maghrib !== 120) fail(`رمضان: العشاء بعد المغرب بـ ${a.isha - a.maghrib} (ram=${a.ram})`); }

console.log(`مواقيت الصلاة: ${checks} فحص، أكبر فرق عن المرجع ${maxDiff} دقيقة، ${fails} فشل`);
process.exit(fails ? 1 : 0);
