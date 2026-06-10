/* =================================================================
   Peaks of Myanmar — interactive hiking guide
   ================================================================= */

/* ---------- 1. DATA ----------
   The PEAKS array and shared helpers (slugify, findPeakBySlug, etc.)
   live in data.js. It MUST be loaded before this file in index.html. */

/* ---------- 2. TRAILS data — defined in data.js (TRAILS) ---------- */

/* ---------- 3. GEAR checklist data ---------- */
const GEAR = {
  "Clothing": ["Base layers (merino)", "Insulated jacket", "Rain shell", "Trekking trousers", "Sun hat", "Beanie", "Gloves (liner + shell)", "Hiking socks (×4)"],
  "Footwear": ["Waterproof boots", "Camp sandals", "Gaiters", "Microspikes (>4000m)"],
  "Sleeping": ["−10°C sleeping bag", "Sleeping pad", "Tent footprint", "Bivy sack"],
  "Navigation": ["Topo map", "Compass", "GPS device", "Sat messenger (inReach)", "Power bank 20000mAh"],
  "Safety": ["First-aid kit", "Diamox (altitude)", "SpO₂ monitor", "Headlamp + spare batteries", "Whistle", "Emergency bivy", "Water purifier"],
  "Kitchen": ["Stove + fuel", "Lighter ×2", "Pot + mug", "5L water bag", "Trail snacks"],
  "Permits & Docs": ["Passport copy", "MoHT permit", "Insurance certificate", "Cash (USD + kyat)"],
};

/* ---------- 4. STATE ---------- */
const state = {
  search: "",
  region: "",
  sort: "elev-desc",
  filtered: [],
  map: null,
  markers: [],
  tileLayer: null,
};

/* ---------- 5. UTILITIES ---------- */
const $  = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

function diffLabel(d) {
  return t("diff." + d) || d;
}

/* Localised short weekday name for the 7-day forecast */
function localizeDayShort(date, isToday) {
  if (isToday) return t("day.today");
  const keys = ["day.sun","day.mon","day.tue","day.wed","day.thu","day.fri","day.sat"];
  return t(keys[date.getDay()]);
}
function diffClass(d) {
  return { easy: "diff-easy", mod: "diff-mod", hard: "diff-hard", extreme: "diff-extreme" }[d] || "diff-mod";
}
function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371, toRad = x => x * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/* ---------- 6. PEAK LIST RENDERING ---------- */
function buildRegionFilter() {
  const sel = $("#regionFilter");
  // Clear out all options except the "All regions" placeholder
  Array.from(sel.querySelectorAll("option")).forEach(o => {
    if (o.value) o.remove();
  });
  const regions = [...new Set(PEAKS.map(p => p.region))].sort();
  regions.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = localizeRegion(r);
    sel.appendChild(opt);
  });
}

function applyFilters() {
  let list = PEAKS.slice();

  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.name_my && p.name_my.toLowerCase().includes(q)) ||
      p.region.toLowerCase().includes(q) ||
      localizeRegion(p.region).toLowerCase().includes(q)
    );
  }
  if (state.region) {
    list = list.filter(p => p.region === state.region);
  }
  switch (state.sort) {
    case "elev-asc":  list.sort((a,b) => a.elev - b.elev); break;
    case "name":      list.sort((a,b) => locField(a, "name").localeCompare(locField(b, "name"))); break;
    case "diff":      {
      const order = { easy: 1, mod: 2, hard: 3, extreme: 4 };
      list.sort((a,b) => order[a.diff] - order[b.diff]);
      break;
    }
    default:          list.sort((a,b) => b.elev - a.elev);
  }
  state.filtered = list;
  renderPeaks();
}

function renderPeaks() {
  const grid = $("#peaksGrid");
  grid.innerHTML = "";
  state.filtered.forEach((p) => {
    const rank = peakRank(p);
    const slug = slugify(p.name);
    const li = document.createElement("li");
    li.className = "peak-card";
    li.setAttribute("role", "button");
    li.setAttribute("tabindex", "0");
    li.dataset.peak = p.name;
    li.innerHTML = `
      <span class="peak-rank">#${rank}</span>
      <h3>${locField(p, "name")}</h3>
      <p class="peak-region">${localizeRegion(p.region)} ${t("peaks.region_suffix")}</p>
      <div class="peak-meta">
        <div class="peak-elev">${p.elev.toLocaleString()}<em> m</em></div>
        <span class="diff-badge ${diffClass(p.diff)}">${diffLabel(p.diff)}</span>
      </div>
      <a class="peak-card-link" href="peak.html?id=${slug}" aria-label="Open full details for ${p.name}">${t("peaks.full_details")}</a>`;
    // Click on the card opens modal; click on the explicit link opens full page
    li.addEventListener("click", (e) => {
      if (e.target.closest(".peak-card-link")) return;
      openPeakModal(p);
    });
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPeakModal(p); }
    });
    grid.appendChild(li);
  });
  $("#resultCount").textContent =
    `${state.filtered.length} ${t("peaks.shown_n")}`;
}

/* ---------- 7. MODAL ---------- */
function openPeakModal(p) {
  state.openModalPeak = p;
  const rank = peakRank(p);
  const slug = slugify(p.name);
  $("#modalTitle").textContent = locField(p, "name");
  $("#modalBody").innerHTML = `
    <p class="modal-region">${localizeRegion(p.region)} • #${rank} / ${PEAKS.length}</p>
    <div class="modal-stats">
      <div><small>${t("peakpage.qs.elev")}</small><strong>${p.elev.toLocaleString()} m</strong></div>
      <div><small>${t("peakpage.qs.diff")}</small><strong>${diffLabel(p.diff)}</strong></div>
      <div><small>${t("peakpage.qs.season")}</small><strong>${p.lat.toFixed(3)}°</strong></div>
      <div><small>Long.</small><strong>${p.lon.toFixed(3)}°</strong></div>
    </div>
    <p>${locField(p, "info")}</p>
    <div class="modal-actions">
      <a class="btn btn-primary btn-sm" href="peak.html?id=${slug}">📖 ${t("peaks.full_details")}</a>
      <button class="btn btn-ghost btn-sm" data-action="map">📍 ${t("nav.map")}</button>
      <button class="btn btn-ghost btn-sm" data-action="weather">☁ ${t("nav.weather")}</button>
    </div>`;
  $("#peakModal").hidden = false;
  document.body.style.overflow = "hidden";

  $("#modalBody").querySelector('[data-action="map"]').onclick = () => {
    closeModal();
    document.getElementById("map").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      if (state.map) {
        state.map.flyTo([p.lat, p.lon], 11, { duration: 1.4 });
        const m = state.markers.find(x => x._peakName === p.name);
        if (m) m.openPopup();
      }
    }, 600);
  };
  $("#modalBody").querySelector('[data-action="weather"]').onclick = () => {
    closeModal();
    document.getElementById("weather").scrollIntoView({ behavior: "smooth" });
    addCustomTrailOption(p);
    $("#trailSelect").value = `peak-${p.name}`;
    fetchWeather(p.lat, p.lon, p.name);
  };
}
function closeModal() {
  $("#peakModal").hidden = true;
  document.body.style.overflow = "";
  state.openModalPeak = null;
}

/* ---------- 8. MAP ---------- */

/* Simplified outline of the Union of Myanmar, clockwise from the
   northernmost point in Kachin. Coordinates are [lat, lon] pairs
   tracing the international border. ~80 points — enough to be
   recognisable without bloating the bundle.                       */
const MYANMAR_BORDER = [
  // North tip / NE Kachin → SE along China (Yunnan) border
  [28.54, 97.34], [28.30, 97.80], [28.10, 98.20], [27.55, 98.68],
  [27.10, 98.75], [26.40, 98.78], [25.55, 98.20], [24.85, 97.95],
  [24.10, 97.55], [23.90, 98.55], [23.30, 98.95], [22.95, 99.40],
  [22.20, 99.95], [21.85, 100.55], [21.70, 101.15],
  // East: Laos (Mekong) → Thailand border south
  [21.30, 101.18], [20.85, 100.45], [20.35, 100.18], [19.95, 99.90],
  [19.45, 99.10], [18.95, 98.20], [18.45, 97.85], [17.70, 97.70],
  [16.95, 98.45], [16.20, 98.55], [15.45, 98.30], [14.65, 98.45],
  [13.85, 99.05], [12.85, 99.05], [11.75, 99.15], [10.85, 98.65],
  // South tip (Kawthaung) → up Andaman / Bay of Bengal coast
  [9.93, 98.55],  [10.30, 98.30], [11.20, 98.40], [12.40, 98.30],
  [13.50, 97.85], [14.50, 97.45], [15.55, 97.10], [16.05, 96.40],
  [15.95, 95.55], [15.85, 94.85], [16.45, 94.40], [17.55, 94.45],
  [18.60, 94.20], [19.40, 93.65], [20.15, 92.95], [20.85, 92.55],
  // West: Bangladesh → India (Mizoram → Manipur → Nagaland → Arunachal)
  [21.45, 92.35], [22.10, 92.30], [22.85, 92.55], [23.45, 93.10],
  [23.95, 93.40], [24.45, 93.75], [24.95, 94.20], [25.45, 94.55],
  [25.95, 95.05], [26.30, 95.35], [26.65, 95.85], [27.10, 96.45],
  [27.50, 96.85], [28.05, 97.05], [28.40, 97.20], [28.54, 97.34]
];


/* Tile providers — picked because they explicitly allow embedding without
   an API key. OSM's public tiles often refuse hot-link requests (esp. from
   file:// origin) → we avoid them. CartoDB & ESRI are the most reliable
   no-key options. Each style also has a fallback URL.                  */
const TILE_PROVIDERS = {
  street: {
    url:  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    sub:  ["a","b","c","d"],
    attr: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    fallback: {
      url:  "https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png",
      sub:  ["a","b","c"],
      attr: '&copy; OSM France'
    }
  },
  topo: {
    url:  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    sub:  [],
    attr: 'Tiles &copy; Esri — World Topo',
    fallback: {
      url:  "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
      sub:  ["a","b","c"],
      attr: '&copy; OpenTopoMap (CC-BY-SA)'
    }
  },
  satellite: {
    url:  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    sub:  [],
    attr: 'Tiles &copy; Esri — World Imagery',
    fallback: {
      url:  "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      sub:  ["a","b","c","d"],
      attr: '&copy; CARTO'
    }
  },
  dark: {
    url:  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    sub:  ["a","b","c","d"],
    attr: '&copy; CARTO',
    fallback: null
  }
};

function makeTileLayer(styleKey) {
  const cfg = TILE_PROVIDERS[styleKey] || TILE_PROVIDERS.street;
  const opts = {
    attribution: cfg.attr,
    maxZoom: 19,
    crossOrigin: true,
  };
  if (cfg.sub.length) opts.subdomains = cfg.sub;

  const layer = L.tileLayer(cfg.url, opts);

  // Auto-switch to fallback after repeated tile failures
  let failures = 0;
  layer.on("tileerror", () => {
    failures++;
    if (failures > 4 && cfg.fallback && !layer._fellBack) {
      layer._fellBack = true;
      console.warn(`Tile provider ${styleKey} failing → switching to fallback`);
      state.map.removeLayer(layer);
      const fb = L.tileLayer(cfg.fallback.url, {
        attribution: cfg.fallback.attr,
        maxZoom: 19,
        subdomains: cfg.fallback.sub.length ? cfg.fallback.sub : "abc",
        crossOrigin: true,
      });
      fb.addTo(state.map);
      state.tileLayer = fb;
    }
  });

  return layer;
}

function initMap() {
  const container = document.getElementById("leafletMap");

  // If Leaflet itself failed to load (CDN blocked, offline, etc.)
  if (typeof L === "undefined") {
    container.innerHTML = `
      <div class="map-error">
        <h3>⚠ Map library blocked</h3>
        <p>The Leaflet map library couldn't load from the CDN. Check your internet connection or any ad/script blockers, then refresh the page.</p>
        <p><strong>All 100 peaks are still browsable in the <a href="#peaks">Peaks</a> section above.</strong></p>
      </div>`;
    return;
  }

  const map = L.map("leafletMap", {
    scrollWheelZoom: true,        // mouse wheel + touchpad two-finger scroll
    wheelPxPerZoomLevel: 100,     // higher = less sensitive (smoother for touchpads)
    wheelDebounceTime: 30,        // ms between zoom steps
    zoomDelta: 0.5,               // half-step zooming
    zoomSnap: 0.25,               // allow fractional zoom for smooth pinch
    touchZoom: true,              // pinch zoom on mobile/touchscreen
    doubleClickZoom: true,
    worldCopyJump: true,
  }).setView([21.5, 96.5], 6);

  // Ensure the map captures wheel events even after scrolling past it
  map.getContainer().addEventListener("wheel", e => {
    // Let the browser handle horizontal scroll, prevent page scroll on vertical
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) e.preventDefault();
  }, { passive: false });

  state.map = map;
  state.tileLayer = makeTileLayer("street").addTo(map);

  // National border of the Union of Myanmar.
  // Primary: fetch authoritative GeoJSON from johan/world.geo.json via jsDelivr.
  // Fallback: locally-embedded simplified approximation in MYANMAR_BORDER.
  drawMyanmarBorder(map);

  // Custom marker icons — coloured pin with rank number
  PEAKS.forEach((p, idx) => {
    const rank = idx + 1;
    const colour = p.diff === "extreme" ? "#ff7e5f"
                 : p.diff === "hard"    ? "#ef6f6c"
                 : p.diff === "mod"     ? "#ffd166" : "#6ddf8f";

    const size = p.elev >= 4500 ? 36
               : p.elev >= 3000 ? 30
               : p.elev >= 2000 ? 26 : 22;

    const icon = L.divIcon({
      className: "peak-pin",
      html: `
        <div class="peak-pin-inner" style="background:${colour};width:${size}px;height:${size}px;line-height:${size-4}px;">
          <span>${rank}</span>
        </div>`,
      iconSize:   [size, size],
      iconAnchor: [size/2, size/2],
      popupAnchor:[0, -size/2],
    });

    const safeName = p.name.replace(/'/g, "&#39;");
    const slug = slugify(p.name);
    const marker = L.marker([p.lat, p.lon], { icon, title: p.name })
      .bindPopup(`
        <div class="popup-card">
          <strong>${p.name}</strong>
          <div class="popup-meta">${p.elev.toLocaleString()} m • ${p.region}</div>
          <div class="popup-meta"><em>${diffLabel(p.diff)}</em> • Rank #${rank}</div>
          <a class="popup-btn" href="peak.html?id=${slug}">Open full page →</a>
          <button class="popup-btn popup-btn-ghost" onclick="window._showPeak('${safeName}')">Quick preview</button>
        </div>
      `, { maxWidth: 240 })
      .addTo(map);

    marker._peakName = p.name;
    state.markers.push(marker);
  });

  // Legend overlay
  const legend = L.control({ position: "bottomright" });
  legend.onAdd = function() {
    const div = L.DomUtil.create("div", "map-legend");
    div.innerHTML = `
      <strong>Difficulty</strong>
      <div><span style="background:#6ddf8f"></span>Easy</div>
      <div><span style="background:#ffd166"></span>Moderate</div>
      <div><span style="background:#ef6f6c"></span>Hard</div>
      <div><span style="background:#ff7e5f"></span>Extreme</div>`;
    return div;
  };
  legend.addTo(map);
}

window._showPeak = function(name) {
  const p = PEAKS.find(x => x.name === name);
  if (p) openPeakModal(p);
};

/* Try multiple authoritative sources for Myanmar's GeoJSON border, in
   descending order of accuracy. First successful fetch wins.
   geoBoundaries gbOpen ADM0 is the gold standard (the UN/OCHA-grade
   country-boundary dataset). Natural Earth 10m is the highest-resolution
   open dataset. johan/world.geo.json is fallback (only 110m detail).   */
async function drawMyanmarBorder(map) {
  const sources = [
    {
      url:   "https://cdn.jsdelivr.net/gh/wmgeolab/geoBoundaries@main/releaseData/gbOpen/MMR/ADM0/geoBoundaries-MMR-ADM0.geojson",
      label: "geoBoundaries gbOpen (official, high-resolution)"
    },
    {
      url:   "https://raw.githubusercontent.com/wmgeolab/geoBoundaries/main/releaseData/gbOpen/MMR/ADM0/geoBoundaries-MMR-ADM0.geojson",
      label: "geoBoundaries gbOpen (raw GitHub)"
    },
    {
      url:    "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_10m_admin_0_countries.geojson",
      label:  "Natural Earth 10m (highest detail)",
      filterIso: "MMR"
    },
    {
      url:    "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_50m_admin_0_countries.geojson",
      label:  "Natural Earth 50m",
      filterIso: "MMR"
    },
    {
      url:   "https://cdn.jsdelivr.net/gh/wmgeolab/geoBoundaries@main/releaseData/gbOpen/MMR/ADM0/geoBoundaries-MMR-ADM0_simplified.geojson",
      label: "geoBoundaries (simplified)"
    },
    {
      url:   "https://cdn.jsdelivr.net/gh/johan/world.geo.json@master/countries/MMR.geo.json",
      label: "world.geo.json (low-detail fallback)"
    }
  ];

  const styleMain = {
    color: "#000000", weight: 3.5, opacity: 1,
    fill: true, fillColor: "#ffb347", fillOpacity: 0.04,
    lineJoin: "round", lineCap: "round", interactive: false,
  };
  const styleHalo = {
    color: "#ffffff", weight: 6, opacity: 0.35,
    fill: false, lineJoin: "round", lineCap: "round", interactive: false,
  };

  let geojson = null;
  let usedLabel = null;

  for (const src of sources) {
    try {
      const res = await fetch(src.url, { mode: "cors" });
      if (!res.ok) continue;
      let data = await res.json();

      // Multi-country files (Natural Earth) → keep only the Myanmar feature
      if (src.filterIso && data.type === "FeatureCollection") {
        const feat = data.features.find(f => {
          const p = f.properties || {};
          return (
            p.ISO_A3       === src.filterIso ||
            p.ADM0_A3      === src.filterIso ||
            p.SOV_A3       === src.filterIso ||
            p.iso_a3       === src.filterIso ||
            p.ADMIN        === "Myanmar" ||
            p.NAME         === "Myanmar" ||
            p.name         === "Myanmar"
          );
        });
        if (!feat) {
          console.warn("Myanmar feature not found in", src.url);
          continue;
        }
        data = feat;
      }

      const coordCount = countCoords(data);
      console.info(`Border: ${src.label} (${coordCount.toLocaleString()} vertices)`);
      geojson = data;
      usedLabel = `${src.label} — ${coordCount.toLocaleString()} vertices`;
      break;
    } catch (e) {
      console.warn("Border source failed:", src.url, e.message);
    }
  }

  if (geojson) {
    state.borderHalo  = L.geoJSON(geojson, { style: styleHalo }).addTo(map);
    state.borderLayer = L.geoJSON(geojson, { style: styleMain }).addTo(map);
    state.borderHalo.bringToBack();
    state.borderLayer.bringToFront();
    map.fitBounds(state.borderLayer.getBounds(), { padding: [20, 20] });
    addBorderSourceNote("Border source: " + usedLabel);
  } else {
    // Every CDN unreachable — last-resort embedded approximation
    state.borderHalo  = L.polygon(MYANMAR_BORDER, styleHalo).addTo(map);
    state.borderLayer = L.polygon(MYANMAR_BORDER, styleMain).addTo(map);
    state.borderHalo.bringToBack();
    state.borderLayer.bringToFront();
    map.fitBounds(state.borderLayer.getBounds(), { padding: [20, 20] });
    addBorderSourceNote("⚠ Offline fallback — simplified border (~60 vertices)");
  }
}

/* Recursively count coordinate pairs in any GeoJSON geometry */
function countCoords(node) {
  if (!node) return 0;
  if (Array.isArray(node)) {
    if (typeof node[0] === "number") return 1; // a [lon,lat] pair
    return node.reduce((s, x) => s + countCoords(x), 0);
  }
  if (node.type === "FeatureCollection") return countCoords(node.features);
  if (node.type === "Feature") return countCoords(node.geometry);
  if (node.geometry)   return countCoords(node.geometry);
  if (node.coordinates) return countCoords(node.coordinates);
  return 0;
}

function addBorderSourceNote(text) {
  const noteEl = document.getElementById("borderSourceNote");
  if (noteEl) noteEl.textContent = text;
}

function setMapStyle(style) {
  if (!state.map) return;
  if (state.tileLayer) state.map.removeLayer(state.tileLayer);
  state.tileLayer = makeTileLayer(style).addTo(state.map);
}

function fitAll() {
  if (!state.map) return;
  const bounds = L.latLngBounds(PEAKS.map(p => [p.lat, p.lon]));
  state.map.fitBounds(bounds, { padding: [30, 30] });
}

function locateUser() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported by your browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      L.marker([latitude, longitude])
        .addTo(state.map)
        .bindPopup("You are here")
        .openPopup();
      state.map.flyTo([latitude, longitude], 8);

      let nearest = null, best = Infinity;
      PEAKS.forEach(p => {
        const d = haversine(latitude, longitude, p.lat, p.lon);
        if (d < best) { best = d; nearest = p; }
      });
      if (nearest) {
        $("#nearestPeak").textContent =
          `${nearest.name} (${nearest.elev.toLocaleString()} m) — ${Math.round(best)} km away`;
      }
    },
    err => alert("Could not get your location: " + err.message)
  );
}

/* ---------- 9. WEATHER ---------- */
function buildTrailSelect() {
  const sel = $("#trailSelect");
  sel.innerHTML = "";

  // Group 1: curated multi-day trails
  const trailGroup = document.createElement("optgroup");
  trailGroup.label = t("weather.featured");
  TRAILS.forEach(tr => {
    const opt = document.createElement("option");
    opt.value = tr.id;
    opt.textContent = `${tr.icon} ${locField(tr, "name")}`;
    trailGroup.appendChild(opt);
  });
  sel.appendChild(trailGroup);

  // Group 2: every peak, sorted high → low so the biggest summits are first
  const peakGroup = document.createElement("optgroup");
  peakGroup.label = t("weather.all_peaks_group");
  PEAKS.slice()
    .sort((a, b) => b.elev - a.elev)
    .forEach(p => {
      const opt = document.createElement("option");
      opt.value = `peak-${p.name}`;
      opt.textContent = `⛰ ${locField(p, "name")} — ${p.elev.toLocaleString()} m (${localizeRegion(p.region)})`;
      peakGroup.appendChild(opt);
    });
  sel.appendChild(peakGroup);
}

/* All peaks are already in the select; this just ensures the option is
   selected (kept for backward compatibility with the modal handler). */
function addCustomTrailOption(p) {
  const sel = $("#trailSelect");
  const id  = `peak-${p.name}`;
  if (sel.querySelector(`option[value="${id}"]`)) {
    sel.value = id;
  }
}

const WMO = {
  0: ["☀️","Clear sky"], 1: ["🌤","Mostly clear"], 2: ["⛅","Partly cloudy"], 3: ["☁️","Overcast"],
  45: ["🌫","Fog"], 48: ["🌫","Depositing fog"],
  51: ["🌦","Light drizzle"], 53: ["🌦","Drizzle"], 55: ["🌧","Heavy drizzle"],
  61: ["🌧","Light rain"], 63: ["🌧","Rain"], 65: ["🌧","Heavy rain"],
  71: ["🌨","Light snow"], 73: ["🌨","Snow"], 75: ["❄️","Heavy snow"],
  77: ["❄️","Snow grains"],
  80: ["🌦","Rain showers"], 81: ["🌧","Heavy showers"], 82: ["⛈","Violent showers"],
  85: ["🌨","Snow showers"], 86: ["❄️","Heavy snow showers"],
  95: ["⛈","Thunderstorm"], 96: ["⛈","Storm w/ hail"], 99: ["⛈","Severe storm"],
};
const weatherInfo = code => WMO[code] || ["❓","Unknown"];

async function fetchWeather(lat, lon, label) {
  const now = $("#weatherNow");
  const fc  = $("#forecast");
  now.innerHTML = `<p class="placeholder">Loading conditions for ${label}…</p>`;
  fc.innerHTML  = "";

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
              `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,` +
              `weather_code,wind_speed_10m,wind_direction_10m,pressure_msl` +
              `&daily=weather_code,temperature_2m_max,temperature_2m_min,` +
              `precipitation_sum,wind_speed_10m_max,sunrise,sunset,uv_index_max` +
              `&timezone=auto&forecast_days=7`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API error " + res.status);
    const data = await res.json();
    renderWeather(data, label);
  } catch (e) {
    now.innerHTML = `<p class="placeholder">⚠ Could not load weather: ${e.message}. Check your internet connection.</p>`;
  }
}

function renderWeather(data, label) {
  const c = data.current;
  const [icon, desc] = weatherInfo(c.weather_code);

  $("#weatherNow").innerHTML = `
    <h3>${label}</h3>
    <div class="icon-big" aria-hidden="true">${icon}</div>
    <div class="now-grid">
      <div><small>${t("weather.now.conditions")}</small><strong>${desc}</strong></div>
      <div><small>${t("weather.now.temp")}</small><strong>${Math.round(c.temperature_2m)}°C</strong></div>
      <div><small>${t("weather.now.feels")}</small><strong>${Math.round(c.apparent_temperature)}°C</strong></div>
      <div><small>${t("weather.now.humidity")}</small><strong>${c.relative_humidity_2m}%</strong></div>
      <div><small>${t("weather.now.wind")}</small><strong>${Math.round(c.wind_speed_10m)} km/h</strong></div>
      <div><small>${t("weather.now.pressure")}</small><strong>${Math.round(c.pressure_msl)} hPa</strong></div>
    </div>`;

  const days = data.daily;
  const fc = $("#forecast");
  fc.innerHTML = "";
  for (let i = 0; i < days.time.length; i++) {
    const date = new Date(days.time[i]);
    const dayName = localizeDayShort(date, i === 0);
    const [ic, dc] = weatherInfo(days.weather_code[i]);
    const el = document.createElement("div");
    el.className = "forecast-day";
    el.innerHTML = `
      <div class="day-name">${dayName}</div>
      <div class="icon" title="${dc}">${ic}</div>
      <div class="temps">
        <span class="max">${Math.round(days.temperature_2m_max[i])}°</span> /
        <span class="min">${Math.round(days.temperature_2m_min[i])}°</span>
      </div>
      <div class="precip">💧 ${days.precipitation_sum[i].toFixed(1)} mm</div>
      <div class="precip">💨 ${Math.round(days.wind_speed_10m_max[i])} km/h</div>`;
    fc.appendChild(el);
  }
}

function loadSelectedTrailWeather() {
  const val = $("#trailSelect").value;
  if (val.startsWith("peak-")) {
    const name = val.replace("peak-", "");
    const p = PEAKS.find(x => x.name === name);
    if (p) fetchWeather(p.lat, p.lon, locField(p, "name"));
    return;
  }
  const trail = TRAILS.find(x => x.id === val);
  if (trail) fetchWeather(trail.startLat, trail.startLon, locField(trail, "name"));
}

/* ---------- 10. TRAILS RENDER ---------- */
function renderTrails() {
  const grid = $("#trailsGrid");
  grid.innerHTML = "";
  TRAILS.forEach(tr => {
    const card = document.createElement("article");
    card.className = "trail-card";
    const trailName = locField(tr, "name");
    card.innerHTML = `
      <div class="trail-banner" aria-label="${trailName}">
        <span class="trail-banner-icon" aria-hidden="true">${tr.icon}</span>
        <span class="trail-banner-shimmer" aria-hidden="true"></span>
        <span class="trail-diff-badge diff-badge ${diffClass(tr.difficulty)}">${diffLabel(tr.difficulty)}</span>
      </div>
      <div class="trail-body">
        <h3>${trailName}</h3>
        <div class="trail-meta">
          <span>📅 ${tr.days} ${t("trails.days_suffix")}</span>
          <span>📏 ${tr.dist} km</span>
          <span>⛰ ${tr.elevGain.toLocaleString()} ${t("trails.gain_suffix")}</span>
          <span>🍂 ${tr.season}</span>
        </div>
        <p>${locField(tr, "shortDesc")}</p>
        <div class="trail-card-actions">
          <a class="btn btn-sm btn-primary" href="trail.html?id=${tr.id}">${t("trails.full_page")}</a>
          <button class="btn btn-sm btn-ghost" data-action="weather">${t("trails.weather_btn")}</button>
        </div>
      </div>`;
    card.querySelector('[data-action="weather"]').addEventListener("click", () => {
      $("#trailSelect").value = tr.id;
      fetchWeather(tr.startLat, tr.startLon, locField(tr, "name"));
      document.getElementById("weather").scrollIntoView({ behavior: "smooth" });
    });
    grid.appendChild(card);

    // Asynchronously fetch a real photo for the banner
    loadTrailCover(tr, card.querySelector(".trail-banner"));
  });
}

/* Cache cover URLs in sessionStorage so navigating back doesn't re-hit Wikipedia */
const COVER_CACHE_KEY = "pom_trail_covers_v1";
function getCoverCache() {
  try { return JSON.parse(sessionStorage.getItem(COVER_CACHE_KEY) || "{}"); }
  catch { return {}; }
}
function setCoverCache(cache) {
  try { sessionStorage.setItem(COVER_CACHE_KEY, JSON.stringify(cache)); } catch {}
}

/* Try a sequence of Wikipedia articles related to the trail to find a hero
   image. First hit wins; banner stays on icon-gradient if every attempt
   fails. Tries the current-language edition first, then English.        */
async function loadTrailCover(trail, bannerEl) {
  const cacheKey = trail.id + ":" + getLang();
  const cache = getCoverCache();
  if (cache[cacheKey]) {
    applyCover(bannerEl, cache[cacheKey]);
    return;
  }

  // Try (lang × title) combinations in priority order
  const langOrder = getLang() === "my" ? ["my", "en"] : ["en"];

  for (const lang of langOrder) {
    const candidates = [];
    if (lang === "my") {
      candidates.push(trail.wiki_my);
      if (trail.name_my)    candidates.push(trail.name_my.replace(/ /g, "_"));
      // Region name in Burmese is often a recognisable article
      candidates.push(REGION_MY[trail.region?.split(" ")[0]] || null);
    }
    // English fallback chain (still useful even in Burmese mode)
    candidates.push(trail.wiki);
    if (trail.peakRef) candidates.push(trail.peakRef.replace(/ /g, "_"));
    if (trail.peakRef) candidates.push(trail.peakRef.replace(/ /g, "_") + ",_Myanmar");
    if (trail.region) candidates.push(trail.region.split(" ")[0] + "_State");

    for (const title of candidates.filter(Boolean)) {
      try {
        const r = await fetch(`${wikiBaseUrl(lang)}/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        if (!r.ok) continue;
        const d = await r.json();
        if (d.type === "disambiguation") continue;
        const url = d.originalimage?.source || d.thumbnail?.source;
        if (url) {
          cache[cacheKey] = url;
          setCoverCache(cache);
          applyCover(bannerEl, url);
          return;
        }
      } catch { /* try next */ }
    }
  }
}

function applyCover(bannerEl, url) {
  // Preload so we don't show a half-blank banner
  const img = new Image();
  img.onload = () => {
    bannerEl.style.backgroundImage = `url("${url}")`;
    bannerEl.classList.add("has-photo");
  };
  img.onerror = () => { /* keep icon fallback */ };
  img.src = url;
}

/* ---------- 11. GEAR ---------- */
const GEAR_KEY = "pom_gear_state_v1";

function renderGear() {
  const saved = JSON.parse(localStorage.getItem(GEAR_KEY) || "{}");
  const grid = $("#gearGrid");
  grid.innerHTML = "";
  let total = 0, packed = 0;

  Object.entries(GEAR).forEach(([category, items]) => {
    const cat = document.createElement("div");
    cat.className = "gear-category";
    cat.innerHTML = `<h3>${category}</h3>`;
    items.forEach(item => {
      total++;
      const key = `${category}|${item}`;
      const checked = !!saved[key];
      if (checked) packed++;
      const wrap = document.createElement("div");
      wrap.className = "gear-item" + (checked ? " checked" : "");
      const id = `g_${category.replace(/\W/g,'')}_${item.replace(/\W/g,'')}`;
      wrap.innerHTML = `
        <input type="checkbox" id="${id}" ${checked ? "checked" : ""}>
        <label for="${id}">${item}</label>`;
      wrap.querySelector("input").addEventListener("change", e => {
        saved[key] = e.target.checked;
        localStorage.setItem(GEAR_KEY, JSON.stringify(saved));
        renderGear();
      });
      cat.appendChild(wrap);
    });
    grid.appendChild(cat);
  });

  const pct = total ? Math.round(packed / total * 100) : 0;
  $("#gearBar").style.width = pct + "%";
  $("#gearCount").textContent = `${packed} / ${total} packed (${pct}%)`;
}
function resetGear() {
  localStorage.removeItem(GEAR_KEY);
  renderGear();
}

/* ---------- 12. CALCULATOR ---------- */
function calcAcclim() {
  const start  = +$("#startElev").value || 0;
  const target = +$("#targetElev").value || 0;
  const rate   = +$("#ascentRate").value || 500;
  const diff   = target - start;
  if (diff <= 0) {
    $("#calcResult").innerHTML = `<h4>${t("calc.already")}</h4><p>${t("calc.already_text")}</p>`;
    $("#calcResult").classList.add("show");
    return;
  }
  // Climb-high-sleep-low: rest day every 1000m above 3000m
  const aboveAcclim = Math.max(0, target - 2500);
  const climbDays   = Math.ceil(aboveAcclim / rate);
  const restDays    = Math.max(0, Math.floor((target - 3000) / 1000));
  const totalDays   = climbDays + restDays + 2;
  const summitDay   = climbDays + restDays;

  const isMy = (getLang && getLang() === "my");
  const tDays = (n, label) => isMy
    ? `${n} ${label}`
    : `${n} ${label}${n === 1 ? "" : "s"}`;

  $("#calcResult").innerHTML = `
    <h4>${t("calc.result.title")}</h4>
    <p>
      <strong>${diff.toLocaleString()} m</strong> ·
      <strong>${tDays(climbDays, isMy ? "တက်ရက်" : "climbing day")}</strong> ·
      <strong>${tDays(restDays,  isMy ? "နားရက်"   : "rest day")}</strong> ·
      ${isMy ? `ထွတ်တက်ရက် ${summitDay}` : `summit on day ${summitDay}`} ·
      <strong>${totalDays}</strong> ${isMy ? "ရက် စုစုပေါင်း" : "days total"}
    </p>
    <p style="margin-top:8px; font-size:0.85rem; color:var(--ink-dim);">
      ${t("calc.note")}
    </p>`;
  $("#calcResult").classList.add("show");
}

/* ---------- 13. NAV TOGGLE ---------- */
function setupNav() {
  const btn = $("#navToggle");
  const nav = $("#primaryNav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", false);
    })
  );
}

/* ---------- 14. INIT ----------
   The site is now split across multiple pages. Each init block guards
   itself with an element-exists check so a single script.js can be
   safely loaded on any page — it only wires up what's actually there. */
document.addEventListener("DOMContentLoaded", () => {
  // ---- Always-run: header, year, lang switcher, nav toggle ----
  if ($("#year")) $("#year").textContent = new Date().getFullYear();
  if ($("#statPeaks")) $("#statPeaks").textContent = PEAKS.length;
  if ($("#langSwitch")) {
    mountLangSwitcher("#langSwitch");
    applyTranslations();
  }
  setupNav();

  // ---- Language-change hook (per-page) ----
  window.onLangChange = () => {
    if ($("#regionFilter")) buildRegionFilter();
    if ($("#peaksGrid"))    applyFilters();
    if ($("#trailSelect"))  buildTrailSelect();
    if ($("#trailsGrid")) {
      $("#trailsGrid").innerHTML = "";
      renderTrails();
    }
    if ($("#gearGrid"))     renderGear();
    if ($("#peakModal") && !$("#peakModal").hidden && state.openModalPeak) {
      openPeakModal(state.openModalPeak);
    }
  };

  // ---- Peaks page ----
  if ($("#peaksGrid")) {
    buildRegionFilter();
    applyFilters();
    $("#peakSearch").addEventListener("input", e => { state.search = e.target.value; applyFilters(); });
    $("#regionFilter").addEventListener("change", e => { state.region = e.target.value; applyFilters(); });
    $("#sortBy").addEventListener("change", e => { state.sort = e.target.value; applyFilters(); });
    $("#resetFilters").addEventListener("click", () => {
      $("#peakSearch").value = "";
      $("#regionFilter").value = "";
      $("#sortBy").value = "elev-desc";
      state.search = ""; state.region = ""; state.sort = "elev-desc";
      applyFilters();
    });
  }

  // ---- Map page ----
  if ($("#leafletMap")) {
    initMap();
    if ($("#locateBtn"))  $("#locateBtn").addEventListener("click", locateUser);
    if ($("#fitAllBtn"))  $("#fitAllBtn").addEventListener("click", fitAll);
    if ($("#mapStyle"))   $("#mapStyle").addEventListener("change", e => setMapStyle(e.target.value));
  }

  // ---- Weather page ----
  if ($("#trailSelect")) {
    buildTrailSelect();
    $("#trailSelect").addEventListener("change", loadSelectedTrailWeather);
    if ($("#refreshWeather")) $("#refreshWeather").addEventListener("click", loadSelectedTrailWeather);

    if ($("#weatherFilter")) {
      $("#weatherFilter").addEventListener("input", e => {
        const q = e.target.value.trim().toLowerCase();
        const sel = $("#trailSelect");
        let firstMatch = null;
        sel.querySelectorAll("optgroup").forEach(group => {
          let visibleInGroup = 0;
          group.querySelectorAll("option").forEach(opt => {
            const match = !q || opt.textContent.toLowerCase().includes(q);
            opt.hidden = !match;
            if (match) {
              visibleInGroup++;
              if (!firstMatch) firstMatch = opt;
            }
          });
          group.hidden = visibleInGroup === 0;
        });
        if (firstMatch && q) sel.value = firstMatch.value;
      });
    }
    loadSelectedTrailWeather();
  }

  // ---- Trails page ----
  if ($("#trailsGrid")) renderTrails();

  // ---- Gear page ----
  if ($("#gearGrid")) {
    renderGear();
    $("#resetGear").addEventListener("click", resetGear);
  }

  // ---- Calculator page ----
  if ($("#calcBtn")) $("#calcBtn").addEventListener("click", calcAcclim);

  // ---- Modal (only on pages that include it) ----
  if ($("#peakModal")) {
    $("#modalClose").addEventListener("click", closeModal);
    $("#peakModal").addEventListener("click", e => {
      if (e.target.id === "peakModal") closeModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !$("#peakModal").hidden) closeModal();
    });
  }
});
