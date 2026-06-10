/* =================================================================
   Shared peak dataset for Peaks of Myanmar.
   Loaded by both the main index page and the per-peak detail page.
   ================================================================= */

/* For real summits with Wikipedia articles, set wiki: "Article_Title"
   (with underscores). Leave empty/undefined when no article exists.   */
const PEAKS = [
  // ===== Kachin / Eastern Himalaya =====
  { name: "Hkakabo Razi",      name_my: "ခါကာဘိုရာဇီ", region: "Kachin",  elev: 5881, lat: 28.330, lon: 97.526, diff: "extreme", wiki: "Hkakabo_Razi", wiki_my: "ခါကာဘိုရာဇီ", info: "Myanmar's & SE Asia's highest peak. Technical glacial ascent from Putao, ~45 days round-trip.", info_my: "မြန်မာနှင့် အရှေ့တောင်အာရှ၏ အမြင့်ဆုံးတောင်ထွတ်။ ပူတာအိုမှ ရေခဲမြစ်တက်ရသော အလွန်ခက်ခဲသည့်ခရီး၊ ~၄၅ ရက်ခန့်။" },
  { name: "Gamlang Razi",      name_my: "ဂမ်လန်ရာဇီ", region: "Kachin",  elev: 5870, lat: 28.293, lon: 97.450, diff: "extreme", wiki: "Gamlang_Razi", wiki_my: "ဂမ်လန်ရာဇီ", info: "Second-highest; first climbed 2013. Ice-axe and crampon route via Tahawndam.", info_my: "ဒုတိယ အမြင့်ဆုံး; ၂၀၁၃ တွင် ပထမဆုံးတက်နိုင်ခဲ့သည်။ တာဟွန်ဒမ်လမ်းကြောင်းမှ ရေခဲတူး တက်ရသည်။" },
  { name: "Dindaw Razi",       region: "Kachin",  elev: 5500, lat: 28.220, lon: 97.480, diff: "extreme", info: "Glaciated north-Kachin peak; rarely attempted, no fixed route." },
  { name: "Phongun Razi",      region: "Kachin",  elev: 4830, lat: 27.620, lon: 97.290, diff: "hard",    info: "Non-technical trek from Naung Mung; classic 14-day Putao approach." },
  { name: "Madwe Razi",        region: "Kachin",  elev: 4775, lat: 27.480, lon: 97.180, diff: "hard",    info: "Rhododendron forest below 3000m; rocky scramble to summit ridge." },
  { name: "Sumprabum Bum",     region: "Kachin",  elev: 4612, lat: 26.540, lon: 97.620, diff: "hard",    info: "Remote sub-range east of Sumprabum; jungle approach, leech-heavy below 2000m." },
  { name: "Hponkan Razi",      region: "Kachin",  elev: 4521, lat: 27.890, lon: 97.350, diff: "hard",    info: "Sister summit to Phongun; combined trek possible in 18 days." },
  { name: "Naw Bum",           region: "Kachin",  elev: 4392, lat: 26.310, lon: 96.940, diff: "hard",    info: "Snow-line peak west of Putao valley." },
  { name: "Kumon Bum",         region: "Kachin",  elev: 4276, lat: 26.080, lon: 96.450, diff: "hard",    info: "Highest of the Kumon Range; bamboo forest approach." },
  { name: "Tama Bum",          region: "Kachin",  elev: 4185, lat: 27.110, lon: 97.040, diff: "hard",    info: "Open meadow camps above 3500m; clouded leopard sightings reported." },
  { name: "Sharaw Bum",        region: "Kachin",  elev: 4090, lat: 26.730, lon: 96.880, diff: "hard",    info: "Frequently mist-shrouded ridgeline." },
  { name: "Hkrang Bum",        region: "Kachin",  elev: 3982, lat: 26.420, lon: 96.700, diff: "hard",    info: "Conical peak visible from Putao airfield." },
  { name: "Lang Bum",          region: "Kachin",  elev: 3915, lat: 25.980, lon: 96.330, diff: "hard",    info: "Rocky summit block requires Class 3 scrambling." },
  { name: "Hpunwa Bum",        region: "Kachin",  elev: 3870, lat: 25.760, lon: 96.580, diff: "mod",     info: "Gentle ridge walk, popular 5-day acclimatisation trek." },
  { name: "Nam Tamai Peak",    region: "Kachin",  elev: 3820, lat: 28.020, lon: 97.660, diff: "hard",    info: "Above the Nam Tamai river headwaters." },
  { name: "Adung Long Peak",   region: "Kachin",  elev: 3795, lat: 28.150, lon: 97.700, diff: "hard",    info: "Approach via the historic Kingdon-Ward route." },
  { name: "Tarung Hka Peak",   region: "Kachin",  elev: 3740, lat: 27.300, lon: 96.920, diff: "hard",    info: "Source-water peak of the Tarung Hka tributary." },
  { name: "Seinghku Peak",     region: "Kachin",  elev: 3680, lat: 28.040, lon: 97.880, diff: "hard",    info: "Border ridge with Yunnan; permit-sensitive zone." },
  { name: "Pangwa Peak",       region: "Kachin",  elev: 3610, lat: 25.640, lon: 98.200, diff: "mod",     info: "Above the Pangwa gem-mining valley." },
  { name: "Chipwi Bum",        region: "Kachin",  elev: 3540, lat: 26.020, lon: 98.450, diff: "mod",     info: "Roadhead at Chipwi; 3-day trek." },

  // ===== Sagaing / Naga Hills =====
  { name: "Saramati",          name_my: "ဆရာမတိ", region: "Sagaing", elev: 3826, lat: 25.733, lon: 95.033, diff: "hard",    wiki: "Saramati", wiki_my: "ဆရာမတိတောင်", info: "Highest in the Naga Hills, on Indian border. Approach from Lahe; 6 days return.", info_my: "နဂါးတောင်တန်း၏ အမြင့်ဆုံး၊ အိန္ဒိယနယ်စပ်တွင်ရှိသည်။ လဟေမှစတင်တက်ရသည်၊ ၆ ရက်ခရီး။" },
  { name: "Mount Kennedy",     region: "Sagaing", elev: 2704, lat: 23.317, lon: 94.117, diff: "mod",     info: "Triangulation peak of the Patkai range." },
  { name: "Loi-leng",          region: "Sagaing", elev: 2630, lat: 25.450, lon: 95.180, diff: "mod",     info: "Bamboo forest ridge, Naga homestay possible at Donhe." },
  { name: "Mount Wuntho",      region: "Sagaing", elev: 2515, lat: 23.890, lon: 95.700, diff: "mod",     info: "Granite massif rising from the Chindwin basin." },
  { name: "Khampat Peak",      region: "Sagaing", elev: 2380, lat: 23.610, lon: 94.180, diff: "mod",     info: "Tea-cultivation slopes; cultural visits to Tangkhul Naga villages." },
  { name: "Tamanthi Peak",     region: "Sagaing", elev: 2310, lat: 25.290, lon: 95.290, diff: "mod",     info: "Above the Tamanthi Wildlife Sanctuary; tiger reserve." },
  { name: "Mawlaik Highland",  region: "Sagaing", elev: 2245, lat: 23.640, lon: 94.420, diff: "mod",     info: "Rolling ridge walk through teak forest." },
  { name: "Homalin Peak",      region: "Sagaing", elev: 2180, lat: 24.870, lon: 94.910, diff: "mod",     info: "River-port access from Homalin on the Chindwin." },
  { name: "Lahe Crest",        region: "Sagaing", elev: 2120, lat: 25.760, lon: 95.310, diff: "mod",     info: "Gateway summit to Naga Self-Administered Zone." },
  { name: "Nanyun Peak",       region: "Sagaing", elev: 2060, lat: 26.610, lon: 95.420, diff: "mod",     info: "Northernmost Naga summit; January Naga New Year festival nearby." },

  // ===== Chin State =====
  { name: "Nat Ma Taung",      name_my: "နတ်မတောင်", region: "Chin",    elev: 3070, lat: 21.230, lon: 93.910, diff: "mod",     wiki: "Nat_Ma_Taung", wiki_my: "နတ်မတောင်", info: "Mt Victoria. UNESCO biosphere candidate; jeep + 6h hike from Kampetlet.", info_my: "မစ်တာ ဗစ်တိုးရီးယား။ ယူနက်စကို ဇီဝနယ်မြေ အလားအလာ; ကန်ပက်လက်မှ ဂျစ်ကား + ၆ နာရီ လမ်းလျှောက်။" },
  { name: "Mount Khaw Nu Soum",region: "Chin",    elev: 3060, lat: 23.020, lon: 93.690, diff: "mod",     info: "Northernmost Chin summit; bird-watcher's paradise." },
  { name: "Loi Twi",           region: "Chin",    elev: 2700, lat: 22.460, lon: 93.840, diff: "mod",     info: "Pine-clad ridge; Hakha home-stay base." },
  { name: "Rung Klang",        region: "Chin",    elev: 2660, lat: 21.910, lon: 93.580, diff: "mod",     info: "Sacred Chin summit, traditional bamboo shelters on route." },
  { name: "Boi Pi",            region: "Chin",    elev: 2598, lat: 22.180, lon: 93.660, diff: "mod",     info: "Granite tor with 360° Chindwin Valley views." },
  { name: "Surbung Peak",      region: "Chin",    elev: 2520, lat: 22.730, lon: 93.520, diff: "mod",     info: "Open grassland summit, suitable for first-time trekkers." },
  { name: "Tipi Mual",         region: "Chin",    elev: 2470, lat: 23.180, lon: 93.760, diff: "mod",     info: "Limestone karst; cave system at base." },
  { name: "Falam Heights",     region: "Chin",    elev: 2430, lat: 22.910, lon: 93.690, diff: "easy",    info: "Day walk from Falam town, well-maintained track." },
  { name: "Lungtak Peak",      region: "Chin",    elev: 2385, lat: 22.640, lon: 93.450, diff: "mod",     info: "Rhododendron blooms in March." },
  { name: "Cawngthia",         region: "Chin",    elev: 2340, lat: 21.870, lon: 93.760, diff: "easy",    info: "Family-friendly hike from Mindat." },
  { name: "Mount Bweinu",      region: "Chin",    elev: 2295, lat: 22.080, lon: 93.940, diff: "easy",    info: "Pine forest viewpoint over Pakokku plains." },
  { name: "Kanpetlet Crest",   region: "Chin",    elev: 2250, lat: 21.190, lon: 94.040, diff: "easy",    info: "Trailhead for Nat Ma Taung; coffee plantations." },
  { name: "Matupi Ridge",      region: "Chin",    elev: 2210, lat: 21.520, lon: 93.520, diff: "mod",     info: "Tattooed-face Chin villages along route." },

  // ===== Shan State =====
  { name: "Loi Lun",           region: "Shan",    elev: 2673, lat: 20.180, lon: 97.040, diff: "mod",     info: "Highest in central Shan; pine forest summit." },
  { name: "Loi Pangnao",       region: "Shan",    elev: 2563, lat: 21.910, lon: 99.180, diff: "mod",     info: "Above Kengtung; Akha hill-tribe villages." },
  { name: "Loi Mwe",           region: "Shan",    elev: 2490, lat: 21.260, lon: 99.870, diff: "mod",     info: "Old British hill station, colonial church ruin at base." },
  { name: "Loi Hsam Hsao",     region: "Shan",    elev: 2440, lat: 22.110, lon: 98.620, diff: "mod",     info: "Twin-peak summit ridge above Lashio." },
  { name: "Loi Mwetaw",        region: "Shan",    elev: 2390, lat: 20.730, lon: 97.290, diff: "easy",    info: "Day hike from Pinlaung." },
  { name: "Loi Sam Sip",       region: "Shan",    elev: 2360, lat: 20.470, lon: 96.910, diff: "easy",    info: "Gentle wildflower meadows." },
  { name: "Loi Mai",           region: "Shan",    elev: 2310, lat: 21.480, lon: 98.450, diff: "mod",     info: "Pa-O cultural villages on approach." },
  { name: "Loi Ling",          region: "Shan",    elev: 2280, lat: 22.300, lon: 98.180, diff: "mod",     info: "Pine plantations; Shan tea ceremony at base camp." },
  { name: "Loi Pa Hpe",        region: "Shan",    elev: 2240, lat: 20.640, lon: 96.770, diff: "easy",    info: "Limestone ridge above Pindaya caves." },
  { name: "Loi Hkam",          region: "Shan",    elev: 2210, lat: 21.050, lon: 97.430, diff: "easy",    info: "Sunrise viewpoint over Inle Lake." },
  { name: "Loi Maw",           region: "Shan",    elev: 2180, lat: 20.890, lon: 97.060, diff: "easy",    info: "Coffee plantation walk." },
  { name: "Loi Hkawng",        region: "Shan",    elev: 2150, lat: 22.480, lon: 99.020, diff: "mod",     info: "Border ridge with Yunnan." },
  { name: "Loi Maing",         region: "Shan",    elev: 2125, lat: 21.760, lon: 97.880, diff: "mod",     info: "Old gem-mining trail to summit." },
  { name: "Loi Hpa Hpawk",     region: "Shan",    elev: 2090, lat: 20.330, lon: 97.180, diff: "easy",    info: "Bamboo grove trail." },
  { name: "Loi Tao",           region: "Shan",    elev: 2060, lat: 22.640, lon: 98.910, diff: "easy",    info: "Easy ridge walk above Hsipaw." },
  { name: "Loi Sang",          region: "Shan",    elev: 2030, lat: 20.580, lon: 96.690, diff: "easy",    info: "Family hike near Kalaw." },
  { name: "Loi Khio",          region: "Shan",    elev: 2010, lat: 21.330, lon: 99.510, diff: "mod",     info: "Eastern Shan plateau; Akha homestay." },
  { name: "Loi Pang Tara",     region: "Shan",    elev: 1985, lat: 20.760, lon: 96.860, diff: "easy",    info: "Day trip from Kalaw–Inle trek." },
  { name: "Loi Tip",           region: "Shan",    elev: 1960, lat: 22.280, lon: 98.730, diff: "easy",    info: "Forested peak above Lashio road." },
  { name: "Loi Hsen Pan",      region: "Shan",    elev: 1935, lat: 20.090, lon: 96.480, diff: "easy",    info: "Sunrise from Heho area." },
  { name: "Loi Awn",           region: "Shan",    elev: 1910, lat: 21.580, lon: 97.690, diff: "easy",    info: "Tea estate trail." },
  { name: "Loi Khe",           region: "Shan",    elev: 1880, lat: 22.110, lon: 98.310, diff: "easy",    info: "Cycle-friendly approach road." },

  // ===== Kayah / Kayin / Mon =====
  { name: "Daw Na Range Peak", region: "Kayin",   elev: 2080, lat: 16.910, lon: 98.420, diff: "mod",     wiki: "Dawna_Range", info: "Limestone karst on Thai border." },
  { name: "Mount Zwegabin",    name_my: "ဇွဲကပင်တောင်", region: "Kayin",   elev: 723,  lat: 16.820, lon: 97.690, diff: "easy",    wiki: "Mount_Zwegabin", wiki_my: "ဇွဲကပင်တောင်", info: "Iconic limestone monolith above Hpa-An; 1.5h ascent.", info_my: "ဘားအံအထက်ရှိ ထင်ရှားသော ထုံးကျောက်တောင်ထွတ်; ၁.၅ နာရီ တက်ရသည်။" },
  { name: "Mount Hpan Pu",     region: "Kayin",   elev: 685,  lat: 16.850, lon: 97.640, diff: "easy",    info: "Cliff-side pagoda summit." },
  { name: "Loi Hkam Awng",     region: "Kayah",   elev: 2300, lat: 19.480, lon: 97.310, diff: "mod",     info: "Highest in Kayah; Kayan long-neck villages on approach." },
  { name: "Mount Daw Tama",    region: "Kayah",   elev: 2090, lat: 19.290, lon: 97.180, diff: "mod",     info: "Forest reserve, gibbon habitat." },
  { name: "Daw Tan Gyi",       region: "Kayah",   elev: 1940, lat: 19.610, lon: 97.420, diff: "mod",     info: "Trail from Loikaw." },
  { name: "Taung Kwe Peak",    region: "Mon",     elev: 580,  lat: 16.450, lon: 97.640, diff: "easy",    info: "Sandstone pillar summit above Loikaw plain." },
  { name: "Mount Kelasa",      region: "Mon",     elev: 1085, lat: 15.940, lon: 97.890, diff: "mod",     info: "Coastal range overlooking Andaman Sea." },
  { name: "Mount Nwa-La-Bo",   region: "Mon",     elev: 760,  lat: 16.730, lon: 97.880, diff: "easy",    info: "Boulder pagoda site near Mawlamyine." },

  // ===== Bago Yoma / Central Lowlands =====
  { name: "Mount Popa",        name_my: "ပုပ္ပါးတောင်", region: "Mandalay",elev: 1518, lat: 20.910, lon: 95.250, diff: "easy",    wiki: "Mount_Popa", wiki_my: "ပုပ္ပားတောင်", info: "Extinct volcano + Taung Kalat monastery; 777 steps to spirit shrine.", info_my: "မီးတောင်ငြိမ်နှင့် တောင်ကလပ်ဘုန်းတော်ကြီးကျောင်း; နတ်နန်းသို့ ၇၇၇ လှေကား။" },
  { name: "Popa Taung Kalat",  name_my: "ပုပ္ပါးတောင်ကလပ်", region: "Mandalay",elev: 737,  lat: 20.920, lon: 95.244, diff: "easy",    wiki: "Taung_Kalat", wiki_my: "တောင်ကလပ်", info: "Volcanic plug topped with golden stupa.", info_my: "ရွှေစေတီဖြင့် တည်ထောင်ထားသော မီးတောင်တိုင်။" },
  { name: "Bago Yoma Crest",   region: "Bago",    elev: 822,  lat: 19.180, lon: 95.760, diff: "easy",    wiki: "Bago_Yoma", info: "Highest of the Bago Yoma central ridge." },
  { name: "Mount Shwedaung",   region: "Bago",    elev: 690,  lat: 18.700, lon: 95.620, diff: "easy",    info: "Forest reserve walk." },
  { name: "Pegu Yoma Peak",    region: "Bago",    elev: 645,  lat: 18.960, lon: 95.840, diff: "easy",    info: "Teak forest trail." },
  { name: "Mount Kyaiktiyo",   name_my: "ကျိုက်ထီးရိုးတောင်", region: "Mon",     elev: 1100, lat: 17.480, lon: 97.100, diff: "easy",    wiki: "Kyaiktiyo_Pagoda", wiki_my: "ကျိုက်ထီးရိုးဘုရား", info: "Golden Rock pilgrimage summit.", info_my: "ရွှေကျောက်တုံး ဘုရားဖူးတောင်ထွတ်။" },
  { name: "Thandaung Peak",    region: "Kayin",   elev: 1750, lat: 19.020, lon: 96.690, diff: "mod",     info: "Coffee hill station, old British road." },
  { name: "Mount Pwe Kauk",    region: "Mandalay",elev: 1480, lat: 22.080, lon: 96.510, diff: "easy",    info: "Waterfall trail near Pyin Oo Lwin." },
  { name: "Mount Anisakan",    region: "Mandalay",elev: 1310, lat: 21.950, lon: 96.350, diff: "easy",    wiki: "Anisakan_Falls", info: "Plateau hike with three-tier waterfall." },

  // ===== Rakhine / Arakan Yoma =====
  { name: "Mount Victoria South",region: "Rakhine",elev: 2440,lat: 20.280, lon: 93.760, diff: "mod",     wiki: "Arakan_Mountains", info: "Southern Arakan Yoma high point." },
  { name: "Loi Ah",            region: "Rakhine", elev: 2150, lat: 20.640, lon: 93.580, diff: "mod",     info: "Coastal-side approach from Sittwe." },
  { name: "Arakan Crest",      region: "Rakhine", elev: 1980, lat: 19.870, lon: 93.690, diff: "mod",     info: "Misty cloud-forest peak." },
  { name: "Mount Maungmagan",  region: "Rakhine", elev: 1640, lat: 19.450, lon: 93.770, diff: "mod",     info: "Pristine forest, Asian elephant range." },
  { name: "Sittwe Highlands",  region: "Rakhine", elev: 1420, lat: 20.110, lon: 93.450, diff: "easy",    info: "Gentle coast-facing ridge." },
  { name: "Mount Aungban",     region: "Rakhine", elev: 1280, lat: 19.730, lon: 93.610, diff: "easy",    info: "Easy half-day walk." },
  { name: "Ramree Peak",       region: "Rakhine", elev: 950,  lat: 19.110, lon: 93.840, diff: "easy",    wiki: "Ramree_Island", info: "Island summit; saltwater crocodile habitat." },

  // ===== Tanintharyi (southern peninsula) =====
  { name: "Mount Myinmoletkat",region: "Tanintharyi",elev: 2080,lat: 13.450, lon: 98.880, diff: "mod",    wiki: "Myinmoletkat_Taung", info: "Highest in Tanintharyi; tropical rainforest." },
  { name: "Bilauktaung Crest", region: "Tanintharyi",elev: 1860,lat: 12.890, lon: 99.090, diff: "mod",    wiki: "Bilauktaung", info: "Thai border range, hornbill sightings." },
  { name: "Loi Hpapun",        region: "Tanintharyi",elev: 1620,lat: 13.110, lon: 98.640, diff: "mod",    info: "Pristine jungle; permits required." },
  { name: "Mount Dawei",       region: "Tanintharyi",elev: 1440,lat: 14.080, lon: 98.220, diff: "mod",    info: "Coastal-facing summit." },
  { name: "Mergui Peak",       region: "Tanintharyi",elev: 1290,lat: 12.430, lon: 98.610, diff: "mod",    wiki: "Mergui_Archipelago", info: "Above the Myeik archipelago." },
  { name: "Mount Pakchan",     region: "Tanintharyi",elev: 1150,lat: 10.480, lon: 98.640, diff: "mod",    info: "Southernmost named peak." },
  { name: "Lampi Crest",       region: "Tanintharyi",elev: 980, lat: 10.810, lon: 98.290, diff: "easy",   wiki: "Lampi_Island_Marine_National_Park", info: "Island peak in Lampi Marine Park." },
  { name: "Mount Yebyu",       region: "Tanintharyi",elev: 870, lat: 14.260, lon: 98.030, diff: "easy",   info: "Coastal viewpoint." },

  // ===== Additional summits =====
  { name: "Mindat Ridge",      region: "Chin",    elev: 2025, lat: 21.380, lon: 93.980, diff: "mod",     info: "Traditional face-tattoo Chin region." },
  { name: "Loi Mae",           region: "Shan",    elev: 1860, lat: 21.030, lon: 99.890, diff: "easy",    info: "Mekong-side trail." },
];

/* =================================================================
   FEATURED TRAILS — expanded with full itinerary, waypoints, hazards.
   Shared by index.html (cards) and trail.html (detail pages).
   ================================================================= */
const TRAILS = [
  {
    id: "putao-hkakabo",
    name: "Putao → Hkakabo Razi Base Camp",
    name_my: "ပူတာအို → ခါကာဘိုရာဇီ စခန်း",
    shortName: "Hkakabo Base Camp Expedition",
    shortName_my: "ခါကာဘို စခန်းခရီးစဉ်",
    shortDesc_my: "မြန်မာ့အမြင့်ဆုံးတောင်၏ ခြေရင်းသို့ မြောက်ပိုင်းခရီးစဉ်ကြီး။",
    icon: "🏔",
    region: "Kachin State (Northern Myanmar)",
    region_my: "ကချင်ပြည်နယ် (မြောက်ပိုင်းမြန်မာ)",
    days: "30-45", dist: 260, elevGain: 5400,
    season: "October – early March",
    difficulty: "extreme",
    peakRef: "Hkakabo Razi",
    startName: "Putao", endName: "Hkakabo Razi base camp",
    startLat: 27.350, startLon: 97.415,
    endLat: 28.330, endLon: 97.526,
    permitRequired: true,
    permitNote: "Foreigner Travel Permit from Ministry of Hotels & Tourism + Special Border Zone Permit. Apply 4–6 weeks ahead via a licensed operator. Independent travel not allowed.",
    guideRequired: true,
    cost: "USD 4,000–6,500 per person (with full porter + guide team)",
    shortDesc: "The legendary northern expedition to the foot of Southeast Asia's highest mountain.",
    desc: "A full month-plus committing expedition: Yangon flight to Putao, then a slow walk north through subtropical jungle, river crossings, Lisu villages, rhododendron forest and alpine meadows to the glacier moraine below Hkakabo Razi. Only fit, experienced trekkers should attempt — porters and a full support team are mandatory.",
    waypoints: [
      [27.350, 97.415, "Putao (airfield)", 400],
      [27.460, 97.420, "Machanbaw river crossing", 480],
      [27.620, 97.290, "Naung Mung (last village w/ road)", 650],
      [27.780, 97.350, "Hsutaw camp", 1200],
      [27.900, 97.400, "Wasandam village", 1620],
      [28.020, 97.460, "Tahawndam (last permanent settlement)", 2350],
      [28.150, 97.500, "Adung Long camp", 3100],
      [28.230, 97.520, "Lower glacier moraine", 4200],
      [28.290, 97.525, "Upper base camp", 4800],
      [28.330, 97.526, "Hkakabo summit (5,881 m)", 5881]
    ],
    stages: [
      { day: "1-2",   leg: "Yangon → Mandalay → Putao", activity: "Domestic flights, supply check", terrain: "Town" },
      { day: "3-5",   leg: "Putao → Machanbaw → Naung Mung", activity: "Jeep + walk through paddy & banana groves", terrain: "Subtropical lowland" },
      { day: "6-10",  leg: "Naung Mung → Hsutaw → Wasandam", activity: "Jungle approach, leech country, suspension bridges", terrain: "Dense forest 600-1800m" },
      { day: "11-15", leg: "Wasandam → Tahawndam", activity: "Last villages, Lisu cultural exchanges", terrain: "Mid-elevation forest 1800-2500m" },
      { day: "16-22", leg: "Tahawndam → Adung Long → moraine", activity: "Rhododendron → alpine, acclimatisation hikes", terrain: "Subalpine to alpine 2500-4200m" },
      { day: "23-28", leg: "Base camp setup + summit pushes", activity: "Glacier travel, crevasse navigation, summit attempts", terrain: "Glaciated, sub-zero" },
      { day: "29-45", leg: "Reverse journey to Putao", activity: "Same route back; buffer days for weather", terrain: "Variable" }
    ],
    highlights: [
      "Standing at the foot of Southeast Asia's highest peak",
      "Tahawndam — northernmost permanent settlement in Myanmar",
      "Encounters with Lisu hunter-gatherers",
      "Rhododendron blooms above 3,000 m (March)",
      "Possible sightings of takin, red panda, snow leopard sign"
    ],
    hazards: [
      "Crevasses on the Adung Long glacier — rope team required",
      "River crossings during snowmelt (March onwards)",
      "HACE/HAPE risk above 4,500 m",
      "Multi-day evacuation distance from any clinic",
      "Border-zone tensions — itinerary changes possible"
    ],
    wiki: "Hkakabo_Razi",
    wiki_my: "ခါကာဘိုရာဇီ"
  },
  {
    id: "saramati-naga",
    name: "Lahe → Saramati Naga Trail",
    name_my: "လဟေ → ဆရာမတိ နဂါးလမ်းကြောင်း",
    shortName: "Saramati Cultural Trek",
    shortName_my: "ဆရာမတိ ယဉ်ကျေးမှုခရီးစဉ်",
    shortDesc_my: "နဂါးတောင်တန်း၏ အမြင့်ဆုံးတောင်ထွတ်သို့ နဂါးရွာများ ဖြတ်သန်းသော ယဉ်ကျေးမှုခရီးစဉ်။",
    icon: "🌿",
    region: "Sagaing Region (Naga Self-Administered Zone)",
    region_my: "စစ်ကိုင်းတိုင်း (နဂါးကိုယ်ပိုင်အုပ်ချုပ်ခွင့်ရဇုန်)",
    days: "6-8", dist: 85, elevGain: 2900,
    season: "November – early March",
    difficulty: "hard",
    peakRef: "Saramati",
    startName: "Lahe", endName: "Saramati summit",
    startLat: 26.290, startLon: 95.300,
    endLat: 25.733, endLon: 95.033,
    permitRequired: true,
    permitNote: "Naga Self-Administered Zone permit (separate from MoHT). Apply via a Lahe-based operator 3+ weeks ahead.",
    guideRequired: true,
    cost: "USD 1,200–1,800 per person (incl. homestays)",
    shortDesc: "Cultural trek to the Naga Hills' highest summit, with overnight Naga village homestays.",
    desc: "A culturally rich trek that crosses several Naga sub-tribe territories (Tangkhul, Konyak, Heimi) before climbing the broad Saramati ridge on Myanmar's border with Nagaland, India. Homestays in bamboo longhouses, traditional headhunter history, and one of the most scenic dawn ridge walks in the country.",
    waypoints: [
      [26.290, 95.300, "Lahe (trailhead)", 1100],
      [26.180, 95.250, "Pansat village", 1400],
      [26.020, 95.180, "Donhe homestay", 1750],
      [25.880, 95.130, "Khampang ridge camp", 2400],
      [25.790, 95.080, "Saramati base camp", 3200],
      [25.733, 95.033, "Saramati summit (3,826 m)", 3826]
    ],
    stages: [
      { day: "1", leg: "Khamti → Lahe (jeep)", activity: "Road transfer + briefing", terrain: "Mixed road" },
      { day: "2", leg: "Lahe → Pansat", activity: "Easy walk through rice terraces", terrain: "Lower montane" },
      { day: "3", leg: "Pansat → Donhe", activity: "Konyak village stay; tattoo elders", terrain: "Forest ridge" },
      { day: "4", leg: "Donhe → Khampang", activity: "Climb through bamboo, pine; cold camp", terrain: "Subalpine" },
      { day: "5", leg: "Khampang → Base camp", activity: "Above tree line, exposed", terrain: "Alpine" },
      { day: "6", leg: "Summit day + descent to Donhe", activity: "Pre-dawn start, India views", terrain: "Alpine ridge" },
      { day: "7-8", leg: "Donhe → Lahe → Khamti", activity: "Reverse trek", terrain: "Mixed" }
    ],
    highlights: [
      "Homestays with Konyak headhunter-era elders",
      "Saramati summit views over Indian Nagaland",
      "Naga New Year festival (early January, if timed right)",
      "Tangkhul Naga textiles in Lahe market"
    ],
    hazards: [
      "Inter-village conflicts can close trails — guide must check ahead",
      "No medical evac options past Lahe",
      "Slippery moss-covered logs on ridge approach",
      "Cold (-5°C) at Khampang & base camp"
    ],
    wiki: "Saramati",
    wiki_my: "ဆရာမတိတောင်"
  },
  {
    id: "victoria-chin",
    name: "Kanpetlet → Mt Victoria (Nat Ma Taung) Loop",
    name_my: "ကန်ပက်လက် → နတ်မတောင် ပတ်လမ်း",
    shortName: "Mt Victoria Loop",
    shortName_my: "နတ်မတောင် ပတ်လမ်း",
    shortDesc_my: "ဂျိုဒိုပန်းများ ဖြတ်သန်းပြီး မြန်မာ့ ၃,၀၀၀ မီတာ တောင်ထွတ်တစ်ခုသို့ ထင်ရှားသော ချင်းပြည်နယ်ခရီး။",
    icon: "🌸",
    region: "Chin State (Southern Chin Hills)",
    region_my: "ချင်းပြည်နယ် (တောင်ပိုင်းချင်းတောင်တန်း)",
    days: "3-4", dist: 42, elevGain: 1700,
    season: "October – April",
    difficulty: "mod",
    peakRef: "Nat Ma Taung",
    startName: "Kanpetlet", endName: "Nat Ma Taung summit + return",
    startLat: 21.180, startLon: 94.030,
    endLat: 21.230, endLon: 93.910,
    permitRequired: false,
    permitNote: "No special permit needed; standard tourist visa is sufficient. Park entry fee USD 10 at Mindat gate.",
    guideRequired: true,
    cost: "USD 350–550 per person",
    shortDesc: "Classic Chin State trek through rhododendron forest to Myanmar's most accessible 3,000 m peak.",
    desc: "The most popular high-elevation trek for first-time visitors. Jeep transfer from Bagan to Kanpetlet (5 hrs), then a steady climb through endemic rhododendron forest and giant trees to the rocky 3,070 m summit of Nat Ma Taung — known by the British as Mt Victoria. Late March brings spectacular flower blooms.",
    waypoints: [
      [21.180, 94.030, "Kanpetlet (trailhead)", 1400],
      [21.200, 93.990, "Forest camp 1", 1950],
      [21.215, 93.950, "Ridge junction", 2400],
      [21.230, 93.910, "Nat Ma Taung summit (3,070 m)", 3070],
      [21.250, 93.940, "Descent via north ridge", 2200],
      [21.190, 93.960, "Mindat village", 1500]
    ],
    stages: [
      { day: "1", leg: "Bagan → Kanpetlet by jeep", activity: "Briefing + village walk", terrain: "Road" },
      { day: "2", leg: "Kanpetlet → forest camp", activity: "Steady climb, tree species briefing", terrain: "Cloud forest 1400-1950m" },
      { day: "3", leg: "Camp → summit → north descent", activity: "Pre-dawn summit, sunrise over Bagan plains", terrain: "Subalpine 1950-3070m" },
      { day: "4", leg: "Mindat → Bagan", activity: "Cultural visit to tattooed-face Chin women's villages", terrain: "Road" }
    ],
    highlights: [
      "Endemic rhododendron blooms (March–April)",
      "360° views from summit — Bagan plain to Bay of Bengal",
      "Tattooed-face Chin elders in Mindat villages",
      "Chin honey & buckwheat moonshine tasting",
      "Rare Mt Victoria babbler (endemic bird)"
    ],
    hazards: [
      "Sudden mist on summit ridge — compass useful",
      "Frosty nights below 0°C in January at camp",
      "Steep loose scree on north descent"
    ],
    wiki: "Nat_Ma_Taung",
    wiki_my: "နတ်မတောင်"
  },
  {
    id: "kalaw-inle",
    name: "Kalaw → Inle Lake",
    name_my: "ကလောမြို့ → အင်းလေးကန်",
    shortName: "Kalaw–Inle Classic Trek",
    shortName_my: "ကလော–အင်းလေး ထင်ရှားသောခရီး",
    shortDesc_my: "မြန်မာ့ ထင်ရှားသောခရီးစဉ် — ပအိုဝ်းနှင့် ဓနုရွာများ ဖြတ်သန်းပြီး အင်းလေးကန် ဖြတ်လှေတင်အဆုံး။",
    icon: "🚶",
    region: "Shan State (Central Shan Plateau)",
    region_my: "ရှမ်းပြည်နယ် (ရှမ်းကုန်းပြင်မြင့်အလယ်)",
    days: "3", dist: 62, elevGain: 900,
    season: "Year-round (best Nov–Feb)",
    difficulty: "easy",
    peakRef: "Loi Hkam",
    startName: "Kalaw", endName: "Nyaungshwe (Inle)",
    startLat: 20.640, startLon: 96.560,
    endLat: 20.660, endLon: 96.910,
    permitRequired: false,
    permitNote: "No permit needed. Pay USD 13 Inle Zone fee at the lake.",
    guideRequired: false,
    cost: "USD 90–150 per person",
    shortDesc: "Myanmar's most popular trek — three days through Pa-O & Danu villages ending with a boat ride across Inle Lake.",
    desc: "A gentle, culturally rewarding walk from the old hill station of Kalaw down to the floating gardens of Inle Lake. Overnight stays in Pa-O villages and a monastery dormitory; tea, rice and bean fields throughout. Friendly enough for beginners, scenic enough for repeat visitors.",
    waypoints: [
      [20.640, 96.560, "Kalaw (trailhead)", 1320],
      [20.620, 96.640, "Pattu Pauk Pa-O village", 1240],
      [20.610, 96.730, "Konehla overnight", 1180],
      [20.590, 96.810, "Sankar monastery dorm", 1090],
      [20.580, 96.880, "Indein (lake-side ruin)", 880],
      [20.660, 96.910, "Nyaungshwe (boat finish)", 880]
    ],
    stages: [
      { day: "1", leg: "Kalaw → Konehla", activity: "Pine forest then rice terraces", terrain: "Rolling 1200-1400m" },
      { day: "2", leg: "Konehla → Sankar monastery", activity: "Pa-O & Danu villages, tea breaks", terrain: "Rolling farmland" },
      { day: "3", leg: "Sankar → Indein → Inle boat", activity: "Ancient stupa ruins; 1-hr boat across lake", terrain: "Lake-side path + boat" }
    ],
    highlights: [
      "Pa-O community lunches",
      "Indein stupa complex — hundreds of crumbling pagodas",
      "Final boat ride past floating tomato farms",
      "Shan noodle & tea-leaf salad at every stop"
    ],
    hazards: [
      "Slippery clay paths after rain (May–Oct)",
      "Mosquitoes near lake — repellent useful",
      "Sun exposure on exposed ridges"
    ],
    wiki: "Inle_Lake",
    wiki_my: "အင်းလေးကန်"
  },
  {
    id: "popa-volcano",
    name: "Mount Popa Pilgrim Trail",
    name_my: "ပုပ္ပါးတောင် ဘုရားဖူးလမ်း",
    shortName: "Mount Popa Day Hike",
    shortName_my: "ပုပ္ပါးတောင် တစ်နေ့ခရီး",
    shortDesc_my: "မြန်မာ့ အထွတ်အမြတ်ဆုံး နတ်နန်းတစ်ခုသို့ ၇၇၇ လှေကား တက်ရသည်။",
    icon: "🛕",
    region: "Mandalay Region (Central Dry Zone)",
    region_my: "မန္တလေးတိုင်း (အလယ်ပိုင်းခြောက်သွေ့ဇုန်)",
    days: "1", dist: 8, elevGain: 700,
    season: "Year-round",
    difficulty: "easy",
    peakRef: "Mount Popa",
    startName: "Popa village", endName: "Taung Kalat summit shrine",
    startLat: 20.910, startLon: 95.250,
    endLat: 20.920, endLon: 95.244,
    permitRequired: false,
    permitNote: "No permit. Small donation at the shrine. Modest dress required for monastery summit.",
    guideRequired: false,
    cost: "USD 25–60 (incl. transport from Bagan)",
    shortDesc: "777 steps up an extinct volcanic plug to one of Myanmar's holiest Nat spirit shrines.",
    desc: "Half-day excursion combining geology and folk religion. From Bagan it's a 1.5-hr drive to Popa village; from there a short walk to the base of Taung Kalat, then the iconic barefoot climb of 777 steps (mind the macaques) to the golden monastery on the summit. The larger Mount Popa proper (1,518 m) sits behind and can be added as a second day.",
    waypoints: [
      [20.890, 95.235, "Popa Mountain Resort", 800],
      [20.910, 95.250, "Taung Kalat base shrine", 740],
      [20.917, 95.245, "Mid-stairs nat shrine", 950],
      [20.920, 95.244, "Summit monastery (737 m peak)", 1100],
      [20.910, 95.230, "Mount Popa proper summit (optional, 1,518 m)", 1518]
    ],
    stages: [
      { day: "1 (half)", leg: "Bagan → Popa village → Taung Kalat", activity: "Drive + 30 min ascent of 777 stairs", terrain: "Stone steps" },
      { day: "1 (extension)", leg: "Optional Mount Popa proper", activity: "Forest trail + ridge walk, 4-5 hrs", terrain: "Volcanic ridge" }
    ],
    highlights: [
      "Spectacular volcanic plug rising from dry plains",
      "Nat (spirit) shrines & ritual offerings",
      "Macaque encounters (keep food hidden)",
      "Sunset views over the Bagan plain"
    ],
    hazards: [
      "Aggressive macaques — do not feed",
      "Slippery stone steps after rain",
      "Heat & sun exposure at midday"
    ],
    wiki: "Mount_Popa",
    wiki_my: "ပုပ္ပားတောင်"
  },
  {
    id: "zwegabin-karst",
    name: "Zwegabin Karst Day Hike",
    name_my: "ဇွဲကပင် တောင်တက်",
    shortName: "Mount Zwegabin Ascent",
    shortName_my: "ဇွဲကပင်တောင် တက်ခြင်း",
    shortDesc_my: "ထိုင်းနယ်စပ်အနီး ၇၂၃ မီတာ ထုံးကျောက်တောင် တက်ခြင်း — တောင်ပိုင်းမြန်မာ၏ အကောင်းဆုံးအမြင်များ။",
    icon: "🪨",
    region: "Kayin State (Hpa-An area)",
    region_my: "ကရင်ပြည်နယ် (ဘားအံဒေသ)",
    days: "1", dist: 6, elevGain: 700,
    season: "November – April",
    difficulty: "mod",
    peakRef: "Mount Zwegabin",
    startName: "Lumbini Garden", endName: "Zwegabin summit pagoda",
    startLat: 16.800, startLon: 97.685,
    endLat: 16.820, endLon: 97.690,
    permitRequired: false,
    permitNote: "No permit. Modest dress required to enter summit pagoda compound.",
    guideRequired: false,
    cost: "USD 15–35 (incl. transport from Hpa-An)",
    shortDesc: "A steep two-hour climb up an iconic 723 m limestone monolith for one of the best views in southern Myanmar.",
    desc: "Mt Zwegabin rises like a tooth from the rice paddies south of Hpa-An. The standard route starts at Lumbini Garden (1,100 Buddha statues at the base) and climbs concrete steps and rocky scrambles to a small monastery on the summit. Steep — gain 700 m in under 3 km — but well-marked. Sleep at the summit dorm to catch sunrise.",
    waypoints: [
      [16.800, 97.685, "Lumbini Garden trailhead", 30],
      [16.810, 97.687, "First viewpoint", 280],
      [16.815, 97.689, "Mid-mountain shrine", 480],
      [16.820, 97.690, "Summit pagoda (723 m)", 723]
    ],
    stages: [
      { day: "1", leg: "Hpa-An → Lumbini Garden", activity: "Drive + trail briefing", terrain: "Road + flat" },
      { day: "1", leg: "Ascent (2-2.5 hrs)", activity: "Steep stone steps + rock", terrain: "Limestone karst" },
      { day: "1 (optional)", leg: "Summit dorm overnight", activity: "Sunrise + descent next morning", terrain: "Summit ridge" }
    ],
    highlights: [
      "Iconic karst monolith setting",
      "Monkey-lined trail near the top",
      "Sunrise from summit dorm",
      "1,100 Buddha statues at base"
    ],
    hazards: [
      "Hot, exposed midday climb",
      "Aggressive monkeys near food",
      "Slippery rock after rain"
    ],
    wiki: "Mount_Zwegabin",
    wiki_my: "ဇွဲကပင်တောင်"
  },
  {
    id: "phongun-razi",
    name: "Naung Mung → Phongun Razi",
    name_my: "နောင်မွန် → ဖုန်ဂွန်ရာဇီ",
    shortName: "Phongun Razi Trek",
    shortName_my: "ဖုန်ဂွန်ရာဇီ ခရီးစဉ်",
    shortDesc_my: "ခါကာဘိုရာဇီ၏ နည်းပညာမလို နောက်တစ်ရွေးချယ်စရာ — ရေခဲမြစ်စည်းသို့ မီတာ ၄,၈၃၀ တောင်ထွတ်။",
    icon: "❄️",
    region: "Kachin State (Eastern Himalayan foothills)",
    region_my: "ကချင်ပြည်နယ် (အရှေ့ဟိမဝန္တာ ခြေရင်း)",
    days: "14", dist: 120, elevGain: 4400,
    season: "November – February",
    difficulty: "hard",
    peakRef: "Phongun Razi",
    startName: "Naung Mung", endName: "Phongun Razi summit",
    startLat: 27.450, startLon: 97.290,
    endLat: 27.620, endLon: 97.290,
    permitRequired: true,
    permitNote: "MoHT permit + Putao zone permit. No special mountaineering permit needed.",
    guideRequired: true,
    cost: "USD 2,200–3,000 per person",
    shortDesc: "Non-technical alternative to Hkakabo Razi — snow-line summit reached without ropes or crampons.",
    desc: "The most popular high-altitude trek in Kachin. From Putao you drive to Naung Mung, then walk north through Rawang villages, mid-elevation forest and finally exposed snowy ridges to a 4,830 m summit — the highest non-technical peak in Myanmar. Spectacular views of Hkakabo and Gamlang massifs from the top.",
    waypoints: [
      [27.450, 97.290, "Naung Mung", 650],
      [27.500, 97.295, "Wansaung village", 1100],
      [27.540, 97.292, "Tazu Bum camp", 1800],
      [27.575, 97.291, "Sumra forest camp", 2700],
      [27.600, 97.290, "Alpine meadow camp", 3700],
      [27.610, 97.290, "Snowline high camp", 4400],
      [27.620, 97.290, "Phongun Razi summit (4,830 m)", 4830]
    ],
    stages: [
      { day: "1-2", leg: "Yangon → Putao → Naung Mung", activity: "Flights + jeep transfer", terrain: "Travel" },
      { day: "3-5", leg: "Naung Mung → Tazu Bum", activity: "Rawang village stays, jungle approach", terrain: "Forest 650-1800m" },
      { day: "6-8", leg: "Tazu Bum → Sumra → meadow camp", activity: "Steep climb through cloud forest", terrain: "Cloud forest 1800-3700m" },
      { day: "9-10", leg: "Acclimatisation rest day + carry up", activity: "Day hikes around meadow", terrain: "Alpine" },
      { day: "11", leg: "Meadow → high camp", activity: "Above tree line, snow possible", terrain: "Snow 3700-4400m" },
      { day: "12", leg: "Summit day", activity: "Pre-dawn start, 5-7 hrs to top", terrain: "Snow & rock 4400-4830m" },
      { day: "13-14", leg: "Reverse descent to Putao", activity: "Fast descent", terrain: "Variable" }
    ],
    highlights: [
      "Highest summit in Myanmar without crampons or rope",
      "Direct views of Hkakabo & Gamlang Razi from top",
      "Rawang village cultural exchanges",
      "Possible snow leopard tracks at high camp"
    ],
    hazards: [
      "Altitude sickness above 3,500 m — acclimatisation days non-negotiable",
      "Frostbite risk on summit ridge — full mitts essential",
      "Multi-day evacuation from high camp",
      "January cold: -15°C at high camp not unusual"
    ],
    wiki: "Phongun_Razi"
  },
  {
    id: "kyaiktiyo",
    name: "Golden Rock Pilgrim Walk",
    name_my: "ရွှေကျောက်တုံး ဘုရားဖူးခရီး",
    shortName: "Kyaiktiyo Pilgrim Trail",
    shortName_my: "ကျိုက်ထီးရိုး ဘုရားဖူးလမ်း",
    shortDesc_my: "ကျိုက်ထီးရိုးတောင်ပေါ်ရှိ ထူးခြားသော ရွှေချကျောက်တုံးသို့ ဘုရားဖူးခရီး။",
    icon: "🪙",
    region: "Mon State",
    region_my: "မွန်ပြည်နယ်",
    days: "1", dist: 11, elevGain: 1100,
    season: "November – March",
    difficulty: "easy",
    peakRef: "Mount Kyaiktiyo",
    startName: "Kinpun base camp", endName: "Kyaiktiyo Pagoda (Golden Rock)",
    startLat: 17.420, startLon: 97.080,
    endLat: 17.480, endLon: 97.100,
    permitRequired: false,
    permitNote: "No permit; foreigner camera fee 6,000 kyat at the top.",
    guideRequired: false,
    cost: "USD 20–50",
    shortDesc: "Spiritual walk (or truck ride) to the gravity-defying gilded boulder atop Mt Kyaiktiyo.",
    desc: "Most pilgrims take the open-truck shuttle from Kinpun, but walking the 11 km old trail is a more atmospheric option. Pine forest, prayer stops, and at the top one of the country's most iconic sights — a granite boulder gilded in gold leaf, perched precariously on a cliff edge.",
    waypoints: [
      [17.420, 97.080, "Kinpun base camp", 200],
      [17.440, 97.090, "First rest pavilion", 580],
      [17.460, 97.095, "Yathae Taung viewpoint", 870],
      [17.480, 97.100, "Kyaiktiyo Pagoda (Golden Rock, 1,100 m)", 1100]
    ],
    stages: [
      { day: "1 (early)", leg: "Kinpun → walk or truck up", activity: "Pilgrim ascent, ~4 hrs walking", terrain: "Steep paved road + steps" },
      { day: "1 (afternoon)", leg: "Summit visit & meditation", activity: "Gold-leaf offerings (men only)", terrain: "Summit shrine" },
      { day: "1 (evening)", leg: "Descent or overnight at summit lodge", activity: "Truck descent or sunrise stay", terrain: "Road" }
    ],
    highlights: [
      "Sunset & sunrise glow on the Golden Rock",
      "Pilgrim atmosphere especially during Tabaung festival (March)",
      "Forest temples along the trail",
      "Mon traditional snacks at Kinpun"
    ],
    hazards: [
      "Crowds during festival weeks",
      "Steep paved road — slippery when wet",
      "Truck shuttle is rough — back/neck injuries possible"
    ],
    wiki: "Kyaiktiyo_Pagoda",
    wiki_my: "ကျိုက်ထီးရိုးဘုရား"
  }
];

function findTrailById(id) {
  return TRAILS.find(t => t.id === id);
}

/* ---------- Shared helpers ---------- */
function slugify(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function findPeakBySlug(slug) {
  return PEAKS.find(p => slugify(p.name) === slug);
}

function peakRank(peak) {
  const sorted = PEAKS.slice().sort((a,b) => b.elev - a.elev);
  return sorted.indexOf(peak) + 1;
}

function nearestPeaks(peak, n = 5) {
  const toRad = x => x * Math.PI / 180;
  const R = 6371;
  return PEAKS
    .filter(p => p !== peak)
    .map(p => {
      const dLat = toRad(p.lat - peak.lat);
      const dLon = toRad(p.lon - peak.lon);
      const a = Math.sin(dLat/2)**2 +
                Math.cos(toRad(peak.lat)) * Math.cos(toRad(p.lat)) *
                Math.sin(dLon/2)**2;
      return { peak: p, km: 2 * R * Math.asin(Math.sqrt(a)) };
    })
    .sort((a,b) => a.km - b.km)
    .slice(0, n);
}

/* Climate zone by elevation — returns translation keys so the caller can
   localise. Use `name` / `desc` to display the resolved strings. */
function climateZone(elev) {
  let key;
  if (elev >= 5000)      key = "nival";
  else if (elev >= 4000) key = "alpine";
  else if (elev >= 3000) key = "subalpine";
  else if (elev >= 2000) key = "montane";
  else if (elev >= 1000) key = "lower_montane";
  else                   key = "tropical";
  const tFn = (typeof t === "function") ? t : (k => k);
  return {
    key,
    name: tFn(`climate.${key}`),
    desc: tFn(`climate.${key}.desc`),
  };
}

/* Best season recommendation — returns translated string if i18n is loaded */
function bestSeason(peak) {
  const isMy = (typeof getLang === "function" && getLang() === "my");
  if (isMy) {
    if (peak.elev >= 4500) return "နိုဝင်ဘာ – ဖေဖော်ဝါရီ (ခြောက်သွေ့သော်လည်း ရေခဲဘေး တစ်နှစ်ပတ်လုံး)";
    if (peak.elev >= 3000) return "အောက်တိုဘာ – မတ် (ခြောက်သွေ့ရာသီ; နိုဝင်ဘာ–ဖေဖော်ဝါရီ နှင်းကျနိုင်)";
    if (peak.elev >= 1500) return "အောက်တိုဘာ – ဧပြီ";
    return "နိုဝင်ဘာ – ဖေဖော်ဝါရီ (အေးပြီး ခြောက်သွေ့); မေ–စက်တင်ဘာ မိုးရာသီကို ရှောင်ပါ";
  }
  if (peak.elev >= 4500) return "November – February (dry, but glacier hazards persist all year)";
  if (peak.elev >= 3000) return "October – March (dry season; possible snow Nov–Feb)";
  if (peak.elev >= 1500) return "October – April";
  return "November – February (cool & dry); avoid May–Sept monsoon";
}

if (typeof module !== "undefined") module.exports = { PEAKS, TRAILS, slugify, findPeakBySlug, findTrailById, peakRank, nearestPeaks, climateZone, bestSeason };
