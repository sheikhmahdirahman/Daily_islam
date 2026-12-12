"use strict";

const $ = (id) => document.getElementById(id);

const regions = {
  sylhet: {
    city: "Sylhet",
    lat: 24.8949,
    lon: 91.8687,
    tz: "Asia/Dhaka",
    en: "Sylhet, Bangladesh",
    bn: "সিলেট, বাংলাদেশ",
  },
  dhaka: {
    city: "Dhaka",
    lat: 23.8103,
    lon: 90.4125,
    tz: "Asia/Dhaka",
    en: "Dhaka, Bangladesh",
    bn: "ঢাকা, বাংলাদেশ",
  },
  newyork: {
    city: "New York",
    lat: 40.7128,
    lon: -74.006,
    tz: "America/New_York",
    en: "New York, USA",
    bn: "নিউইয়র্ক, যুক্তরাষ্ট্র",
  },
};

const translations = {
  en: {
    home: "Home",
    prayer: "Prayer",
    quran: "Quran",
    hadith: "Hadith",
    duas: "Duas",
    tasbih: "Tasbih",
    welcome: "Assalamu Alaikum",
    welcomeSub: "Welcome to Daily Islam",
    forbidden: "Forbidden prayer times",
    prayerTitle: "Prayer Times",
    prayerDesc: "Prayer timetable for your selected region.",
    method: "Calculation method",
    school: "Asr school",
    refresh: "Refresh prayer times",
    forbiddenNote:
      "These are general informational guidelines, not a personal fatwa. Confirm local details with a qualified scholar.",
    quranTitle: "Read the Holy Quran",
    quranDesc:
      "Choose a Surah and read Arabic with Bangla or English translation.",
    selectSurah: "Select Surah",
    translation: "Translation language",
    load: "Load Surah",
    quranNote:
      "Translations are interpretations of the meaning, not replacements for the Arabic Quran.",
    hadithTitle: "Hadith",
    duaTitle: "Daily Duas",
    tasbihTitle: "Digital Tasbih",
    chooseDhikr: "Choose Dhikr",
    countLabel: "COUNT",
    decrease: "Decrease",
    reset: "Reset",
    targetProgress: "Target & Progress",
    target: "Target",
    custom: "Custom",
    setTarget: "Set target",
    progress: "Progress",
    remaining: "Remaining",
    history: "Session history",
    clearHistory: "Clear history",
    previous: "Previous",
    next: "Next",
    loading: "Loading...",
    failedPrayer:
      "Could not load prayer times. Check your internet connection and retry.",
    failedQuran:
      "Could not load this Surah. Check your internet connection and retry.",
    nextPrayer: "Next prayer",
    sunrise: "Sunrise",
    fajrEnd: "Fajr prayer time ends",
    afterSunrise: "After sunrise",
    zawal: "Midday / Zawal",
    afterAsr: "After Asr prayer",
    sunset: "Sunset",
    noZawal:
      "Exact local zawal time is not provided by this calculation. Please confirm it with your local mosque.",
    afterAsrInfo:
      "The restriction refers to after the Asr prayer has been performed, not simply the Asr adhan time.",
    sunriseInfo:
      "Avoid prayer during sunrise and until the sun has risen sufficiently. A commonly used precaution is approximately 15 minutes after sunrise; local guidance may vary.",
    fajrInfo:
      "Avoid voluntary prayer after Fajr until sunrise, subject to the rulings for specific prayers.",
    sunsetInfo:
      "Avoid prayer while the sun is setting until it has completely set.",
    noHistory: "No completed sessions yet.",
    start: "Start your Dhikr.",
    complete: "Alhamdulillah! Target completed.",
    invalid: "Enter a target between 1 and 100000.",
    clearConfirm: "Clear all Tasbih history?",
    networkNote:
      "Prayer times are calculated estimates. Confirm with your local mosque.",
  },
  bn: {
    home: "হোম",
    prayer: "নামাজ",
    quran: "কুরআন",
    hadith: "হাদিস",
    duas: "দোয়া",
    tasbih: "তাসবিহ",
    welcome: "আসসালামু আলাইকুম",
    welcomeSub: "ডেইলি ইসলামে আপনাকে স্বাগতম",
    forbidden: "নামাজের নিষিদ্ধ সময়",
    prayerTitle: "নামাজের সময়সূচি",
    prayerDesc: "আপনার নির্বাচিত এলাকার নামাজের সময়সূচি।",
    method: "গণনা পদ্ধতি",
    school: "আসরের মাজহাব",
    refresh: "নামাজের সময় আপডেট",
    forbiddenNote:
      "এগুলো সাধারণ তথ্যভিত্তিক নির্দেশনা, ব্যক্তিগত ফতোয়া নয়। স্থানীয় সঠিক তথ্যের জন্য যোগ্য আলেমের পরামর্শ নিন।",
    quranTitle: "পবিত্র কুরআন পড়ুন",
    quranDesc: "সূরা নির্বাচন করে আরবি এবং বাংলা অথবা ইংরেজি অনুবাদ পড়ুন।",
    selectSurah: "সূরা নির্বাচন",
    translation: "অনুবাদের ভাষা",
    load: "সূরা দেখুন",
    quranNote:
      "অনুবাদ মূল আরবি কুরআনের অর্থের ব্যাখ্যা; এটি আরবি কুরআনের বিকল্প নয়।",
    hadithTitle: "হাদিস",
    duaTitle: "দৈনিক দোয়া",
    tasbihTitle: "ডিজিটাল তাসবিহ",
    chooseDhikr: "জিকির নির্বাচন করুন",
    countLabel: "গণনা",
    decrease: "কমান",
    reset: "রিসেট",
    targetProgress: "লক্ষ্য ও অগ্রগতি",
    target: "লক্ষ্য",
    custom: "নিজের লক্ষ্য",
    setTarget: "লক্ষ্য নির্ধারণ",
    progress: "অগ্রগতি",
    remaining: "বাকি",
    history: "সেশনের ইতিহাস",
    clearHistory: "ইতিহাস মুছুন",
    previous: "আগেরটি",
    next: "পরবর্তী",
    loading: "লোড হচ্ছে...",
    failedPrayer:
      "নামাজের সময় লোড হয়নি। ইন্টারনেট পরীক্ষা করে আবার চেষ্টা করুন।",
    failedQuran: "সূরা লোড হয়নি। ইন্টারনেট পরীক্ষা করে আবার চেষ্টা করুন।",
    nextPrayer: "পরবর্তী নামাজ",
    sunrise: "সূর্যোদয়",
    fajrEnd: "ফজরের নামাজের সময় শেষ",
    afterSunrise: "সূর্যোদয়ের পর",
    zawal: "মধ্যাহ্ন / জাওয়াল",
    afterAsr: "আসরের নামাজ আদায়ের পর",
    sunset: "সূর্যাস্ত",
    noZawal:
      "এই হিসাব থেকে স্থানীয় জাওয়ালের সঠিক সময় পাওয়া যায়নি। স্থানীয় মসজিদ থেকে নিশ্চিত করুন।",
    afterAsrInfo:
      "এখানে আসরের নামাজ আদায়ের পরের সময় বোঝানো হয়েছে; শুধু আসরের আজানের সময় নয়।",
    sunriseInfo:
      "সূর্যোদয়ের সময় এবং সূর্য যথেষ্ট ওপরে ওঠা পর্যন্ত নামাজ থেকে বিরত থাকুন। প্রচলিত সতর্কতামূলক হিসাব প্রায় ১৫ মিনিট; স্থানীয় নির্দেশনা ভিন্ন হতে পারে।",
    fajrInfo:
      "ফজরের পর সূর্যোদয় পর্যন্ত নফল নামাজ থেকে বিরত থাকুন; নির্দিষ্ট কারণের নামাজের বিধান আলাদা হতে পারে।",
    sunsetInfo:
      "সূর্য অস্ত যাওয়ার সময় থেকে সম্পূর্ণ অস্ত যাওয়া পর্যন্ত নামাজ থেকে বিরত থাকুন।",
    noHistory: "এখনো কোনো সেশন সম্পন্ন হয়নি।",
    start: "জিকির শুরু করুন।",
    complete: "আলহামদুলিল্লাহ! লক্ষ্য পূরণ হয়েছে।",
    invalid: "১ থেকে ১০০০০০-এর মধ্যে লক্ষ্য লিখুন।",
    clearConfirm: "তাসবিহের সব ইতিহাস মুছে ফেলবেন?",
    networkNote:
      "নামাজের সময় গণনাভিত্তিক আনুমানিক সময়। স্থানীয় মসজিদ থেকে নিশ্চিত করুন।",
  },
};

const surahs = [
  [1, "Al-Fatihah", "আল-ফাতিহা"],
  [73, "Al-Muzzammil", "আল-মুযযাম্মিল"],
  [67, "Al-Mulk", "আল-মুলক"],
  [62, "Al-Jumu'ah", "আল-জুমুআহ"],
  [93, "Ad-Duha", "আদ-দুহা"],
  [94, "Ash-Sharh", "আশ-শারহ"],
  [95, "At-Tin", "আত-তীন"],
  [97, "Al-Qadr", "আল-কদর"],
  [103, "Al-Asr", "আল-আসর"],
  [105, "Al-Fil", "আল-ফীল"],
  [106, "Quraysh", "কুরাইশ"],
  [107, "Al-Ma'un", "আল-মাউন"],
  [108, "Al-Kawthar", "আল-কাওসার"],
  [109, "Al-Kafirun", "আল-কাফিরুন"],
  [110, "An-Nasr", "আন-নাসর"],
  [111, "Al-Masad", "আল-মাসাদ"],
  [112, "Al-Ikhlas", "আল-ইখলাস"],
  [113, "Al-Falaq", "আল-ফালাক"],
  [114, "An-Nas", "আন-নাস"],
  [2, "Al-Baqarah (last two ayahs)", "আল-বাকারা (শেষ দুই আয়াত)"],
];

const hadiths = [
  {
    title: "Actions are judged by intentions",
    ar: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    bn: "নিশ্চয়ই সকল কাজ নিয়তের উপর নির্ভরশীল।",
    en: "Actions are judged by intentions.",
    ref: "Sahih al-Bukhari 1; Sahih Muslim 1907",
  },
  {
    title: "Speak good or remain silent",
    ar: "فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    bn: "যে আল্লাহ ও আখিরাতে বিশ্বাস করে, সে যেন ভালো কথা বলে অথবা নীরব থাকে।",
    en: "Whoever believes in Allah and the Last Day should speak good or remain silent.",
    ref: "Sahih al-Bukhari 6018; Sahih Muslim 47",
  },
];

const duas = [
  {
    title: "Goodness in both worlds",
    ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    bn: "হে আমাদের রব! আমাদের দুনিয়া ও আখিরাতে কল্যাণ দিন এবং জাহান্নামের শাস্তি থেকে রক্ষা করুন।",
    en: "Our Lord, grant us good in this world and the Hereafter, and protect us from the punishment of the Fire.",
    ref: "Al-Quran 2:201",
  },
  {
    title: "Dua for knowledge",
    ar: "رَبِّ زِدْنِي عِلْمًا",
    bn: "হে আমার রব! আমার জ্ঞান বৃদ্ধি করুন।",
    en: "My Lord, increase me in knowledge.",
    ref: "Al-Quran 20:114",
  },
];

const dhikr = {
  subhan: "سُبْحَانَ اللَّهِ",
  hamd: "الْحَمْدُ لِلَّهِ",
  akbar: "اللَّهُ أَكْبَرُ",
  istighfar: "أَسْتَغْفِرُ اللَّهَ",
  tahlil: "لَا إِلَٰهَ إِلَّا اللَّهُ",
  durood: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
};

let lang = "en";
let region = "sylhet";
let prayerData = null;
let count = 0;
let target = 33;
let hadithIndex = 0;
let duaIndex = 0;
let quranRequest = 0;

let history = [];

try {
  history = JSON.parse(localStorage.getItem("dailyIslamHistory") || "[]");
  if (!Array.isArray(history)) history = [];
} catch {
  history = [];
}

function tr(key) {
  return translations[lang][key] || translations.en[key] || key;
}

function toast(message) {
  $("toast").textContent = message;
  $("toast").style.display = "block";
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => {
    $("toast").style.display = "none";
  }, 2500);
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

function go(page) {
  document.querySelectorAll(".page").forEach((element) => {
    element.classList.toggle("active", element.id === "page-" + page);
  });

  document.querySelectorAll("[data-page]").forEach((element) => {
    element.classList.toggle("active", element.dataset.page === page);
  });

  $("nav").classList.remove("open");

  if (page === "quran" && !$("ayahs").children.length) {
    loadSurah();
  }

  if (page === "prayer" && !prayerData) {
    loadPrayer();
  }
}

document.querySelectorAll("[data-page]").forEach((button) => {
  button.addEventListener("click", () => go(button.dataset.page));
});

$("menu").addEventListener("click", () => {
  $("nav").classList.toggle("open");
});

$("theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark") ? "dark" : "light";

  localStorage.setItem("dailyIslamTheme", theme);
  $("theme").textContent = theme === "dark" ? "☀" : "☾";
});

if (localStorage.getItem("dailyIslamTheme") === "dark") {
  document.body.classList.add("dark");
  $("theme").textContent = "☀";
}

function updateLanguage() {
  lang = $("language").value;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i]").forEach((element) => {
    const key = element.dataset.i;
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  $("surah").innerHTML = surahs
    .map((surah) => {
      const name = lang === "bn" ? surah[2] : surah[1];
      return `<option value="${surah[0]}">${escapeHTML(name)}</option>`;
    })
    .join("");

  $("transLang").value = lang;

  renderHadith();
  renderDua();
  renderHistory();
  updateClock();

  if (prayerData) {
    renderPrayer(prayerData);
  }

  if ($("page-quran").classList.contains("active")) {
    loadSurah();
  }
}

$("language").addEventListener("change", updateLanguage);

$("region").addEventListener("change", () => {
  region = $("region").value;
  prayerData = null;
  updateClock();
  loadPrayer();
});

function getLocalDate() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: regions[region].tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const result = {};

  parts.forEach((part) => {
    result[part.type] = part.value;
  });

  return `${result.year}-${result.month}-${result.day}`;
}

function updateClock() {
  const selected = regions[region];
  const now = new Date();

  $("clock").textContent = new Intl.DateTimeFormat(
    lang === "bn" ? "bn-BD" : "en-US",
    {
      timeZone: selected.tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    },
  ).format(now);

  $("date").textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: selected.tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);

  $("datebn").textContent = new Intl.DateTimeFormat("bn-BD", {
    timeZone: selected.tz,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);

  try {
    $("hijri").textContent =
      "☾ " +
      new Intl.DateTimeFormat(
        lang === "bn" ? "bn-BD" : "en-US-u-ca-islamic-umalqura",
        {
          timeZone: selected.tz,
          calendar: "islamic-umalqura",
          day: "numeric",
          month: "long",
          year: "numeric",
        },
      ).format(now);
  } catch {
    $("hijri").textContent = "";
  }

  $("regionLabel").textContent = lang === "bn" ? selected.bn : selected.en;
}

function cleanTime(value) {
  return String(value || "").split(" ")[0];
}

function timeToDate(time, dateString = getLocalDate()) {
  const [year, month, day] = dateString.split("-").map(Number);
  const [hour, minute] = cleanTime(time).split(":").map(Number);

  const utcNoon = new Date(Date.UTC(year, month - 1, day, 12));

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: regions[region].tz,
    timeZoneName: "longOffset",
  }).formatToParts(utcNoon);

  const zone =
    parts.find((part) => part.type === "timeZoneName")?.value || "GMT+00:00";
  const match = zone.match(/GMT([+-])(\d{2}):?(\d{2})/);

  let offsetMinutes = 0;

  if (match) {
    offsetMinutes =
      (Number(match[2]) * 60 + Number(match[3])) * (match[1] === "-" ? -1 : 1);
  }

  return new Date(
    Date.UTC(year, month - 1, day, hour, minute) - offsetMinutes * 60000,
  );
}

async function loadPrayer() {
  const selected = regions[region];

  $("prayerStatus").textContent = tr("loading");
  $("prayerGrid").innerHTML = "";

  try {
    const date = getLocalDate().split("-").reverse().join("-");

    const url = new URL(`https://api.aladhan.com/v1/timings/${date}`);

    url.searchParams.set("latitude", selected.lat);
    url.searchParams.set("longitude", selected.lon);
    url.searchParams.set("method", $("method").value);
    url.searchParams.set("school", $("school").value);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Prayer API request failed");
    }

    const result = await response.json();

    if (result.code !== 200 || !result.data?.timings) {
      throw new Error("Invalid prayer API response");
    }

    if (region !== $("region").value) return;

    prayerData = result.data;
    renderPrayer(prayerData);

    $("prayerStatus").textContent =
      "AlAdhan API · " + result.data.meta.timezone;
  } catch (error) {
    $("prayerStatus").textContent = tr("failedPrayer");
    $("homeForbidden").textContent = tr("failedPrayer");
    $("nextPrayer").textContent = tr("failedPrayer");
  }
}

const prayerNames = [
  ["Fajr", "ফজর"],
  ["Sunrise", "সূর্যোদয়"],
  ["Dhuhr", "যোহর"],
  ["Asr", "আসর"],
  ["Maghrib", "মাগরিব"],
  ["Isha", "ইশা"],
];

function formatTime(value) {
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
    timeZone: regions[region].tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(timeToDate(value));
}

function renderForbidden(timings) {
  const sunrise = cleanTime(timings.Sunrise);
  const sunset = cleanTime(timings.Maghrib);

  const sunriseDate = timeToDate(sunrise);
  const afterSunriseDate = new Date(sunriseDate.getTime() + 15 * 60000);

  const sunriseEnd = new Intl.DateTimeFormat(
    lang === "bn" ? "bn-BD" : "en-US",
    {
      timeZone: regions[region].tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    },
  ).format(afterSunriseDate);

  return `
    <p><strong>${tr("fajrEnd")}</strong> — ${tr("fajrInfo")}</p>
    <p><strong>${tr("sunrise")}: ${formatTime(sunrise)}</strong> — ${tr("sunriseInfo")}</p>
    <p><strong>${tr("afterSunrise")}: ${sunriseEnd}</strong> — ${lang === "bn" ? "এটি আনুমানিক সতর্কতামূলক সময়; নির্দিষ্ট শরয়ি সীমা হিসেবে নেবেন না।" : "This is an approximate precaution, not an exact legal boundary."}</p>
    <p><strong>${tr("zawal")}</strong> — ${tr("noZawal")}</p>
    <p><strong>${tr("afterAsr")}</strong> — ${tr("afterAsrInfo")}</p>
    <p><strong>${tr("sunset")}: ${formatTime(sunset)}</strong> — ${tr("sunsetInfo")}</p>
  `;
}

function renderPrayer(data) {
  const timings = data.timings;
  const selected = regions[region];

  $("prayerLocation").textContent = lang === "bn" ? selected.bn : selected.en;
  $("prayerDate").textContent =
    data.date.readable + " · " + data.date.hijri.date;

  $("prayerGrid").innerHTML = prayerNames
    .map(
      ([english, bangla]) => `
    <div class="tile">
      <small>${lang === "bn" ? bangla : english}</small>
      <strong>${formatTime(timings[english])}</strong>
    </div>
  `,
    )
    .join("");

  $("homeForbidden").innerHTML = renderForbidden(timings);
  $("prayerForbidden").innerHTML = renderForbidden(timings);

  updateNextPrayer(timings);
}

function updateNextPrayer(timings) {
  const names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const now = new Date();

  let next = names
    .map((name) => ({
      name,
      date: timeToDate(timings[name]),
    }))
    .find((item) => item.date > now);

  if (!next) {
    const tomorrow = new Date(timeToDate(timings.Fajr).getTime() + 86400000);

    next = {
      name: "Fajr",
      date: tomorrow,
    };
  }

  const banglaNames = {
    Fajr: "ফজর",
    Dhuhr: "যোহর",
    Asr: "আসর",
    Maghrib: "মাগরিব",
    Isha: "ইশা",
  };

  const name = lang === "bn" ? banglaNames[next.name] : next.name;

  const time = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
    timeZone: regions[region].tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(next.date);

  $("nextPrayer").textContent = `${tr("nextPrayer")}: ${name} · ${time}`;
}

$("refresh").addEventListener("click", loadPrayer);

$("method").addEventListener("change", () => {
  prayerData = null;
  loadPrayer();
});

$("school").addEventListener("change", () => {
  prayerData = null;
  loadPrayer();
});

async function loadSurah() {
  const requestNumber = ++quranRequest;
  const id = Number($("surah").value || 1);
  const edition = $("transLang").value === "bn" ? "bn.bengali" : "en.sahih";

  $("quranStatus").textContent = tr("loading");
  $("ayahs").innerHTML = "";

  try {
    let arabicAyahs;
    let translatedAyahs;

    if (id === 2) {
      const [arabicResponse, translationResponse] = await Promise.all([
        fetch("https://api.alquran.cloud/v1/surah/2/quran-uthmani"),
        fetch(`https://api.alquran.cloud/v1/surah/2/${edition}`),
      ]);

      if (!arabicResponse.ok || !translationResponse.ok) {
        throw new Error("Quran API request failed");
      }

      const arabicResult = await arabicResponse.json();
      const translationResult = await translationResponse.json();

      if (arabicResult.code !== 200 || translationResult.code !== 200) {
        throw new Error("Invalid Quran API response");
      }

      arabicAyahs = arabicResult.data.ayahs.slice(-2);
      translatedAyahs = translationResult.data.ayahs.slice(-2);
    } else {
      const response = await fetch(
        `https://api.alquran.cloud/v1/surah/${id}/editions/quran-uthmani,${edition}`,
      );

      if (!response.ok) {
        throw new Error("Quran API request failed");
      }

      const result = await response.json();

      if (
        result.code !== 200 ||
        !Array.isArray(result.data) ||
        result.data.length < 2
      ) {
        throw new Error("Invalid Quran API response");
      }

      arabicAyahs = result.data[0].ayahs;
      translatedAyahs = result.data[1].ayahs;
    }

    if (requestNumber !== quranRequest) return;

    if (arabicAyahs.length !== translatedAyahs.length) {
      throw new Error("Ayah count mismatch");
    }

    const selectedSurah = surahs.find((surah) => surah[0] === id);

    $("surahName").textContent =
      lang === "bn" ? selectedSurah[2] : selectedSurah[1];

    $("ayahs").innerHTML = arabicAyahs
      .map(
        (ayah, index) => `
      <article class="ayah">
        <span class="ayah-num">${ayah.numberInSurah}</span>
        <div class="ayah-ar">${escapeHTML(ayah.text)}</div>
        <p class="ayah-trans ${$("transLang").value === "bn" ? "bn" : ""}">
          ${escapeHTML(translatedAyahs[index].text)}
        </p>
      </article>
    `,
      )
      .join("");

    $("quranStatus").textContent = "";
  } catch (error) {
    if (requestNumber === quranRequest) {
      $("quranStatus").textContent = tr("failedQuran");
    }
  }
}

$("loadSurah").addEventListener("click", loadSurah);
$("surah").addEventListener("change", loadSurah);
$("transLang").addEventListener("change", loadSurah);

function renderHadith() {
  const hadith = hadiths[hadithIndex];

  $("hadithTitleText").textContent = hadith.title;
  $("hadithAr").textContent = hadith.ar;
  $("hadithBn").textContent = hadith.bn;
  $("hadithEn").textContent = hadith.en;
  $("hadithRef").textContent = hadith.ref;
}

function renderDua() {
  const dua = duas[duaIndex];

  $("duaTitleText").textContent = dua.title;
  $("duaAr").textContent = dua.ar;
  $("duaBn").textContent = dua.bn;
  $("duaEn").textContent = dua.en;
  $("duaRef").textContent = dua.ref;
}

$("hadithPrev").addEventListener("click", () => {
  hadithIndex = (hadithIndex + hadiths.length - 1) % hadiths.length;
  renderHadith();
});

$("hadithNext").addEventListener("click", () => {
  hadithIndex = (hadithIndex + 1) % hadiths.length;
  renderHadith();
});

$("duaPrev").addEventListener("click", () => {
  duaIndex = (duaIndex + duas.length - 1) % duas.length;
  renderDua();
});

$("duaNext").addEventListener("click", () => {
  duaIndex = (duaIndex + 1) % duas.length;
  renderDua();
});

function saveHistory() {
  localStorage.setItem("dailyIslamHistory", JSON.stringify(history));
}

function renderHistory() {
  $("history").innerHTML = history.length
    ? history
        .slice(0, 15)
        .map(
          (item) => `
        <li>
          <span>${escapeHTML(item.name)}</span>
          <b>${Number(item.count)}</b>
        </li>
      `,
        )
        .join("")
    : `<li>${tr("noHistory")}</li>`;
}

function renderCount() {
  const percentage = Math.min(100, Math.round((count / target) * 100));

  $("count").textContent = count;
  $("remaining").textContent = Math.max(0, target - count);
  $("pct").textContent = percentage + "%";
  $("bar").style.width = percentage + "%";
  $("tasStatus").textContent = count >= target ? tr("complete") : tr("start");
}

$("add").addEventListener("click", () => {
  if (count >= target) {
    toast(tr("complete"));
    return;
  }

  count++;
  renderCount();

  if (count === target) {
    history.unshift({
      name: $("dhikr").selectedOptions[0].textContent,
      count,
      date: new Date().toISOString(),
    });

    history = history.slice(0, 30);
    saveHistory();
    renderHistory();
    toast(tr("complete"));
  }
});

$("minus").addEventListener("click", () => {
  count = Math.max(0, count - 1);
  renderCount();
});

$("reset").addEventListener("click", () => {
  count = 0;
  renderCount();
});

$("dhikr").addEventListener("change", () => {
  $("dhikrAr").textContent = dhikr[$("dhikr").value];
});

$("target").addEventListener("change", () => {
  $("customTarget").style.display =
    $("target").value === "custom" ? "block" : "none";
});

$("setTarget").addEventListener("click", () => {
  const value =
    $("target").value === "custom"
      ? Number($("customTarget").value)
      : Number($("target").value);

  if (!Number.isInteger(value) || value < 1 || value > 100000) {
    toast(tr("invalid"));
    return;
  }

  target = value;
  count = 0;
  renderCount();
});

$("clearHistory").addEventListener("click", () => {
  if (confirm(tr("clearConfirm"))) {
    history = [];
    localStorage.removeItem("dailyIslamHistory");
    renderHistory();
  }
});

function checkDateChange() {
  const currentDate = getLocalDate();

  if (currentDate !== lastPrayerDate) {
    lastPrayerDate = currentDate;
    loadPrayer();
  }
}

let lastPrayerDate = getLocalDate();

updateLanguage();
renderCount();
renderHistory();
updateClock();
loadPrayer();

setInterval(updateClock, 1000);
setInterval(checkDateChange, 60000);
