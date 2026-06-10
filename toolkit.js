/* =================================================================
   HIKER'S TOOLKIT
   Six tools: Sun & Moon · Pace (Naismith) · Compass · Unit converter
   · Hydration · SOS reference · Burmese phrasebook
   ================================================================= */

(function () {
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* ---------- Tab switching ---------- */
  function setupTabs() {
    $$(".tool-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        $$(".tool-tab").forEach(t => t.classList.remove("active"));
        $$(".tool-panel").forEach(p => p.classList.remove("active"));
        tab.classList.add("active");
        $("#tool-" + tab.dataset.tab).classList.add("active");
      });
    });
  }

  /* ---------- 1. SUN & MOON ---------- */
  function setupSun() {
    const sel = $("#sunPeak");
    if (!sel) return;

    function populatePeaks() {
      const lang = (typeof getLang === "function") ? getLang() : "en";
      sel.innerHTML = "";
      PEAKS.slice()
        .sort((a, b) => b.elev - a.elev)
        .forEach(p => {
          const opt = document.createElement("option");
          opt.value = p.name;
          const name = (typeof locField === "function") ? locField(p, "name") : p.name;
          opt.textContent = `⛰ ${name} (${p.elev.toLocaleString()} m)`;
          sel.appendChild(opt);
        });
    }
    populatePeaks();

    $("#sunDate").value = new Date().toISOString().slice(0, 10);

    function recompute() {
      const peak = PEAKS.find(p => p.name === sel.value) || PEAKS[0];
      const date = new Date($("#sunDate").value || new Date());
      const sun  = sunTimes(date, peak.lat, peak.lon);
      const moon = moonInfo(date);
      const dayLen = (sun.sunset - sun.sunrise) / 1000 / 3600;

      $("#sunResult").innerHTML = `
        <div class="sun-grid">
          <div><small>${tk("toolkit.sun.sunrise","Sunrise")}</small><strong>${fmt(sun.sunrise)}</strong></div>
          <div><small>${tk("toolkit.sun.sunset","Sunset")}</small><strong>${fmt(sun.sunset)}</strong></div>
          <div><small>${tk("toolkit.sun.daylight","Daylight")}</small><strong>${dayLen.toFixed(1)} h</strong></div>
          <div><small>${tk("toolkit.sun.civilDawn","Civil dawn")}</small><strong>${fmt(sun.civilDawn)}</strong></div>
          <div><small>${tk("toolkit.sun.civilDusk","Civil dusk")}</small><strong>${fmt(sun.civilDusk)}</strong></div>
          <div><small>${tk("toolkit.sun.solar_noon","Solar noon")}</small><strong>${fmt(sun.noon)}</strong></div>
          <div class="sun-golden">
            <small>${tk("toolkit.sun.golden","Golden hour")}</small>
            <strong>${fmt(new Date(sun.sunrise.getTime() - 30*60000))} – ${fmt(new Date(sun.sunrise.getTime() + 30*60000))}</strong>
            <span>·</span>
            <strong>${fmt(new Date(sun.sunset.getTime() - 30*60000))} – ${fmt(new Date(sun.sunset.getTime() + 30*60000))}</strong>
          </div>
          <div class="sun-moon">
            <small>${tk("toolkit.sun.moon","Moon")}</small>
            <strong>${moon.emoji} ${moon.phaseName}</strong>
            <span>${(moon.illumination * 100).toFixed(0)}% ${tk("toolkit.sun.illuminated","illuminated")}</span>
          </div>
        </div>`;
    }
    sel.addEventListener("change", recompute);
    $("#sunDate").addEventListener("change", recompute);

    // Re-render labels & list when language changes
    window.addEventListener("pom:lang", () => { populatePeaks(); recompute(); });
    recompute();
  }

  /* Format an instant in Myanmar Standard Time (UTC+6:30) — sun & moon
     times need to be shown for the peak's local time, not the viewer's. */
  function fmt(d) {
    if (!d || isNaN(d.getTime())) return "—";
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", hour12: false,
        timeZone: "Asia/Yangon",
      }).format(d);
    } catch {
      // Manual UTC+6:30 fallback if the runtime lacks the timezone
      const t = new Date(d.getTime() + (6.5 * 60 * 60 * 1000));
      const h = t.getUTCHours().toString().padStart(2, "0");
      const m = t.getUTCMinutes().toString().padStart(2, "0");
      return `${h}:${m}`;
    }
  }

  /* NOAA solar-position algorithm — sunrise / sunset / civil twilight / noon */
  function sunTimes(date, lat, lon) {
    const rad = Math.PI / 180, deg = 180 / Math.PI;
    function julianDay(d) {
      return d.getTime() / 86400000 + 2440587.5;
    }
    function solarMeanAnomaly(jd) { return rad * (357.5291 + 0.98560028 * (jd - 2451545)); }
    function eclipticLongitude(M) {
      const C = rad * (1.9148 * Math.sin(M) + 0.0200 * Math.sin(2*M) + 0.0003 * Math.sin(3*M));
      return M + C + rad * 102.9372 + Math.PI;
    }
    function declination(l) {
      return Math.asin(Math.sin(0) * Math.cos(rad * 23.4397) + Math.cos(0) * Math.sin(rad * 23.4397) * Math.sin(l));
    }
    function hourAngle(h, phi, d) {
      return Math.acos((Math.sin(rad * h) - Math.sin(phi) * Math.sin(d)) / (Math.cos(phi) * Math.cos(d)));
    }
    const noon = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0));
    const jd = julianDay(noon);
    const M = solarMeanAnomaly(jd);
    const L = eclipticLongitude(M);
    const dec = declination(L);
    const phi = rad * lat;
    const J2000 = jd - 2451545;

    function timeFromHourAngle(H, sign) {
      // approximate transit at solar noon for the longitude
      const transitJd = jd + (-lon / 360) + 0.0009;
      const offset = sign * H * deg / 360;
      return new Date((transitJd + offset - 2440587.5) * 86400000);
    }

    function timeAt(angleDeg) {
      try {
        const H = hourAngle(angleDeg, phi, dec);
        return {
          rise: timeFromHourAngle(H, -1),
          set:  timeFromHourAngle(H, +1),
        };
      } catch { return { rise: null, set: null }; }
    }

    const solar     = timeAt(-0.833);    // sunrise / sunset
    const civil     = timeAt(-6);        // civil twilight
    const noonLocal = timeFromHourAngle(0, 0);

    return {
      sunrise:   solar.rise,
      sunset:    solar.set,
      civilDawn: civil.rise,
      civilDusk: civil.set,
      noon:      noonLocal,
    };
  }

  /* Moon phase — fraction-of-cycle from a known new moon. */
  function moonInfo(date) {
    const synodic = 29.530588853;
    const knownNew = new Date(Date.UTC(2000, 0, 6, 18, 14));
    const days = (date - knownNew) / 86400000;
    const phase = ((days % synodic) + synodic) % synodic / synodic; // 0..1
    const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;

    let phaseName, emoji;
    if      (phase < 0.03 || phase > 0.97) { phaseName = tk("moon.new", "New moon");         emoji = "🌑"; }
    else if (phase < 0.22)                 { phaseName = tk("moon.waxcres", "Waxing crescent"); emoji = "🌒"; }
    else if (phase < 0.28)                 { phaseName = tk("moon.firstq", "First quarter");  emoji = "🌓"; }
    else if (phase < 0.47)                 { phaseName = tk("moon.waxgib", "Waxing gibbous"); emoji = "🌔"; }
    else if (phase < 0.53)                 { phaseName = tk("moon.full", "Full moon");        emoji = "🌕"; }
    else if (phase < 0.72)                 { phaseName = tk("moon.wangib", "Waning gibbous"); emoji = "🌖"; }
    else if (phase < 0.78)                 { phaseName = tk("moon.lastq", "Last quarter");    emoji = "🌗"; }
    else                                   { phaseName = tk("moon.wancres", "Waning crescent");emoji = "🌘"; }

    return { phase, illumination, phaseName, emoji };
  }

  /* ---------- 2. PACE (Naismith + Tranter fitness adjustment) ---------- */
  function setupPace() {
    const calc = () => {
      const dist  = +$("#paceDist").value  || 0;
      const gain  = +$("#paceGain").value  || 0;
      const speed = +$("#paceSpeed").value || 4;
      const fit   = +$("#paceFitness").value || 1;

      // Naismith: 1 h per 5 km + 1 h per 600 m gain.
      const naismithH = (dist / speed) + (gain / 600);
      const totalH = naismithH * fit;
      const totalMin = totalH * 60;

      const hh = Math.floor(totalMin / 60);
      const mm = Math.round(totalMin % 60);

      $("#paceResult").innerHTML = `
        <div class="pace-result-grid">
          <div><small>${tk("toolkit.pace.time","Total time")}</small><strong>${hh} h ${mm} min</strong></div>
          <div><small>${tk("toolkit.pace.flat","Flat portion")}</small><strong>${(dist / speed).toFixed(1)} h</strong></div>
          <div><small>${tk("toolkit.pace.climb","Climb portion")}</small><strong>${(gain / 600).toFixed(1)} h</strong></div>
          <div><small>${tk("toolkit.pace.avg","Avg pace")}</small><strong>${(dist / totalH).toFixed(1)} km/h</strong></div>
        </div>
        <p class="tool-note">${tk("toolkit.pace.note", "Add 30–60 min for breaks and photo stops. Subtract no time for descent — your knees will not thank you.")}</p>`;
    };
    ["paceDist", "paceGain", "paceSpeed", "paceFitness"].forEach(id => {
      $("#" + id).addEventListener("input", calc);
      $("#" + id).addEventListener("change", calc);
    });
    window.addEventListener("pom:lang", calc);
    calc();
  }

  /* ---------- 3. COMPASS ---------- */
  function setupCompass() {
    drawCompassMarks();
    const btn = $("#compassStart");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        // iOS 13+ requires explicit permission
        if (typeof DeviceOrientationEvent !== "undefined" &&
            typeof DeviceOrientationEvent.requestPermission === "function") {
          const p = await DeviceOrientationEvent.requestPermission();
          if (p !== "granted") throw new Error("permission denied");
        }
        if (!("DeviceOrientationEvent" in window)) throw new Error("no sensor");

        window.addEventListener("deviceorientationabsolute", handleOrient, true);
        window.addEventListener("deviceorientation", handleOrient, true);
        $("#compassUi").hidden = false;
        $("#compassError").hidden = true;
        btn.hidden = true;
      } catch (e) {
        $("#compassError").hidden = false;
        $("#compassError").textContent = tk("toolkit.compass.error",
          "Compass not available on this device. Open the page on a phone with magnetometer.");
      }
    });
  }
  function handleOrient(e) {
    // webkitCompassHeading: iOS; alpha: most others (need to invert)
    let heading = e.webkitCompassHeading;
    if (heading === undefined) {
      if (e.alpha === null) return;
      heading = 360 - e.alpha;
    }
    heading = ((heading % 360) + 360) % 360;
    $("#compassNeedle").style.transform = `rotate(${-heading}deg)`;
    $("#compassHeading").textContent = heading.toFixed(0);
    $("#compassCardinal").textContent = cardinalFor(heading);
  }
  function cardinalFor(deg) {
    const dirs = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
    return dirs[Math.round(deg / 22.5) % 16];
  }
  function drawCompassMarks() {
    const g = $("#compassMarks");
    if (!g) return;
    const ticks = [];
    for (let a = 0; a < 360; a += 30) {
      const rad = (a - 90) * Math.PI / 180;
      const r1 = 78, r2 = a % 90 === 0 ? 60 : 70;
      const x1 = Math.cos(rad) * r1, y1 = Math.sin(rad) * r1;
      const x2 = Math.cos(rad) * r2, y2 = Math.sin(rad) * r2;
      ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="compass-tick"/>`);
    }
    [["N",0],["E",90],["S",180],["W",270]].forEach(([l, a]) => {
      const rad = (a - 90) * Math.PI / 180;
      const x = Math.cos(rad) * 50, y = Math.sin(rad) * 50 + 4;
      const cls = l === "N" ? "compass-label compass-north" : "compass-label";
      ticks.push(`<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${l}</text>`);
    });
    g.innerHTML = ticks.join("");
  }

  /* ---------- 4. UNIT CONVERTER ---------- */
  function setupConvert() {
    const convs = {
      "m-ft":     v => v * 3.28084,
      "ft-m":     v => v / 3.28084,
      "c-f":      v => v * 9 / 5 + 32,
      "f-c":      v => (v - 32) * 5 / 9,
      "km-mi":    v => v / 1.609344,
      "mi-km":    v => v * 1.609344,
      "kg-lb":    v => v * 2.20462,
      "lb-kg":    v => v / 2.20462,
      "hpa-mmhg": v => v * 0.750062,
      "mmhg-hpa": v => v / 0.750062,
    };
    $$("[data-conv]").forEach(input => {
      input.addEventListener("input", () => {
        const v = parseFloat(input.value);
        if (isNaN(v)) return;
        const pair = input.dataset.conv;
        const [from, to] = pair.split("-");
        const out = convs[pair](v);
        // Find the inverse input and set it (no event loop — using a flag)
        const inverse = $$(`[data-conv="${to}-${from}"]`)[0];
        if (inverse && document.activeElement === input) {
          inverse.value = round(out);
        }
      });
    });
    function round(v) {
      if (Math.abs(v) >= 100) return v.toFixed(1);
      if (Math.abs(v) >= 1)   return v.toFixed(2);
      return v.toFixed(3);
    }
  }

  /* ---------- 5. HYDRATION ---------- */
  function setupHydration() {
    const calc = () => {
      const w = +$("#hydWeight").value || 70;
      const h = +$("#hydHours").value || 8;
      const ix = $("#hydIntensity").value;
      const temp = +$("#hydTemp").value || 20;

      // ACSM-ish guidelines: 400–800 ml / hr depending on intensity & temp
      const baseMl = ix === "heavy" ? 700 : ix === "light" ? 400 : 550;
      const tempBoost = Math.max(0, (temp - 20) / 10) * 100;
      const water = Math.round((baseMl + tempBoost) * h);

      // Calories: hiking burn 4–7 kcal/kg/h depending on intensity
      const kcalPerKgH = ix === "heavy" ? 6.5 : ix === "light" ? 4 : 5.2;
      const calories = Math.round(kcalPerKgH * w * h);

      // Carbs: ~60% of calories; sodium 300–700 mg/h
      const carbs = Math.round(calories * 0.55 / 4);
      const sodium = Math.round((ix === "heavy" ? 700 : ix === "light" ? 300 : 500) * h);

      $("#hydResult").innerHTML = `
        <div class="hyd-grid">
          <div><small>${tk("toolkit.hydration.water","Water")}</small><strong>${(water/1000).toFixed(1)} L</strong></div>
          <div><small>${tk("toolkit.hydration.calories","Calories")}</small><strong>${calories.toLocaleString()} kcal</strong></div>
          <div><small>${tk("toolkit.hydration.carbs","Carbs")}</small><strong>${carbs} g</strong></div>
          <div><small>${tk("toolkit.hydration.sodium","Sodium")}</small><strong>${sodium} mg</strong></div>
        </div>
        <p class="tool-note">${tk("toolkit.hydration.note", "Add 0.5 L for every 1,000 m of elevation gain above 2,500 m. At altitude, breathing dries you out faster.")}</p>`;
    };
    ["hydWeight","hydHours","hydIntensity","hydTemp"].forEach(id => {
      $("#" + id).addEventListener("input", calc);
      $("#" + id).addEventListener("change", calc);
    });
    window.addEventListener("pom:lang", calc);
    calc();
  }

  /* ---------- 6. PHRASES ---------- */
  const PHRASES = [
    { en: "Hello",                              my: "မင်္ဂလာပါ",                  pron: "min-ga-la-ba" },
    { en: "Thank you",                          my: "ကျေးဇူးတင်ပါတယ်",            pron: "kyay-zu tin-ba-deh" },
    { en: "Yes / No",                           my: "ဟုတ်ကဲ့ / မဟုတ်ပါ",         pron: "houk-keh / ma-houk-pa" },
    { en: "How much?",                          my: "ဘယ်လောက်လဲ",                pron: "beh-lauk leh" },
    { en: "Where is the toilet?",               my: "အိမ်သာ ဘယ်မှာလဲ",            pron: "ein-tha beh-hma leh" },
    { en: "I need water",                       my: "ရေ လိုပါတယ်",                pron: "yay lo-ba-deh" },
    { en: "I need food",                        my: "အစားအစာ လိုပါတယ်",          pron: "a-sa-a-sa lo-ba-deh" },
    { en: "Help! / Emergency!",                 my: "ကူညီပါ! / အရေးပေါ်!",        pron: "ku-nyi-ba / a-yay-paw" },
    { en: "I am lost",                          my: "ကျွန်တော် လမ်းပျောက်နေသည်",  pron: "kya-naw lan-pyauk-nay-deh" },
    { en: "Where is the trail?",                my: "လမ်းကြောင်း ဘယ်မှာလဲ",       pron: "lan-kyaung beh-hma leh" },
    { en: "How many kilometres to …?",          my: "… ကို ဘယ်နှစ်ကီလိုမီတာ လဲ", pron: "… ko beh-hnit ki-lo-mi-ta leh" },
    { en: "Is this the way to …?",              my: "ဒါက … သွားတဲ့ လမ်းလား",      pron: "da-ga … thwa-deh lan-la" },
    { en: "Doctor / hospital",                  my: "ဆရာဝန် / ဆေးရုံ",             pron: "saya-wun / say-yon" },
    { en: "I am ill / I have altitude sickness",my: "ကျွန်တော် နေမကောင်းပါ / အမြင့်ဝေဒနာ", pron: "kya-naw nay-ma-kaung-ba / a-myint we-da-na" },
    { en: "Can I camp here?",                   my: "ဒီမှာ စခန်းချလို့ ရပါသလား",  pron: "di-hma sa-khan cha-lo ya-ba-tha-la" },
    { en: "Please call a guide",                my: "လမ်းပြ ခေါ်ပေးပါ",            pron: "lan-pya khaw-pay-ba" },
    { en: "Rain / sun / cold",                  my: "မိုး / နေ / အေး",             pron: "mo / nay / ay" },
    { en: "Tea / rice / noodles",               my: "လက်ဖက်ရည် / ထမင်း / ခေါက်ဆွဲ", pron: "let-pyet-yay / hta-min / khauk-swèh" },
    { en: "One / two / three",                  my: "တစ် / နှစ် / သုံး",            pron: "tit / hnit / thoun" },
    { en: "Excuse me / sorry",                  my: "တောင်းပန်ပါတယ်",              pron: "taung-pan-ba-deh" },
    { en: "Good morning / good night",          my: "မင်္ဂလာနံနက်ခင်း / ကောင်းသောညပါ", pron: "min-ga-la nan-net-khin / kaung-thaw nya-ba" },
    { en: "Goodbye",                            my: "သွားပါတော့မယ်",               pron: "thwa-ba-daw-meh" },
  ];

  /* ---------- Phrasebook with TTS ---------- */
  let _voicesReady = false;
  let _burmeseVoice = null;
  let _englishVoice = null;

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = speechSynthesis.getVoices();
    if (!voices.length) return;
    _voicesReady = true;
    _burmeseVoice = voices.find(v => /^my(-|_|$)/i.test(v.lang))
                 || voices.find(v => /myanmar|burmese/i.test(v.name))
                 || null;
    _englishVoice = voices.find(v => v.default && /^en/i.test(v.lang))
                 || voices.find(v => /^en/i.test(v.lang))
                 || null;
    // Mark all buttons with the correct mode (native vs. fallback)
    document.querySelectorAll(".phrase-speak").forEach(btn => {
      btn.dataset.mode = _burmeseVoice ? "native" : "fallback";
      btn.title = _burmeseVoice
        ? tk("toolkit.phrases.speak.native", "Play Burmese pronunciation")
        : tk("toolkit.phrases.speak.fallback", "Play romanised pronunciation (no Burmese voice on this device)");
    });
  }

  function speakPhrase(phrase, btn) {
    if (!("speechSynthesis" in window)) {
      alert(tk("toolkit.phrases.unsupported",
              "Speech synthesis is not supported by this browser."));
      return;
    }
    speechSynthesis.cancel();

    let utter;
    if (_burmeseVoice) {
      utter = new SpeechSynthesisUtterance(phrase.my);
      utter.voice = _burmeseVoice;
      utter.lang  = _burmeseVoice.lang || "my-MM";
      utter.rate  = 0.85;
    } else {
      // Fall back to reading the romanised pronunciation in an English voice.
      utter = new SpeechSynthesisUtterance(phrase.pron);
      if (_englishVoice) utter.voice = _englishVoice;
      utter.lang  = "en-US";
      utter.rate  = 0.8;
    }

    btn && btn.classList.add("speaking");
    utter.onend = utter.onerror = () => btn && btn.classList.remove("speaking");
    speechSynthesis.speak(utter);
  }

  function setupPhrases() {
    const list = $("#phraseList");
    if (!list) return;

    // Voice list often loads asynchronously
    refreshVoices();
    if ("speechSynthesis" in window) {
      speechSynthesis.onvoiceschanged = refreshVoices;
    }

    function render() {
      const hasTts = "speechSynthesis" in window;
      list.innerHTML = PHRASES.map((p, i) => `
        <li class="phrase-item">
          <div class="phrase-en"><strong>${escapeHtml(p.en)}</strong></div>
          <div class="phrase-my">${escapeHtml(p.my)}</div>
          <div class="phrase-pron"><em>${escapeHtml(p.pron)}</em></div>
          ${hasTts ? `<button class="phrase-speak" data-i="${i}" aria-label="${tk("toolkit.phrases.speak.aria","Play pronunciation")}">🔊</button>` : ""}
        </li>
      `).join("");

      list.querySelectorAll(".phrase-speak").forEach(btn => {
        btn.addEventListener("click", () => {
          speakPhrase(PHRASES[+btn.dataset.i], btn);
        });
      });
      // Set tooltips now that voices may already be loaded
      refreshVoices();
    }
    render();
    window.addEventListener("pom:lang", render);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );
  }

  /* ---------- Translation helper with sensible fallback ---------- */
  function tk(key, fallback) {
    if (typeof t === "function") {
      const v = t(key);
      if (v && v !== key) return v;
    }
    return fallback;
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    setupTabs();
    setupSun();
    setupPace();
    setupCompass();
    setupConvert();
    setupHydration();
    setupPhrases();

    // Bridge into the main page's language-change hook. We register AFTER
    // script.js sets its own onLangChange (script.js is loaded first), so
    // we preserve its behaviour and chain ours.
    const prevHook = window.onLangChange;
    window.onLangChange = function () {
      if (typeof prevHook === "function") prevHook();
      window.dispatchEvent(new CustomEvent("pom:lang"));
    };
  });
})();
