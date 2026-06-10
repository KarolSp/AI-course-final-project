/* =================================================================
   Peaks of Myanmar — English / Burmese (မြန်မာ) internationalisation.
   Shared by index.html, peak.html and trail.html.

   How to use:
   - Static HTML: <span data-i18n="hero.title"></span>
   - Static placeholder: <input data-i18n-attr="placeholder:peaks.search_placeholder">
   - Dynamic JS: t("hero.title")
   - Localised data fields (peaks/trails): locField(peak, "name")
   ================================================================= */

const I18N_STORAGE_KEY = "pom_lang";
const SUPPORTED_LANGS  = ["en", "my"];
const DEFAULT_LANG     = "en";

function getLang() {
  const saved = localStorage.getItem(I18N_STORAGE_KEY);
  return SUPPORTED_LANGS.includes(saved) ? saved : DEFAULT_LANG;
}
function setLang(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  localStorage.setItem(I18N_STORAGE_KEY, lang);
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("lang-my", lang === "my");
  document.documentElement.classList.toggle("lang-en", lang === "en");
  applyTranslations();
  if (typeof window.onLangChange === "function") window.onLangChange();
}
function t(key) {
  const lang = getLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}
/* Localised data field — looks up obj["field_my"] when in Burmese mode,
   falls back to obj["field"] (English original) if no translation exists. */
function locField(obj, field) {
  const lang = getLang();
  if (lang !== "en") {
    const v = obj[field + "_" + lang];
    if (v) return v;
  }
  return obj[field];
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    el.dataset.i18nAttr.split(";").forEach(pair => {
      const [attr, key] = pair.split(":").map(s => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });
}

/* Build the language switcher UI and insert it into a host element. */
function mountLangSwitcher(hostSelector = "#langSwitch") {
  const host = document.querySelector(hostSelector);
  if (!host) return;
  host.innerHTML = `
    <button class="lang-btn ${getLang() === "en" ? "active" : ""}" data-lang="en" type="button" title="English">EN</button>
    <button class="lang-btn ${getLang() === "my" ? "active" : ""}" data-lang="my" type="button" title="မြန်မာ">မြ</button>
  `;
  host.querySelectorAll(".lang-btn").forEach(b => {
    b.addEventListener("click", () => {
      setLang(b.dataset.lang);
      host.querySelectorAll(".lang-btn").forEach(x =>
        x.classList.toggle("active", x.dataset.lang === getLang())
      );
    });
  });
}

/* ====== DICTIONARIES ====== */
const I18N = {
  en: {
    /* ---------- shared ---------- */
    "site.title":                 "Peaks of Myanmar",
    "site.tagline":               "The hiker's guide to the Union's highest summits",
    "skip_link":                  "Skip to content",

    "nav.peaks":                  "Peaks",
    "nav.map":                    "Map",
    "nav.weather":                "Weather",
    "nav.trails":                 "Trails",
    "nav.safety":                 "Safety",
    "nav.gear":                   "Gear",
    "nav.toolkit":                "Toolkit",

    /* hub live widgets */
    "live.myanmar_time":          "Current time in Myanmar",
    "live.terminator":            "Day / night terminator — updates live",

    /* hub (landing page cards) */
    "hub.title":                  "Explore the guide",
    "hub.subtitle":               "Eight focused tools and resources for planning your Myanmar hike — pick where to start.",
    "hub.open":                   "Open →",
    "hub.peaks.title":            "The 100 Peaks",
    "hub.peaks.desc":             "Searchable, filterable, sortable list of every named summit with elevation, difficulty and Wikipedia links.",
    "hub.map.title":              "Interactive Map",
    "hub.map.desc":               "All 100 summits plotted with the Myanmar border outlined. Topo, satellite and street basemaps.",
    "hub.weather.title":          "Live Weather",
    "hub.weather.desc":           "7-day forecast for any peak or trailhead, powered by Open-Meteo. Updated in real time.",
    "hub.trails.title":           "Featured Trails",
    "hub.trails.desc":            "Eight curated multi-day routes with detailed itineraries, elevation profiles and live OSM trails.",
    "hub.toolkit.title":          "Hiker's Toolkit",
    "hub.toolkit.desc":           "Sun & moon times, pace calculator, compass, unit converter, hydration, SOS reference, phrasebook.",
    "hub.safety.title":           "Safety & Permits",
    "hub.safety.desc":            "Permits, altitude, communications, health, wildlife — with verified external resources.",
    "hub.gear.title":             "Gear Checklist",
    "hub.gear.desc":              "40+ items across 7 categories with progress tracking that saves to your device.",
    "hub.calc.title":             "Acclimatisation Calculator",
    "hub.calc.desc":              "Estimate safe ascent days for a target peak using the climb-high-sleep-low rule.",
    "nav.all_peaks":              "All peaks",
    "nav.all_trails":             "All trails",
    "nav.home":                   "Home",
    "nav.back_trails":            "← All trails",
    "nav.back_peaks":             "← All peaks",

    "lang.label":                 "Language",
    "lang.en":                    "English",
    "lang.my":                    "မြန်မာ",

    "diff.easy":                  "Easy",
    "diff.mod":                   "Moderate",
    "diff.hard":                  "Hard",
    "diff.extreme":               "Extreme",

    /* ---------- hero ---------- */
    "hero.title":                 "Climb the roof of Southeast Asia",
    "hero.subtitle":              "From the snow-capped Hkakabo Razi in Kachin State to the limestone ridges of the Shan Plateau — explore Myanmar's 100 highest peaks with live weather, interactive maps and trail intel.",
    "hero.browse_btn":            "Browse 100 Peaks",
    "hero.map_btn":               "Open Map",
    "hero.stat.peaks":            "Peaks listed",
    "hero.stat.highest":          "Highest summit",
    "hero.stat.regions":          "Regions covered",

    /* ---------- peaks section ---------- */
    "peaks.title":                "The 100 Highest Peaks",
    "peaks.subtitle":             "Tap any peak to see live weather, terrain notes and routing on the map.",
    "peaks.search_placeholder":   "Search by name or region…",
    "peaks.all_regions":          "All regions",
    "peaks.sort.elev_desc":       "Elevation: high → low",
    "peaks.sort.elev_asc":        "Elevation: low → high",
    "peaks.sort.name":            "Name (A–Z)",
    "peaks.sort.diff":            "Difficulty",
    "peaks.reset":                "Reset",
    "peaks.region_suffix":        "State / Region",
    "peaks.full_details":         "Full details →",
    "peaks.shown_n":              "shown",

    /* ---------- map section ---------- */
    "map.title":                  "Interactive Trail Map",
    "map.subtitle":               "All 100 summits plotted with the Myanmar border outlined. Click a marker for details, or tap \"Locate me\" to find your nearest peak.",
    "map.locate":                 "📍 Locate me",
    "map.fit_all":                "🗺 Fit all peaks",
    "map.style.topo":             "Topographic",
    "map.style.street":           "Street",
    "map.style.satellite":        "Satellite",
    "map.style.dark":             "Dark",
    "map.nearest":                "Nearest peak to your location:",

    /* ---------- weather section ---------- */
    "weather.title":              "Live Weather for Trails & Peaks",
    "weather.subtitle":           "7-day forecast powered by Open-Meteo. Choose a featured trailhead or any of the 100 peaks to see conditions before you set off.",
    "weather.filter_placeholder": "🔍 Type to filter peaks/trails…",
    "weather.refresh":            "↻ Refresh",
    "weather.loading":            "Loading current conditions…",
    "weather.featured":           "Featured trails",
    "weather.all_peaks_group":    "All peaks (by elevation)",
    "weather.now.conditions":     "Conditions",
    "weather.now.temp":           "Temperature",
    "weather.now.feels":          "Feels like",
    "weather.now.humidity":       "Humidity",
    "weather.now.wind":           "Wind",
    "weather.now.pressure":       "Pressure",

    /* ---------- trails section ---------- */
    "trails.title":               "Featured Trails",
    "trails.subtitle":            "Curated multi-day routes across Myanmar's most iconic ranges.",
    "trails.full_page":           "📖 Full trail page →",
    "trails.weather_btn":         "☁ Weather",
    "trails.days_suffix":         "days",
    "trails.gain_suffix":         "m gain",

    /* ---------- safety ---------- */
    "safety.title":               "Safety & Permits",
    "safety.subtitle":            "Myanmar's high mountains demand respect. Read these before you go.",
    "safety.permits.title":       "🪪 Permits",
    "safety.permits.text":        "Foreign hikers heading to Kachin State, Putao or the Hkakabo Razi region need permits from the Ministry of Hotels & Tourism plus a registered guide. Allow 4–6 weeks for processing.",
    "safety.seasons.title":       "🌧 Seasons",
    "safety.seasons.text":        "Best window: October to March (dry season). Monsoon (May–Sept) brings landslides on northern trails and leeches in lowland forest. Above 4,000 m, expect snow Nov–Feb.",
    "safety.altitude.title":      "⛑ Altitude",
    "safety.altitude.text":       "Acclimatise above 2,500 m. Build in rest days every 800 m of ascent. Carry Diamox, a SpO₂ monitor and recognise early HACE/HAPE signs: confusion, ataxia, pink frothy cough.",
    "safety.comms.title":         "📡 Communication",
    "safety.comms.text":          "Mobile coverage ends past Putao. Carry a satellite messenger (Garmin inReach / Zoleo). Register your itinerary with the Myanmar Mountaineering Federation before departure.",
    "safety.health.title":        "🦟 Health",
    "safety.health.text":         "Malaria is present below 1,500 m in border regions. Bring DEET, anti-malarials, and ensure Japanese encephalitis, typhoid and Hep A vaccinations are current.",
    "safety.wildlife.title":      "🐅 Wildlife",
    "safety.wildlife.text":       "Kachin forests host clouded leopards, sun bears and king cobras. Store food in odour-proof bags, never leave the trail at dusk, and keep at least 100 m from any megafauna.",

    "safety.permits.link1":       "Tourism in Myanmar (overview)",
    "safety.permits.link2":       "Hkakabo Razi expedition history",
    "safety.seasons.link1":       "Open-Meteo forecast",
    "safety.seasons.link2":       "Climate of Myanmar",
    "safety.altitude.link1":      "Altitude sickness",
    "safety.altitude.link2":      "HAPE — signs & treatment",
    "safety.comms.link1":         "Garmin (inReach)",
    "safety.comms.link2":         "Zoleo",
    "safety.comms.link3":         "Satellite communicator overview",
    "safety.health.link1":        "World Health Organization",
    "safety.health.link2":        "Malaria — symptoms & prevention",
    "safety.wildlife.link1":      "IUCN Red List",
    "safety.wildlife.link2":      "Wildlife of Myanmar",

    /* ---------- gear ---------- */
    "gear.title":                 "Gear Checklist",
    "gear.subtitle":              "Tick items as you pack — your progress saves on this device.",
    "gear.reset":                 "Reset checklist",
    "gear.packed_of":             "packed",

    /* ---------- calculator ---------- */
    "calc.title":                 "Acclimatisation Calculator",
    "calc.subtitle":              "Rough estimate of safe ascent days based on the \"climb high, sleep low\" rule.",
    "calc.start":                 "Start elevation (m)",
    "calc.target":                "Target peak (m)",
    "calc.rate":                  "Daily ascent above 2500 m (m/day)",
    "calc.btn":                   "Estimate days",

    /* ---------- footer ---------- */
    "footer.copyright":           "Built for hikers, by hikers.",
    "footer.disclaimer":          "⚠ Information is educational. Always cross-check with local guides, embassies and the Myanmar Mountaineering Federation before any expedition.",
    "footer.back_top":            "↑ Back to top",

    /* ---------- peak page ---------- */
    "peakpage.loading":           "Loading peak data…",
    "peakpage.not_found.title":   "Peak not found",
    "peakpage.not_found.text":    "The peak ID in the URL doesn't match any peak in our database.",
    "peakpage.qs.elev":           "Elevation",
    "peakpage.qs.rank":           "National rank",
    "peakpage.qs.diff":           "Difficulty",
    "peakpage.qs.season":         "Best season",
    "peakpage.overview":          "Overview",
    "peakpage.wiki.title":        "📖 From Wikipedia",
    "peakpage.wiki.read":         "Read full article on Wikipedia →",
    "peakpage.wiki.unavailable":  "No Wikipedia article is available for this peak.",
    "peakpage.wiki.search":       "Search Wikipedia →",
    "peakpage.location":          "Location",
    "peakpage.gpx":               "⬇ GPX waypoint",
    "peakpage.photos":            "Photos",
    "peakpage.photos.loading":    "Loading photos from Wikimedia Commons…",
    "peakpage.photos.credit":     "Images © their respective contributors via Wikimedia Commons (CC-BY-SA where applicable).",
    "peakpage.weather_now":       "Current weather",
    "peakpage.forecast":          "7-day forecast",
    "peakpage.detailed":          "Detailed data",
    "peakpage.climate":           "Climate & season",
    "peakpage.nearby":            "Nearest peaks",
    "peakpage.before_you_go":     "Before you go",

    /* ---------- trail page ---------- */
    "trailpage.loading":          "Loading trail data…",
    "trailpage.not_found.title":  "Trail not found",
    "trailpage.not_found.text":   "The trail ID in the URL doesn't match any featured trail.",
    "trailpage.qs.duration":      "Duration",
    "trailpage.qs.distance":      "Distance",
    "trailpage.qs.gain":          "Elevation gain",
    "trailpage.qs.diff":          "Difficulty",
    "trailpage.qs.season":        "Best season",
    "trailpage.qs.summit":        "Summit",
    "trailpage.about":            "About this trail",
    "trailpage.cost":             "Estimated cost",
    "trailpage.permit":           "Permit required?",
    "trailpage.guide":            "Guide required?",
    "trailpage.permit.yes":       "⚠ Yes",
    "trailpage.permit.no":        "No",
    "trailpage.guide.rec":        "Recommended",
    "trailpage.guide.opt":        "Optional",
    "trailpage.route_map":        "Route map",
    "trailpage.route_gpx":        "⬇ Route GPX",
    "trailpage.elev_profile":     "Elevation profile",
    "trailpage.itinerary":        "Day-by-day itinerary",
    "trailpage.permits_access":   "Permits & access",
    "trailpage.weather_start":    "Weather at trailhead",
    "trailpage.weather_end":      "Weather at summit",
    "trailpage.highlights":       "Highlights",
    "trailpage.hazards":          "Hazards & warnings",
    "trailpage.photos":           "Photos along the route",
    "trailpage.further_reading":  "Further reading",

    /* ---------- common dynamic strings ---------- */
    "day.today":                  "Today",
    "day.mon":                    "Mon",
    "day.tue":                    "Tue",
    "day.wed":                    "Wed",
    "day.thu":                    "Thu",
    "day.fri":                    "Fri",
    "day.sat":                    "Sat",
    "day.sun":                    "Sun",

    "data.elev":                  "Elevation",
    "data.rank":                  "National rank",
    "data.region":                "Region",
    "data.diff":                  "Difficulty",
    "data.lat":                   "Latitude",
    "data.lon":                   "Longitude",
    "data.utm":                   "UTM",
    "data.climate":               "Climate zone",
    "data.summit_temp":           "Est. summit temp",
    "data.pressure":              "Atmospheric pressure",
    "data.best_season":           "Best season",
    "data.permit":                "Permit required",
    "data.permit.yes":            "Yes — MoHT permit + registered guide",
    "data.permit.rec":            "Recommended",
    "data.summit_temp.range":     "annual range",

    "climate.nival":              "Nival / glacial",
    "climate.nival.desc":         "Permanent snow & ice; sub-zero year-round above the snow line.",
    "climate.alpine":             "Alpine",
    "climate.alpine.desc":        "Treeless tundra; freezing nights even in dry season.",
    "climate.subalpine":          "Subalpine",
    "climate.subalpine.desc":     "Stunted conifer & rhododendron; frost possible Nov–Feb.",
    "climate.montane":            "Montane cloud forest",
    "climate.montane.desc":       "Mossy evergreen forest; cool, very wet in monsoon.",
    "climate.lower_montane":      "Lower montane",
    "climate.lower_montane.desc": "Mixed broadleaf forest; mild year-round, leeches in monsoon.",
    "climate.tropical":           "Tropical foothills",
    "climate.tropical.desc":      "Hot & humid lowland forest; malaria risk in border regions.",

    "climate.recommended":        "Recommended window:",
    "climate.monsoon_warn":       "Monsoon warning:",
    "climate.monsoon_text":       "May–September brings landslides on northern trails and leeches in lowland forest. Northern Kachin trails become impassable due to flooded river crossings.",
    "climate.snowline":           "Snow line:",
    "climate.snowline_text":      "Expect intermittent snow Nov–Feb above 3,000 m. Permanent snow above ~4,800 m on Hkakabo/Gamlang massif.",
    "climate.altitude":           "Altitude sickness:",
    "climate.altitude_text":      "Acclimatise above 2,500 m. Build in rest days every 800 m of ascent. Recognise HACE/HAPE symptoms.",

    "byg.crampons":               "Carry crampons, ice axe and rope; technical mountaineering experience required",
    "byg.diamox":                 "Diamox + SpO₂ monitor; acclimatisation schedule essential",
    "byg.sleeping_bag":           "Sub-zero sleeping bag (−10°C or colder rating)",
    "byg.sat_messenger":          "Satellite messenger (Garmin inReach / Zoleo) — phone coverage ends past Putao",
    "byg.permit":                 "Registered guide + MoHT permit (apply 4-6 weeks before)",
    "byg.insurance":              "Travel insurance covering high-altitude trekking & helicopter evacuation",
    "byg.zone_permit":            "Additional permit for restricted Self-Administered Zone",
    "byg.malaria":                "Malaria prophylaxis (lowland border regions)",
    "byg.cash":                   "Cash in USD + kyat — limited ATM access outside major towns",

    "nearby.away":                "km away",
    "trailpage.day":              "Day",
    "trailpage.terrain":          "Terrain:",
    "trailpage.permit_card.yes":  "🛂 Permit required",
    "trailpage.permit_card.no":   "✅ No special permit",
    "trailpage.guide_text":       "Guide:",
    "trailpage.guide.yes_text":   "Mandatory or strongly recommended — a licensed local guide must accompany foreign trekkers.",
    "trailpage.guide.no_text":    "Optional — clearly waymarked sections allow independent trekking.",
    "trailpage.season":           "Best season:",
    "trailpage.cost_label":       "Estimated cost:",

    "elev.total":                 "Total distance:",
    "elev.range":                 "Elevation range:",
    "elev.gain":                  "Total gain:",

    "calc.already":               "Already at altitude",
    "calc.already_text":          "Target is not higher than start.",
    "calc.result.title":          "Estimated schedule",
    "calc.note":                  "⚠ Rough guide only — adjust for weather, fitness and load.",

    /* ---------- toolkit ---------- */
    "toolkit.title":              "Hiker's Toolkit",
    "toolkit.subtitle":           "Pre-departure planning tools and on-trail references.",
    "toolkit.tab.sun":            "☀ Sun & Moon",
    "toolkit.tab.pace":           "⏱ Pace",
    "toolkit.tab.compass":        "🧭 Compass",
    "toolkit.tab.convert":        "🔄 Convert",
    "toolkit.tab.hydration":      "💧 Hydration",
    "toolkit.tab.sos":            "🆘 SOS",
    "toolkit.tab.phrases":        "💬 Phrases",

    "toolkit.sun.heading":        "Sunrise, sunset & moon phase",
    "toolkit.sun.location":       "Location",
    "toolkit.sun.date":           "Date",
    "toolkit.sun.sunrise":        "Sunrise",
    "toolkit.sun.sunset":         "Sunset",
    "toolkit.sun.daylight":       "Daylight",
    "toolkit.sun.civilDawn":      "Civil dawn",
    "toolkit.sun.civilDusk":      "Civil dusk",
    "toolkit.sun.solar_noon":     "Solar noon",
    "toolkit.sun.golden":         "Golden hour",
    "toolkit.sun.moon":           "Moon",
    "toolkit.sun.illuminated":    "illuminated",

    "moon.new":                   "New moon",
    "moon.waxcres":               "Waxing crescent",
    "moon.firstq":                "First quarter",
    "moon.waxgib":                "Waxing gibbous",
    "moon.full":                  "Full moon",
    "moon.wangib":                "Waning gibbous",
    "moon.lastq":                 "Last quarter",
    "moon.wancres":               "Waning crescent",

    "toolkit.pace.heading":       "Pace & time estimate (Naismith's rule)",
    "toolkit.pace.help":          "Estimate hiking time from distance, elevation gain and your walking pace.",
    "toolkit.pace.distance":      "Distance (km)",
    "toolkit.pace.gain":          "Elevation gain (m)",
    "toolkit.pace.speed":         "Flat speed (km/h)",
    "toolkit.pace.fitness":       "Fitness factor",
    "toolkit.pace.fit.high":      "High (faster)",
    "toolkit.pace.fit.normal":    "Average",
    "toolkit.pace.fit.low":       "Beginner / heavy pack",
    "toolkit.pace.time":          "Total time",
    "toolkit.pace.flat":          "Flat portion",
    "toolkit.pace.climb":         "Climb portion",
    "toolkit.pace.avg":           "Avg pace",
    "toolkit.pace.note":          "Add 30–60 min for breaks and photo stops. Don't subtract time for descent — your knees will not thank you.",

    "toolkit.compass.heading":    "Compass",
    "toolkit.compass.help":       "Mobile only. Uses your device's orientation sensors.",
    "toolkit.compass.start":      "Enable compass",
    "toolkit.compass.heading_unit":"°",
    "toolkit.compass.error":      "Compass not available on this device. Open the page on a phone with a magnetometer.",

    "toolkit.convert.heading":    "Unit converter",

    "toolkit.hydration.heading":  "Daily water & calorie needs",
    "toolkit.hydration.help":     "Estimate fluid and energy requirements for a day on the trail.",
    "toolkit.hydration.weight":   "Body weight (kg)",
    "toolkit.hydration.hours":    "Hours hiking",
    "toolkit.hydration.intensity":"Intensity",
    "toolkit.hydration.light":    "Light (gentle terrain)",
    "toolkit.hydration.moderate": "Moderate",
    "toolkit.hydration.heavy":    "Heavy (steep / altitude)",
    "toolkit.hydration.temp":     "Temperature (°C)",
    "toolkit.hydration.water":    "Water",
    "toolkit.hydration.calories": "Calories",
    "toolkit.hydration.carbs":    "Carbs",
    "toolkit.hydration.sodium":   "Sodium",
    "toolkit.hydration.note":     "Add 0.5 L for every 1,000 m of elevation gain above 2,500 m. At altitude, breathing dries you out faster.",

    "toolkit.sos.heading":            "Distress signals & emergency reference",
    "toolkit.sos.whistle":            "📯 Whistle (international)",
    "toolkit.sos.whistle.text":       "repeat every minute. Universal distress signal.",
    "toolkit.sos.whistle.alpine":     "Alpine distress (Europe / mountaineering).",
    "toolkit.sos.light":              "🔦 Light / mirror",
    "toolkit.sos.light.text":         "Three short flashes, three long, three short. Pause. Repeat.",
    "toolkit.sos.ground":             "🛬 Ground-to-air symbols",
    "toolkit.sos.ground.v":           "Need assistance",
    "toolkit.sos.ground.x":           "Need medical assistance",
    "toolkit.sos.ground.arrow":       "Direction of travel",
    "toolkit.sos.fire":               "🔥 Signal fires",
    "toolkit.sos.fire.text":          "Three fires in a triangle (≥30 m apart) is the international ground signal for distress.",
    "toolkit.sos.numbers":            "📞 Emergency numbers",
    "toolkit.sos.numbers.police":     "Police (Myanmar)",
    "toolkit.sos.numbers.ambulance":  "Ambulance / fire",
    "toolkit.sos.numbers.note":       "Mobile coverage ends past Putao. Carry a satellite messenger.",
    "toolkit.sos.heli":               "🚁 Helicopter signals",
    "toolkit.sos.heli.yes":           "arms up",
    "toolkit.sos.heli.yes.text":      "Yes / need pickup",
    "toolkit.sos.heli.no":            "one arm up, one down",
    "toolkit.sos.heli.no.text":       "No / do not land",

    "toolkit.phrases.heading":    "Burmese phrases for hikers",
    "toolkit.phrases.help":       "Tap 🔊 to hear each phrase. Uses your device's Burmese voice if installed; otherwise reads the romanised pronunciation aloud.",
    "toolkit.phrases.speak.aria": "Play pronunciation",
    "toolkit.phrases.speak.native":   "Play Burmese pronunciation",
    "toolkit.phrases.speak.fallback": "Play romanised pronunciation (no Burmese voice installed)",
    "toolkit.phrases.unsupported":    "Speech synthesis is not supported by this browser.",
  },

  /* =============================================================
     မြန်မာဘာသာပြန် — Burmese translations
     ============================================================= */
  my: {
    /* shared */
    "site.title":                 "မြန်မာ့တောင်ထွတ်များ",
    "site.tagline":               "မြန်မာ့အမြင့်ဆုံးတောင်ထွတ်များ၏ တောင်တက်လမ်းညွှန်",
    "skip_link":                  "အကြောင်းအရာသို့ ကျော်ပါ",

    "nav.peaks":                  "တောင်ထွတ်များ",
    "nav.map":                    "မြေပုံ",
    "nav.weather":                "ရာသီဥတု",
    "nav.trails":                 "လမ်းကြောင်းများ",
    "nav.safety":                 "ဘေးကင်းရေး",
    "nav.gear":                   "ပစ္စည်းများ",
    "nav.toolkit":                "ကိရိယာ",

    /* hub live widgets */
    "live.myanmar_time":          "မြန်မာ့ လက်ရှိ အချိန်",
    "live.terminator":            "နေ့/ည နယ်နိမိတ် — တိုက်ရိုက် ပြောင်းသည်",

    /* hub */
    "hub.title":                  "လမ်းညွှန်ကို လေ့လာပါ",
    "hub.subtitle":               "မြန်မာ့ တောင်တက်ခရီး စီစဉ်ရန် အထူးပြုကိရိယာ ၈ ခု — စတင်ရန် ရွေးပါ။",
    "hub.open":                   "ဖွင့်ရန် →",
    "hub.peaks.title":            "တောင်ထွတ် ၁၀၀",
    "hub.peaks.desc":             "တောင်ထွတ်တိုင်း၏ အမြင့်၊ ခက်ခဲမှု၊ ဝီကီပီးဒီးယား လင့်ခ်များ။",
    "hub.map.title":              "အပြန်အလှန် မြေပုံ",
    "hub.map.desc":               "တောင်ထွတ် ၁၀၀ လုံးကို မြန်မာ နယ်နိမိတ်အပြင်ဖော်ပြ။ မြေပြင်၊ ဂြိုဟ်တုနှင့် လမ်းမြေပုံများ။",
    "hub.weather.title":          "တိုက်ရိုက် ရာသီဥတု",
    "hub.weather.desc":           "Open-Meteo မှ တောင်ထွတ်/လမ်းကြောင်း တိုင်းအတွက် ၇-ရက် ခန့်မှန်းချက်။",
    "hub.trails.title":           "အထူးလမ်းကြောင်းများ",
    "hub.trails.desc":            "ရွေးချယ်ထားသော ရက်ပေါင်းများစွာ ခရီးစဉ် ၈ ခု — အသေးစိတ်ဖော်ပြချက်နှင့် အမြင့်ပုံစံများ။",
    "hub.toolkit.title":          "တောင်တက်သမား ကိရိယာ",
    "hub.toolkit.desc":           "နေ၊ လ၊ ခရီးနှုန်း၊ အိမ်မြှောင်၊ ယူနစ်ပြောင်း၊ ရေ၊ SOS၊ စကားလုံးများ။",
    "hub.safety.title":           "ဘေးကင်းရေးနှင့် ခွင့်ပြုချက်",
    "hub.safety.desc":            "ခွင့်ပြုချက်၊ အမြင့်၊ ဆက်သွယ်ရေး၊ ကျန်းမာရေး၊ တောရိုင်းတိရိစ္ဆာန်များ။",
    "hub.gear.title":             "ပစ္စည်းစာရင်း",
    "hub.gear.desc":              "အမျိုးအစား ၇ ခုတွင် ပစ္စည်း ၄၀+ — တိုးတက်မှု သိမ်းဆည်းသည်။",
    "hub.calc.title":             "ကိုယ်ခံအား တွက်ချက်စက်",
    "hub.calc.desc":              "ပန်းတိုင်တောင်ထွတ်အတွက် ဘေးကင်းသော တက်ရက်များ ခန့်မှန်းပါ။",
    "nav.all_peaks":              "တောင်ထွတ်အားလုံး",
    "nav.all_trails":             "လမ်းကြောင်းအားလုံး",
    "nav.home":                   "ပင်မ",
    "nav.back_trails":            "← လမ်းကြောင်းအားလုံး",
    "nav.back_peaks":             "← တောင်ထွတ်အားလုံး",

    "lang.label":                 "ဘာသာစကား",
    "lang.en":                    "English",
    "lang.my":                    "မြန်မာ",

    "diff.easy":                  "လွယ်ကူ",
    "diff.mod":                   "အလယ်အလတ်",
    "diff.hard":                  "ခက်ခဲ",
    "diff.extreme":               "အလွန်ခက်ခဲ",

    /* hero */
    "hero.title":                 "အရှေ့တောင်အာရှ၏ အမြင့်ဆုံးကို တက်ပါ",
    "hero.subtitle":              "ကချင်ပြည်နယ်ရှိ နှင်းဖုံးခါကာဘိုရာဇီမှ ရှမ်းကုန်းပြင်မြင့်၏ ထုံးကျောက်တန်းများအထိ — တိုက်ရိုက်ရာသီဥတု၊ အပြန်အလှန်မြေပုံများနှင့် လမ်းကြောင်းအချက်အလက်များဖြင့် မြန်မာ့ အမြင့်ဆုံးတောင်ထွတ် ၁၀၀ ကို လေ့လာပါ။",
    "hero.browse_btn":            "တောင်ထွတ် ၁၀၀ ကို ကြည့်ရှုပါ",
    "hero.map_btn":               "မြေပုံဖွင့်ပါ",
    "hero.stat.peaks":            "ဖော်ပြထားသော တောင်ထွတ်များ",
    "hero.stat.highest":          "အမြင့်ဆုံးတောင်ထွတ်",
    "hero.stat.regions":          "ဖော်ပြထားသော ဒေသများ",

    /* peaks */
    "peaks.title":                "အမြင့်ဆုံးတောင်ထွတ် ၁၀၀",
    "peaks.subtitle":             "မည်သည့်တောင်ထွတ်ကိုမဆို နှိပ်ပြီး တိုက်ရိုက်ရာသီဥတု၊ မြေပြင်မှတ်ချက်များနှင့် မြေပုံပေါ်တွင် လမ်းကြောင်းကို ကြည့်ရှုနိုင်ပါသည်။",
    "peaks.search_placeholder":   "အမည် သို့မဟုတ် ဒေသဖြင့် ရှာဖွေပါ…",
    "peaks.all_regions":          "ဒေသအားလုံး",
    "peaks.sort.elev_desc":       "အမြင့်: မြင့်→နိမ့်",
    "peaks.sort.elev_asc":        "အမြင့်: နိမ့်→မြင့်",
    "peaks.sort.name":            "အမည် (က–အ)",
    "peaks.sort.diff":            "ခက်ခဲမှု",
    "peaks.reset":                "ပြန်စတင်",
    "peaks.region_suffix":        "ပြည်နယ်/တိုင်း",
    "peaks.full_details":         "အပြည့်အစုံကြည့်ရန် →",
    "peaks.shown_n":              "ခု ပြသထား",

    /* map */
    "map.title":                  "အပြန်အလှန် လမ်းကြောင်းမြေပုံ",
    "map.subtitle":               "တောင်ထွတ် ၁၀၀ လုံးကို မြန်မာနိုင်ငံ၏ နယ်နိမိတ်အပြင်ဖော်ပြထားသည်။ အသေးစိတ်ကြည့်ရှုရန် အမှတ်အသားကို နှိပ်ပါ။",
    "map.locate":                 "📍 ကျွန်ုပ်ကို ရှာပါ",
    "map.fit_all":                "🗺 အားလုံးကို ပြသပါ",
    "map.style.topo":             "မြေပြင်ပုံ",
    "map.style.street":           "လမ်းမြေပုံ",
    "map.style.satellite":        "ဂြိုဟ်တုပုံ",
    "map.style.dark":             "မှောင်မိုက်ပုံစံ",
    "map.nearest":                "သင်နှင့်အနီးဆုံးတောင်ထွတ်:",

    /* weather */
    "weather.title":              "လမ်းကြောင်းနှင့်တောင်ထွတ်များအတွက် တိုက်ရိုက်ရာသီဥတု",
    "weather.subtitle":           "Open-Meteo မှ ၇ ရက် ခန့်မှန်းချက်။ မထွက်ခွာမီ အခြေအနေများကို ကြည့်ရှုရန် တောင်ထွတ်တစ်ခုကို ရွေးချယ်ပါ။",
    "weather.filter_placeholder": "🔍 ရှာဖွေရန် ရိုက်ထည့်ပါ…",
    "weather.refresh":            "↻ ပြန်ဆွဲ",
    "weather.loading":            "လက်ရှိအခြေအနေများ ဆွဲနေသည်…",
    "weather.featured":           "အထူးလမ်းကြောင်းများ",
    "weather.all_peaks_group":    "တောင်ထွတ်အားလုံး (အမြင့်အလိုက်)",
    "weather.now.conditions":     "အခြေအနေ",
    "weather.now.temp":           "အပူချိန်",
    "weather.now.feels":          "ခံစားရသော",
    "weather.now.humidity":       "စိုထိုင်းဆ",
    "weather.now.wind":           "လေ",
    "weather.now.pressure":       "ဖိအား",

    /* trails */
    "trails.title":               "အထူးလမ်းကြောင်းများ",
    "trails.subtitle":            "မြန်မာ့ထင်ရှားသော တောင်တန်းများ၏ ရွေးချယ်ထားသော ရက်ပေါင်းများစွာ ခရီးစဉ်များ။",
    "trails.full_page":           "📖 အပြည့်အစုံ →",
    "trails.weather_btn":         "☁ ရာသီဥတု",
    "trails.days_suffix":         "ရက်",
    "trails.gain_suffix":         "မီတာ တက်",

    /* safety */
    "safety.title":               "ဘေးကင်းရေးနှင့် ခွင့်ပြုချက်များ",
    "safety.subtitle":            "မြန်မာ့မြင့်မားသော တောင်များသည် လေးစားမှု လိုအပ်သည်။ မထွက်ခွာမီ ဖတ်ပါ။",
    "safety.permits.title":       "🪪 ခွင့်ပြုချက်များ",
    "safety.permits.text":        "ကချင်ပြည်နယ်၊ ပူတာအိုသို့ သွားရောက်မည့် နိုင်ငံခြားသား တောင်တက်သမားများသည် ဟိုတယ်နှင့်ခရီးသွားလာရေး ဝန်ကြီးဌာနမှ ခွင့်ပြုချက်နှင့် မှတ်ပုံတင်ထားသော လမ်းပြတစ်ဦး လိုအပ်သည်။ စီစဉ်ရန် ၄-၆ ပတ် လိုအပ်သည်။",
    "safety.seasons.title":       "🌧 ရာသီများ",
    "safety.seasons.text":        "အကောင်းဆုံးအချိန်: အောက်တိုဘာမှ မတ်လ (ခြောက်သွေ့ရာသီ)။ မိုးရာသီ (မေ–စက်တင်ဘာ) သည် မြောက်ပိုင်းလမ်းကြောင်းများတွင် မြေပြိုခြင်းနှင့် မြေနိမ့်ပိုင်းတောတွင် မြွေသိုးများ ဖြစ်ပေါ်စေသည်။ ၄,၀၀၀ မီတာအထက် နိုဝင်ဘာ–ဖေဖော်ဝါရီ နှင်းကျသည်။",
    "safety.altitude.title":      "⛑ အမြင့်",
    "safety.altitude.text":       "၂,၅၀၀ မီတာအထက်တွင် ကိုယ်ခံအား ပြုပြင်ပါ။ ၈၀၀ မီတာတိုင်း နားရက်များ ထည့်ပါ။ Diamox၊ SpO₂ မော်နီတာ သယ်ဆောင်ပြီး HACE/HAPE လက္ခဏာများကို သိရှိပါ။",
    "safety.comms.title":         "📡 ဆက်သွယ်ရေး",
    "safety.comms.text":          "ပူတာအိုနောက် မိုဘိုင်းအချက်ပြ ပြတ်တောက်သည်။ ဂြိုဟ်တုဆက်သွယ်ရေး ပစ္စည်း (Garmin inReach / Zoleo) သယ်ဆောင်ပါ။ မထွက်ခွာမီ မြန်မာတောင်တက်အဖွဲ့ချုပ်တွင် မှတ်ပုံတင်ပါ။",
    "safety.health.title":        "🦟 ကျန်းမာရေး",
    "safety.health.text":         "နယ်စပ်ဒေသများတွင် ၁,၅၀၀ မီတာအောက်တွင် ငှက်ဖျားရှိသည်။ DEET၊ ငှက်ဖျားကာကွယ်ဆေးများ ယူဆောင်ပါ။",
    "safety.wildlife.title":      "🐅 တောတွင်းသတ္တဝါ",
    "safety.wildlife.text":       "ကချင်တောများတွင် တိမ်ကျားသစ်၊ နေဝါနှင့် မြွေဟောက်များ ရှိသည်။ အစားအသောက်များကို အနံ့မထွက်သော အိတ်များတွင် သိမ်းပါ။",

    "safety.permits.link1":       "မြန်မာ့ ခရီးသွားလုပ်ငန်း (အကျဉ်း)",
    "safety.permits.link2":       "ခါကာဘိုရာဇီ တောင်တက်သမိုင်း",
    "safety.seasons.link1":       "Open-Meteo ခန့်မှန်းချက်",
    "safety.seasons.link2":       "မြန်မာ့ ရာသီဥတု",
    "safety.altitude.link1":      "အမြင့်ဝေဒနာ",
    "safety.altitude.link2":      "HAPE — လက္ခဏာနှင့် ကုသနည်း",
    "safety.comms.link1":         "Garmin (inReach)",
    "safety.comms.link2":         "Zoleo",
    "safety.comms.link3":         "ဂြိုဟ်တုဆက်သွယ်ရေး ပစ္စည်း",
    "safety.health.link1":        "ကမ္ဘာ့ ကျန်းမာရေး အဖွဲ့",
    "safety.health.link2":        "ငှက်ဖျား — လက္ခဏာနှင့် ကာကွယ်နည်း",
    "safety.wildlife.link1":      "IUCN Red List",
    "safety.wildlife.link2":      "မြန်မာ့ တောရိုင်းတိရိစ္ဆာန်များ",

    /* gear */
    "gear.title":                 "ပစ္စည်းစာရင်း",
    "gear.subtitle":              "ပစ္စည်းများကို သယ်ဆောင်ပြီး အမှန်ခြစ်ပါ — တိုးတက်မှုကို ဤစက်ပစ္စည်းတွင် သိမ်းဆည်းသည်။",
    "gear.reset":                 "စာရင်းပြန်စတင်",
    "gear.packed_of":             "သယ်ပြီး",

    /* calculator */
    "calc.title":                 "ကိုယ်ခံအား ပြုပြင်ခြင်း တွက်ချက်စက်",
    "calc.subtitle":              "'အမြင့်တက်၊ နိမ့်တွင်အိပ်' နည်းအတိုင်း ဘေးကင်းသော တက်ရက်များ ခန့်မှန်းခြင်း။",
    "calc.start":                 "စတင်သည့်အမြင့် (မီတာ)",
    "calc.target":                "ပန်းတိုင်တောင်ထွတ် (မီတာ)",
    "calc.rate":                  "၂,၅၀၀ မီတာအထက် နေ့စဉ် တက်နှုန်း (မီတာ/ရက်)",
    "calc.btn":                   "ရက်များ ခန့်မှန်း",

    /* footer */
    "footer.copyright":           "တောင်တက်သမားများအတွက် တောင်တက်သမားများက ဖန်တီးသည်။",
    "footer.disclaimer":          "⚠ အချက်အလက်များသည် ပညာရေးအတွက်သာ။ ခရီးမသွားမီ ဒေသခံလမ်းပြများ၊ သံရုံးများနှင့် မြန်မာတောင်တက်အဖွဲ့ချုပ်နှင့် အမြဲစစ်ဆေးပါ။",
    "footer.back_top":            "↑ ထိပ်ဆုံးသို့",

    /* peak page */
    "peakpage.loading":           "တောင်ထွတ်အချက်အလက် ဆွဲနေသည်…",
    "peakpage.not_found.title":   "တောင်ထွတ် မတွေ့ပါ",
    "peakpage.not_found.text":    "URL ထဲက တောင်ထွတ် ID သည် ဒေတာဘေ့စ်တွင် မရှိပါ။",
    "peakpage.qs.elev":           "အမြင့်",
    "peakpage.qs.rank":           "နိုင်ငံအဆင့်",
    "peakpage.qs.diff":           "ခက်ခဲမှု",
    "peakpage.qs.season":         "အကောင်းဆုံးရာသီ",
    "peakpage.overview":          "ခြုံငုံ",
    "peakpage.wiki.title":        "📖 ဝီကီပီးဒီးယားမှ",
    "peakpage.wiki.read":         "ဝီကီပီးဒီးယားတွင် ဆောင်းပါးအပြည့်အစုံ ဖတ်ရန် →",
    "peakpage.wiki.unavailable":  "ဤတောင်ထွတ်အတွက် ဝီကီပီးဒီးယားဆောင်းပါး မရှိပါ။",
    "peakpage.wiki.search":       "ဝီကီပီးဒီးယားတွင် ရှာရန် →",
    "peakpage.location":          "တည်နေရာ",
    "peakpage.gpx":               "⬇ GPX မှတ်ပုံတင်",
    "peakpage.photos":            "ဓာတ်ပုံများ",
    "peakpage.photos.loading":    "Wikimedia Commons မှ ဓာတ်ပုံများ ဆွဲနေသည်…",
    "peakpage.photos.credit":     "ဓာတ်ပုံများ © Wikimedia Commons မှ ပါဝင်ထည့်သွင်းသူများ။",
    "peakpage.weather_now":       "လက်ရှိ ရာသီဥတု",
    "peakpage.forecast":          "၇-ရက် ခန့်မှန်းချက်",
    "peakpage.detailed":          "အသေးစိတ်အချက်အလက်",
    "peakpage.climate":           "ရာသီဥတုနှင့် ရာသီ",
    "peakpage.nearby":            "အနီးဆုံးတောင်ထွတ်များ",
    "peakpage.before_you_go":     "မထွက်ခွာမီ",

    /* trail page */
    "trailpage.loading":          "လမ်းကြောင်းအချက်အလက် ဆွဲနေသည်…",
    "trailpage.not_found.title":  "လမ်းကြောင်း မတွေ့ပါ",
    "trailpage.not_found.text":   "URL ထဲက လမ်းကြောင်း ID သည် မရှိပါ။",
    "trailpage.qs.duration":      "ကြာချိန်",
    "trailpage.qs.distance":      "အကွာအဝေး",
    "trailpage.qs.gain":          "အမြင့်တက်ခြင်း",
    "trailpage.qs.diff":          "ခက်ခဲမှု",
    "trailpage.qs.season":        "အကောင်းဆုံးရာသီ",
    "trailpage.qs.summit":        "တောင်ထွတ်",
    "trailpage.about":            "ဤလမ်းကြောင်းအကြောင်း",
    "trailpage.cost":             "ခန့်မှန်း ကုန်ကျစရိတ်",
    "trailpage.permit":           "ခွင့်ပြုချက် လိုသလား?",
    "trailpage.guide":            "လမ်းပြ လိုသလား?",
    "trailpage.permit.yes":       "⚠ လိုသည်",
    "trailpage.permit.no":        "မလိုပါ",
    "trailpage.guide.rec":        "အကြံပြုသည်",
    "trailpage.guide.opt":        "မလိုအပ်",
    "trailpage.route_map":        "လမ်းကြောင်းမြေပုံ",
    "trailpage.route_gpx":        "⬇ လမ်းကြောင်း GPX",
    "trailpage.elev_profile":     "အမြင့်ပုံစံ",
    "trailpage.itinerary":        "နေ့စဉ်အစီအစဉ်",
    "trailpage.permits_access":   "ခွင့်ပြုချက်နှင့် ဝင်ရောက်မှု",
    "trailpage.weather_start":    "လမ်းကြောင်းအစ ရာသီဥတု",
    "trailpage.weather_end":      "တောင်ထွတ်တွင် ရာသီဥတု",
    "trailpage.highlights":       "ထူးခြားချက်များ",
    "trailpage.hazards":          "ဘေးအန္တရာယ်များ",
    "trailpage.photos":           "လမ်းကြောင်းတစ်လျှောက် ဓာတ်ပုံများ",
    "trailpage.further_reading":  "နောက်ထပ်ဖတ်ရှုရန်",

    /* common dynamic strings */
    "day.today":                  "ယနေ့",
    "day.mon":                    "တနင်္လာ",
    "day.tue":                    "အင်္ဂါ",
    "day.wed":                    "ဗုဒ္ဓဟူး",
    "day.thu":                    "ကြာသပတေး",
    "day.fri":                    "သောကြာ",
    "day.sat":                    "စနေ",
    "day.sun":                    "တနင်္ဂနွေ",

    "data.elev":                  "အမြင့်",
    "data.rank":                  "နိုင်ငံအဆင့်",
    "data.region":                "ဒေသ",
    "data.diff":                  "ခက်ခဲမှု",
    "data.lat":                   "လတ္တီတွဒ်",
    "data.lon":                   "လောင်ဂျီတွဒ်",
    "data.utm":                   "UTM",
    "data.climate":               "ရာသီဥတုဇုန်",
    "data.summit_temp":           "ထွတ်အပူချိန် ခန့်မှန်း",
    "data.pressure":              "လေထုဖိအား",
    "data.best_season":           "အကောင်းဆုံးရာသီ",
    "data.permit":                "ခွင့်ပြုချက် လိုသည်",
    "data.permit.yes":            "လိုသည် — ဟိုတယ်ဝန်ကြီးဌာန ခွင့်ပြုချက် + လမ်းပြ",
    "data.permit.rec":            "အကြံပြုသည်",
    "data.summit_temp.range":     "နှစ်စဉ်အပိုင်းအခြား",

    "climate.nival":              "ရေခဲ/နှင်းဇုန်",
    "climate.nival.desc":         "အမြဲ နှင်းဖုံး; နှင်းတန်းအထက် တစ်နှစ်ပတ်လုံး အေးခဲသည်။",
    "climate.alpine":             "အယ်လ်ပိုင်း",
    "climate.alpine.desc":        "သစ်မရှိသော တွန်ဒရာ; ခြောက်သွေ့ရာသီ၌ပင် ည အေးခဲသည်။",
    "climate.subalpine":          "အယ်လ်ပိုင်းနောက်ခံ",
    "climate.subalpine.desc":     "သစ်ပင်နုနု၊ ဂျိုဒို; နိုဝင်ဘာ–ဖေဖော်ဝါရီ နှင်းကျနိုင်သည်။",
    "climate.montane":            "တောင်တန်း တိမ်တော",
    "climate.montane.desc":       "မှိုဖုံး အစိမ်းရင့်တော; မိုးရာသီ စိုစွတ်သည်။",
    "climate.lower_montane":      "အောက်ပိုင်းတောင်တန်း",
    "climate.lower_montane.desc": "ရောနှောရွက်ပြန့်တော; တစ်နှစ်ပတ်လုံး အေးမြ၊ မိုးရာသီတွင် မြွေသိုးများ။",
    "climate.tropical":           "အပူပိုင်းခြေရင်း",
    "climate.tropical.desc":      "ပူပြင်းသော နိမ့်ပိုင်းတော; နယ်စပ်ဒေသများတွင် ငှက်ဖျား။",

    "climate.recommended":        "အကြံပြုသောအချိန်:",
    "climate.monsoon_warn":       "မိုးရာသီ သတိပေးချက်:",
    "climate.monsoon_text":       "မေ–စက်တင်ဘာသည် မြောက်ပိုင်းလမ်းကြောင်းများတွင် မြေပြိုခြင်းနှင့် မြေနိမ့်ပိုင်းတောတွင် မြွေသိုးများ ဖြစ်ပေါ်စေသည်။ ကချင်လမ်းကြောင်းများ ဖြတ်သန်းမရနိုင်ပါ။",
    "climate.snowline":           "နှင်းတန်း:",
    "climate.snowline_text":      "၃,၀၀၀ မီတာအထက် နိုဝင်ဘာ–ဖေဖော်ဝါရီ နှင်းကျသည်။ ခါကာဘို/ဂမ်လန် တောင်တန်းတွင် ~၄,၈၀၀ မီတာအထက် အမြဲ နှင်းဖုံးသည်။",
    "climate.altitude":           "အမြင့်ဝေဒနာ:",
    "climate.altitude_text":      "၂,၅၀၀ မီတာအထက် ကိုယ်ခံအား ပြုပြင်ပါ။ ၈၀၀ မီတာတိုင်း နားရက် ထည့်ပါ။ HACE/HAPE လက္ခဏာများ သိရှိပါ။",

    "byg.crampons":               "ရေခဲထောက်၊ ရေခဲပုဆိန်နှင့် ကြိုး ယူဆောင်ပါ; နည်းပညာ တောင်တက်အတွေ့အကြုံ လိုသည်",
    "byg.diamox":                 "Diamox + SpO₂ မော်နီတာ; ကိုယ်ခံအား ပြုပြင်ရေး အရေးကြီး",
    "byg.sleeping_bag":           "−၁၀°C အောက် အအေးခံအိပ်အိတ်",
    "byg.sat_messenger":          "ဂြိုဟ်တုဆက်သွယ်ရေး (Garmin inReach / Zoleo) — ပူတာအိုနောက် ဖုန်းမသုံးရ",
    "byg.permit":                 "မှတ်ပုံတင်လမ်းပြ + ဟိုတယ်ဝန်ကြီးဌာန ခွင့်ပြုချက် (၄-၆ ပတ်ကြို လျှောက်ပါ)",
    "byg.insurance":              "အမြင့်တောင်တက်နှင့် ရဟတ်ယာဉ်ပါ အာမခံ",
    "byg.zone_permit":            "ကန့်သတ်ဇုန်အတွက် ထပ်ခွင့်ပြုချက်",
    "byg.malaria":                "ငှက်ဖျား ကာကွယ်ဆေး (နယ်စပ်ဒေသ)",
    "byg.cash":                   "ဒေါ်လာ + ကျပ် ငွေသား — အဓိကမြို့များမှ ပြင်ပတွင် ATM နည်းသည်",

    "nearby.away":                "ကီလိုမီတာ အကွာ",
    "trailpage.day":              "ရက်",
    "trailpage.terrain":          "မြေပြင်:",
    "trailpage.permit_card.yes":  "🛂 ခွင့်ပြုချက် လိုသည်",
    "trailpage.permit_card.no":   "✅ အထူး ခွင့်ပြုချက် မလိုပါ",
    "trailpage.guide_text":       "လမ်းပြ:",
    "trailpage.guide.yes_text":   "မဖြစ်မနေ သို့မဟုတ် အကြံပြုသည် — နိုင်ငံခြားသား တောင်တက်သမားများ လမ်းပြ လိုသည်။",
    "trailpage.guide.no_text":    "မလိုအပ်ပါ — ထင်ရှားသော အပိုင်းများတွင် တစ်ဦးတည်း သွားနိုင်သည်။",
    "trailpage.season":           "အကောင်းဆုံးရာသီ:",
    "trailpage.cost_label":       "ခန့်မှန်း ကုန်ကျစရိတ်:",

    "elev.total":                 "စုစုပေါင်း အကွာအဝေး:",
    "elev.range":                 "အမြင့်အပိုင်းအခြား:",
    "elev.gain":                  "စုစုပေါင်း တက်ခြင်း:",

    "calc.already":               "အမြင့်တွင် ရှိနေပြီ",
    "calc.already_text":          "ပန်းတိုင်သည် စတင်သည့်အမြင့်ထက် မမြင့်ပါ။",
    "calc.result.title":          "ခန့်မှန်း ဇယား",
    "calc.note":                  "⚠ ခန့်မှန်းသာ — ရာသီဥတု၊ ကြံ့ခိုင်မှု၊ ဝန်ထုပ်အလိုက် ပြင်ဆင်ပါ။",

    /* ---------- toolkit ---------- */
    "toolkit.title":              "တောင်တက်သမား ကိရိယာ",
    "toolkit.subtitle":           "ထွက်ခွာရန် စီစဉ်ရေး ကိရိယာများနှင့် လမ်းခရီး ကိုးကားချက်များ။",
    "toolkit.tab.sun":            "☀ နေနှင့်လ",
    "toolkit.tab.pace":           "⏱ ခရီးနှုန်း",
    "toolkit.tab.compass":        "🧭 အိမ်မြှောင်",
    "toolkit.tab.convert":        "🔄 ပြောင်းရန်",
    "toolkit.tab.hydration":      "💧 ရေ",
    "toolkit.tab.sos":            "🆘 SOS",
    "toolkit.tab.phrases":        "💬 စကားလုံး",

    "toolkit.sun.heading":        "နေထွက် နေဝင် နှင့် လ၏ အပိုင်း",
    "toolkit.sun.location":       "တည်နေရာ",
    "toolkit.sun.date":           "ရက်စွဲ",
    "toolkit.sun.sunrise":        "နေထွက်",
    "toolkit.sun.sunset":         "နေဝင်",
    "toolkit.sun.daylight":       "နေ့အလင်း",
    "toolkit.sun.civilDawn":      "မိုးသောက်",
    "toolkit.sun.civilDusk":      "မိုးချုပ်",
    "toolkit.sun.solar_noon":     "ဆယ်ထွတ်",
    "toolkit.sun.golden":         "ရွှေနာရီ",
    "toolkit.sun.moon":           "လ",
    "toolkit.sun.illuminated":    "လင်းသည်",

    "moon.new":                   "လကွယ်",
    "moon.waxcres":               "လသန်း လ",
    "moon.firstq":                "ပထမ လေးပုံတစ်ပုံ",
    "moon.waxgib":                "လသန်း ဖောင်း",
    "moon.full":                  "လပြည့်",
    "moon.wangib":                "လဆုတ် ဖောင်း",
    "moon.lastq":                 "နောက်ဆုံး လေးပုံတစ်ပုံ",
    "moon.wancres":               "လဆုတ်",

    "toolkit.pace.heading":       "ခရီးနှုန်းနှင့် အချိန် ခန့်မှန်း (Naismith)",
    "toolkit.pace.help":          "အကွာအဝေး၊ အမြင့်တက်ခြင်းနှင့် လမ်းလျှောက်နှုန်းအလိုက် တောင်တက်ချိန် ခန့်မှန်းပါ။",
    "toolkit.pace.distance":      "အကွာအဝေး (km)",
    "toolkit.pace.gain":          "အမြင့်တက် (မီတာ)",
    "toolkit.pace.speed":         "ပြန့်ရာတွင် နှုန်း (km/h)",
    "toolkit.pace.fitness":       "ကြံ့ခိုင်မှု",
    "toolkit.pace.fit.high":      "မြင့်မား (မြန်ဆန်)",
    "toolkit.pace.fit.normal":    "သာမန်",
    "toolkit.pace.fit.low":       "နုပျို / လေးသော ဝန်ထုပ်",
    "toolkit.pace.time":          "စုစုပေါင်း အချိန်",
    "toolkit.pace.flat":          "ပြန့်ပိုင်း",
    "toolkit.pace.climb":         "တက်ပိုင်း",
    "toolkit.pace.avg":           "ပျမ်းမျှနှုန်း",
    "toolkit.pace.note":          "နားရက်နှင့် ဓာတ်ပုံအတွက် ၃၀–၆၀ မိနစ် ထပ်ပေါင်းပါ။ ဆင်းချိန်ကို မလျှော့ပါနှင့်။",

    "toolkit.compass.heading":    "အိမ်မြှောင်",
    "toolkit.compass.help":       "ဖုန်းပေါ်တွင်သာ။ စက်၏ အာရုံခံကိရိယာများ အသုံးပြုသည်။",
    "toolkit.compass.start":      "အိမ်မြှောင် ဖွင့်ရန်",
    "toolkit.compass.heading_unit":"°",
    "toolkit.compass.error":      "ဤစက်တွင် အိမ်မြှောင် မရှိပါ။ Magnetometer ပါသော ဖုန်းတွင် ဖွင့်ပါ။",

    "toolkit.convert.heading":    "ယူနစ် ပြောင်းကိရိယာ",

    "toolkit.hydration.heading":  "နေ့စဉ် ရေနှင့် ကယ်လိုရီ လိုအပ်ချက်",
    "toolkit.hydration.help":     "လမ်းပေါ်တွင် တစ်နေ့စာ ရေနှင့် စွမ်းအင် ခန့်မှန်းပါ။",
    "toolkit.hydration.weight":   "ကိုယ်အလေးချိန် (ကီလို)",
    "toolkit.hydration.hours":    "တောင်တက်ချိန် (နာရီ)",
    "toolkit.hydration.intensity":"ပင်ပန်းနိုင်မှု",
    "toolkit.hydration.light":    "ပေါ့ပါး",
    "toolkit.hydration.moderate": "အလယ်အလတ်",
    "toolkit.hydration.heavy":    "ပင်ပန်း (မတ်စောက် / အမြင့်)",
    "toolkit.hydration.temp":     "အပူချိန် (°C)",
    "toolkit.hydration.water":    "ရေ",
    "toolkit.hydration.calories": "ကယ်လိုရီ",
    "toolkit.hydration.carbs":    "ကာဗိုဟိုက်ဒရိတ်",
    "toolkit.hydration.sodium":   "ဆိုဒီယမ်",
    "toolkit.hydration.note":     "၂,၅၀၀ မီတာအထက် တက်တိုင်း ၁,၀၀၀ မီတာအတွက် ၀.၅ လီတာ ထပ်ပေါင်းပါ။",

    "toolkit.sos.heading":            "အရေးပေါ် အချက်ပြများနှင့် ကိုးကားချက်",
    "toolkit.sos.whistle":            "📯 ဝီစီ (နိုင်ငံတကာ)",
    "toolkit.sos.whistle.text":       "မိနစ်တိုင်း ပြန်လုပ်ပါ။ နိုင်ငံတကာ အရေးပေါ် အချက်ပြ။",
    "toolkit.sos.whistle.alpine":     "အယ်လ်ပိုင်း တောင်တက် အရေးပေါ်။",
    "toolkit.sos.light":              "🔦 မီး / မှန်",
    "toolkit.sos.light.text":         "တို သုံးကြိမ်၊ ရှည် သုံးကြိမ်၊ တို သုံးကြိမ်။ နား။ ပြန်လုပ်။",
    "toolkit.sos.ground":             "🛬 မြေပြင်မှ လေယာဉ်သို့ အချက်ပြ",
    "toolkit.sos.ground.v":           "အကူအညီ လိုသည်",
    "toolkit.sos.ground.x":           "ဆေးကုသမှု လိုသည်",
    "toolkit.sos.ground.arrow":       "သွားသည့်အရပ်",
    "toolkit.sos.fire":               "🔥 အချက်ပြ မီးပုံ",
    "toolkit.sos.fire.text":          "သုံးပုံကို တြိဂံပုံစံ (၃၀ မီတာ ခြားပြီး) နိုင်ငံတကာ အရေးပေါ် အချက်ပြ။",
    "toolkit.sos.numbers":            "📞 အရေးပေါ် နံပါတ်များ",
    "toolkit.sos.numbers.police":     "ရဲ (မြန်မာ)",
    "toolkit.sos.numbers.ambulance":  "လူနာတင်ယာဉ် / မီးသတ်",
    "toolkit.sos.numbers.note":       "ပူတာအိုနောက် ဖုန်းမသုံးရ။ ဂြိုဟ်တုဆက်သွယ်ရေး သယ်ပါ။",
    "toolkit.sos.heli":               "🚁 ရဟတ်ယာဉ် အချက်ပြ",
    "toolkit.sos.heli.yes":           "လက်နှစ်ဖက် မြှောက်",
    "toolkit.sos.heli.yes.text":      "ရသည် / ဆယ်ပါ",
    "toolkit.sos.heli.no":            "လက်တစ်ဖက် မြှောက်၊ တစ်ဖက် ချ",
    "toolkit.sos.heli.no.text":       "မလိုပါ / မဆင်းပါနှင့်",

    "toolkit.phrases.heading":    "တောင်တက်သမားများအတွက် မြန်မာစကား",
    "toolkit.phrases.help":       "🔊 ကို နှိပ်၍ နားထောင်ပါ။ စက်တွင် မြန်မာ အသံ ရှိပါက မြန်မာ၊ မရှိပါက ရိုမန် အသံအဖြတ်ကို ဖတ်ပြသည်။",
    "toolkit.phrases.speak.aria": "အသံထွက် ဖွင့်ရန်",
    "toolkit.phrases.speak.native":   "မြန်မာ အသံထွက် ဖွင့်ရန်",
    "toolkit.phrases.speak.fallback": "ရိုမန် အသံအဖြတ်ကို ဖတ်ပြ (စက်တွင် မြန်မာ အသံ မရှိ)",
    "toolkit.phrases.unsupported":    "ဤ ဘရောက်ဇာတွင် Speech synthesis အသုံးပြုမရပါ။",
  }
};

/* ====== Wikipedia helpers ======
   The Burmese edition of Wikipedia (my.wikipedia.org) has dedicated
   articles for many Myanmar landmarks. When the UI is in Burmese mode
   we prefer those; English is the universal fallback.                */
function wikiBaseUrl(lang) {
  const l = lang || getLang();
  return l === "my" ? "https://my.wikipedia.org" : "https://en.wikipedia.org";
}

/* Pick the best Wikipedia article title for an item given the active lang.
   Priority order in Burmese mode: explicit wiki_my → name_my → wiki → name.
   In English: wiki → name (spaces → underscores).                     */
function localizedWikiTitle(item, lang) {
  const l = lang || getLang();
  if (l === "my") {
    if (item.wiki_my) return item.wiki_my;
    if (item.name_my) return item.name_my.replace(/ /g, "_");
  }
  if (item.wiki) return item.wiki;
  return (item.name || "").replace(/ /g, "_");
}

/* Fetch a Wikipedia REST page-summary, preferring the current language
   edition and gracefully falling back to English.
   Returns { data, lang, title } or null if no article found anywhere. */
async function fetchWikipediaSummary(item) {
  const tryOrder = getLang() === "my" ? ["my", "en"] : ["en"];
  for (const l of tryOrder) {
    const title = localizedWikiTitle(item, l);
    if (!title) continue;
    try {
      const res = await fetch(
        `${wikiBaseUrl(l)}/api/rest_v1/page/summary/${encodeURIComponent(title)}`
      );
      if (!res.ok) continue;
      const data = await res.json();
      if (data.type === "disambiguation" || !data.extract) continue;
      return { data, lang: l, title };
    } catch { /* try next */ }
  }
  return null;
}

/* Burmese names for regions — used by region filter */
const REGION_MY = {
  "Kachin":       "ကချင်",
  "Sagaing":      "စစ်ကိုင်း",
  "Chin":         "ချင်း",
  "Shan":         "ရှမ်း",
  "Kayin":        "ကရင်",
  "Kayah":        "ကယား",
  "Mon":          "မွန်",
  "Mandalay":     "မန္တလေး",
  "Bago":         "ပဲခူး",
  "Rakhine":      "ရခိုင်",
  "Tanintharyi":  "တနင်္သာရီ",
};
function localizeRegion(region) {
  return getLang() === "my" ? (REGION_MY[region] || region) : region;
}

/* Apply translations on first load (before page-specific JS may need t()) */
if (typeof window !== "undefined") {
  document.documentElement.lang = getLang();
  document.documentElement.classList.add(getLang() === "my" ? "lang-my" : "lang-en");
}
