/* =================================================================
   Peak detail page logic
   Reads ?id=<slug> from URL, looks up the peak in PEAKS (data.js),
   renders all sections and fetches Wikipedia + Wikimedia + weather.
   ================================================================= */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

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
const wmoInfo = code => WMO[code] || ["❓","Unknown"];

const diffColors = { easy: "#6ddf8f", mod: "#ffd166", hard: "#ef6f6c", extreme: "#ff7e5f" };
function diffLabel(d) { return t("diff." + d) || d; }

/* ---------- 1. INIT ---------- */
let _currentPeak = null;
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  mountLangSwitcher("#langSwitch");
  applyTranslations();
  window.onLangChange = () => {
    if (_currentPeak) {
      applyTranslations();
      renderPeak(_currentPeak);
    }
  };

  const slug = new URLSearchParams(window.location.search).get("id");
  if (!slug) { showNotFound(); return; }

  const peak = findPeakBySlug(slug);
  if (!peak) { showNotFound(); return; }

  _currentPeak = peak;
  document.title = `${locField(peak, "name")} — ${t("site.title")}`;
  renderPeak(peak);
});

function showNotFound() {
  $("#peakLoading").hidden = true;
  $("#peakNotFound").hidden = false;
}

/* ---------- 2. RENDER ---------- */
function renderPeak(peak) {
  $("#peakLoading").hidden = true;
  $("#peakArticle").hidden = false;

  const rank = peakRank(peak);
  const slug = slugify(peak.name);

  // HERO
  $("#peakRegion").innerHTML = `📍 ${localizeRegion(peak.region)} ${t("peaks.region_suffix")}`;
  $("#peakName").textContent = locField(peak, "name");
  $("#qsElev").innerHTML     = `${peak.elev.toLocaleString()}<em> m</em>`;
  $("#qsRank").innerHTML     = `#${rank}<em> / ${PEAKS.length}</em>`;
  $("#qsDiff").innerHTML     = `<span style="color:${diffColors[peak.diff]}">${diffLabel(peak.diff)}</span>`;
  $("#qsSeason").textContent = shortSeason(peak);

  // Set hero gradient based on difficulty
  document.querySelector(".peak-hero").style.setProperty("--peak-tint", diffColors[peak.diff]);

  // OVERVIEW
  $("#peakInfo").textContent = locField(peak, "info");

  // MAP
  initMiniMap(peak);

  // Quick links
  $("#osmLink").href    = `https://www.openstreetmap.org/?mlat=${peak.lat}&mlon=${peak.lon}#map=11/${peak.lat}/${peak.lon}`;
  $("#googleLink").href = `https://www.google.com/maps/@${peak.lat},${peak.lon},12z`;
  setupGpxDownload(peak);

  // DATA TABLE
  renderDataTable(peak, rank);

  // CLIMATE
  renderClimate(peak);

  // NEARBY
  renderNearby(peak);

  // BEFORE YOU GO checklist
  renderBeforeYouGo(peak);

  // ASYNC: Wikipedia summary
  loadWikipedia(peak);

  // ASYNC: Photos
  loadPhotos(peak);

  // ASYNC: Weather
  loadWeather(peak);
}

/* ---------- 3. MINI-MAP (hiking-focused) ----------
   Stack:
   1. OpenTopoMap base — renders contour lines + native trail symbols
   2. Waymarked Trails hiking overlay — marked hiking routes worldwide
   3. Overpass API — fetches actual OSM trail data (path/track/footway) within
      a 5 km radius of the summit and draws them as bright polylines.
*/
function initMiniMap(peak) {
  if (typeof L === "undefined") {
    $("#peakMap").innerHTML = '<div class="map-error"><p>Map library blocked. Refresh to retry.</p></div>';
    return;
  }

  const map = L.map("peakMap", {
    scrollWheelZoom: true,
    wheelPxPerZoomLevel: 100,
    zoomDelta: 0.5,
    zoomSnap: 0.25,
  }).setView([peak.lat, peak.lon], 13);

  /* CartoDB Voyager as the default — same provider as the main page map,
     proven to allow embedding. Other bases are offered via the layer toggle. */
  const cartoBase = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    { attribution: '&copy; OSM &copy; CARTO', maxZoom: 19, subdomains: "abcd", crossOrigin: true }
  ).addTo(map);

  const esriTopo = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri — World Topo", maxZoom: 18, crossOrigin: true }
  );
  const esriSat = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri — World Imagery", maxZoom: 18, crossOrigin: true }
  );
  const openTopo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenTopoMap (CC-BY-SA)", maxZoom: 17, subdomains: "abc", crossOrigin: true,
  });

  // Fix sizing once the container settles
  setTimeout(() => map.invalidateSize(), 100);
  setTimeout(() => map.invalidateSize(), 600);

  // OVERLAY: Waymarked Trails — marked hiking routes (numbered trails, long-distance paths)
  const hikingOverlay = L.tileLayer(
    "https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png",
    { attribution: '&copy; <a href="https://hiking.waymarkedtrails.org">Waymarked Trails</a>', maxZoom: 18, opacity: 0.85 }
  ).addTo(map);

  // Summit marker
  const icon = L.divIcon({
    className: "peak-pin",
    html: `<div class="peak-pin-inner" style="background:${diffColors[peak.diff]};width:38px;height:38px;line-height:34px;font-size:1.1rem;">⛰</div>`,
    iconSize: [38, 38], iconAnchor: [19, 19],
  });
  const summitMarker = L.marker([peak.lat, peak.lon], { icon, zIndexOffset: 1000 }).addTo(map)
    .bindPopup(`<strong>${peak.name}</strong><br>${peak.elev.toLocaleString()} m`).openPopup();

  // Show 5 nearest peaks (smaller, faded so summit stands out)
  const nearbyLayer = L.layerGroup();
  nearestPeaks(peak, 5).forEach(({ peak: p }) => {
    const slug = slugify(p.name);
    L.circleMarker([p.lat, p.lon], {
      radius: 5, color: "#ffb347", weight: 2, fillColor: "#ffb347", fillOpacity: 0.35,
    }).addTo(nearbyLayer)
      .bindPopup(`<strong>${p.name}</strong><br>${p.elev.toLocaleString()} m<br><a href="peak.html?id=${slug}">Open →</a>`);
  });
  nearbyLayer.addTo(map);

  // Trails layer — populated from Overpass
  const trailsLayer = L.layerGroup().addTo(map);

  // Layer toggle control
  const baseMaps = {
    "Street (CARTO)": cartoBase,
    "Topographic (Esri)": esriTopo,
    "Topographic (OpenTopoMap)": openTopo,
    "Satellite (Esri)": esriSat,
  };
  const overlays = {
    "Marked hiking routes (Waymarked)": hikingOverlay,
    "OSM trails (footpaths/tracks)": trailsLayer,
    "Nearby peaks": nearbyLayer,
  };
  L.control.layers(baseMaps, overlays, { collapsed: true, position: "topright" }).addTo(map);

  // Legend
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = function () {
    const div = L.DomUtil.create("div", "map-legend");
    div.innerHTML = `
      <strong>Trail types</strong>
      <div><span style="background:#e63946; width:18px; height:3px; border-radius:0;"></span>Hiking path</div>
      <div><span style="background:#f4a261; width:18px; height:3px; border-radius:0;"></span>Track (4×4)</div>
      <div><span style="background:#2a9d8f; width:18px; height:3px; border-radius:0;"></span>Footway</div>
      <div><span style="background:#8e7cc3; width:18px; height:3px; border-radius:0;"></span>Marked route</div>`;
    return div;
  };
  legend.addTo(map);

  // Fetch real OSM trail data
  loadTrailsFromOverpass(peak, trailsLayer, map);

  // Touchpad / wheel zoom
  map.getContainer().addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) e.preventDefault();
  }, { passive: false });
}

/* Fetch trail geometry from OSM Overpass API and draw on the map.
   Radius scales with peak elevation — bigger search for high remote peaks. */
async function loadTrailsFromOverpass(peak, layer, map) {
  const radius = peak.elev >= 4000 ? 12000 : peak.elev >= 2500 ? 8000 : 5000;
  const lat = peak.lat, lon = peak.lon;

  const query = `
    [out:json][timeout:25];
    (
      way["highway"~"^(path|footway|track|bridleway|steps)$"](around:${radius},${lat},${lon});
      way["route"="hiking"](around:${radius},${lat},${lon});
      relation["route"="hiking"](around:${radius},${lat},${lon});
      node["tourism"~"^(alpine_hut|wilderness_hut|camp_site|viewpoint)$"](around:${radius},${lat},${lon});
      node["natural"="peak"](around:${radius},${lat},${lon});
      node["mountain_pass"="yes"](around:${radius},${lat},${lon});
    );
    out geom;
  `;

  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.openstreetmap.fr/api/interpreter",
  ];

  let data = null;
  for (const url of endpoints) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(query),
      });
      if (res.ok) { data = await res.json(); break; }
    } catch (e) {
      console.warn("Overpass failed at", url, e.message);
    }
  }

  if (!data) {
    showTrailNote(layer, "⚠ Could not reach the OSM trail database. Try again later.");
    return;
  }

  let trailCount = 0, poiCount = 0;
  let trailBounds = L.latLngBounds([peak.lat, peak.lon], [peak.lat, peak.lon]);

  data.elements.forEach(el => {
    if (el.type === "way" && el.geometry) {
      const coords = el.geometry.map(g => [g.lat, g.lon]);
      const tags = el.tags || {};
      const style = trailStyle(tags);
      const line = L.polyline(coords, style).addTo(layer);
      line.bindPopup(trailPopup(tags));
      coords.forEach(c => trailBounds.extend(c));
      trailCount++;
    } else if (el.type === "node" && el.tags) {
      const poi = poiMarker(el);
      if (poi) {
        poi.addTo(layer);
        trailBounds.extend([el.lat, el.lon]);
        poiCount++;
      }
    }
  });

  if (trailCount === 0 && poiCount === 0) {
    showTrailNote(layer,
      `📍 No trails are mapped in OpenStreetMap within ${(radius/1000)|0} km of this summit. ` +
      `This is wilderness terrain — routes will need to be planned with a local guide and topographic maps.`);
  } else {
    // Zoom to fit trails + summit, but not too tight
    try { map.fitBounds(trailBounds.pad(0.1)); } catch {}
    addBorderOverlayInfo(layer, trailCount, poiCount, radius);
  }
}

function trailStyle(tags) {
  const hw = tags.highway;
  const sac = tags.sac_scale;        // hiking / mountain_hiking / demanding_alpine_hiking ...
  const surface = tags.surface;

  let color, weight, dash;
  if (tags.route === "hiking")  { color = "#8e7cc3"; weight = 4;   dash = "1,0"; }
  else if (hw === "path")       { color = "#e63946"; weight = 3.5; dash = "6,4"; }
  else if (hw === "footway")    { color = "#2a9d8f"; weight = 3;   dash = "4,4"; }
  else if (hw === "track")      { color = "#f4a261"; weight = 3;   dash = "1,0"; }
  else if (hw === "steps")      { color = "#e63946"; weight = 3;   dash = "2,3"; }
  else if (hw === "bridleway")  { color = "#a07041"; weight = 3;   dash = "8,3"; }
  else                          { color = "#cccccc"; weight = 2.5; dash = "4,4"; }

  // Difficulty modifier — darker / dashed for harder paths
  if (sac && sac !== "hiking") weight += 0.5;

  return { color, weight, dashArray: dash, opacity: 0.9, lineJoin: "round", lineCap: "round" };
}

function trailPopup(tags) {
  const name = tags.name || tags.ref || (tags.highway ? tags.highway.replace(/_/g, " ") : "Trail");
  const type = tags.highway || tags.route || "trail";
  const sac  = tags.sac_scale ? `<br>Difficulty: <em>${tags.sac_scale.replace(/_/g, " ")}</em>` : "";
  const surf = tags.surface   ? `<br>Surface: ${tags.surface}` : "";
  const visi = tags.trail_visibility ? `<br>Visibility: ${tags.trail_visibility}` : "";
  return `<strong>${escapeHtml(name)}</strong><br><small>Type: ${type}</small>${sac}${surf}${visi}`;
}

function poiMarker(el) {
  const t = el.tags;
  let symbol, label;
  if (t.tourism === "alpine_hut" || t.tourism === "wilderness_hut") { symbol = "🛖"; label = "Hut"; }
  else if (t.tourism === "camp_site")                                { symbol = "⛺"; label = "Camp site"; }
  else if (t.tourism === "viewpoint")                                { symbol = "👁";  label = "Viewpoint"; }
  else if (t.mountain_pass === "yes")                                { symbol = "🛤";  label = "Mountain pass"; }
  else if (t.natural === "peak")                                     { symbol = "▲";  label = "Peak"; }
  else return null;

  const icon = L.divIcon({
    className: "poi-pin",
    html: `<div class="poi-pin-inner">${symbol}</div>`,
    iconSize: [24, 24], iconAnchor: [12, 12],
  });
  const name = t.name || label;
  const ele  = t.ele ? `<br>${t.ele} m` : "";
  return L.marker([el.lat, el.lon], { icon })
    .bindPopup(`<strong>${escapeHtml(name)}</strong><br><small>${label}</small>${ele}`);
}

function showTrailNote(layer, message) {
  const noteDiv = document.createElement("div");
  noteDiv.className = "trail-status-note";
  noteDiv.textContent = message;
  document.querySelector("#peakMap").after(noteDiv);
}

function addBorderOverlayInfo(layer, trailCount, poiCount, radius) {
  const noteDiv = document.createElement("div");
  noteDiv.className = "trail-status-note good";
  noteDiv.innerHTML = `✓ Loaded <strong>${trailCount}</strong> trail segment${trailCount===1?"":"s"} and <strong>${poiCount}</strong> point${poiCount===1?"":"s"} of interest within ${(radius/1000)|0} km from OpenStreetMap.`;
  document.querySelector("#peakMap").after(noteDiv);
}

/* ---------- 4. DATA TABLE ---------- */
function renderDataTable(peak, rank) {
  const climate = climateZone(peak.elev);
  const tempEst = estimateSummitTemps(peak.elev);
  const press   = estimatePressure(peak.elev);
  const oxy     = (press / 1013 * 100).toFixed(0);
  const utm     = toUTM(peak.lat, peak.lon);

  const rows = [
    [t("data.elev"),         `${peak.elev.toLocaleString()} m  /  ${Math.round(peak.elev * 3.281).toLocaleString()} ft`],
    [t("data.rank"),         `#${rank} / ${PEAKS.length}`],
    [t("data.region"),       `${localizeRegion(peak.region)} ${t("peaks.region_suffix")}`],
    [t("data.diff"),         diffLabel(peak.diff)],
    [t("data.lat"),          `${peak.lat.toFixed(4)}° N`],
    [t("data.lon"),          `${peak.lon.toFixed(4)}° E`],
    [t("data.utm"),          utm],
    [t("data.climate"),      climate.name],
    [t("data.summit_temp"),  `${tempEst.min}°C — ${tempEst.max}°C (${t("data.summit_temp.range")})`],
    [t("data.pressure"),     `~${press} hPa (≈ ${oxy}% sea-level)`],
    [t("data.best_season"),  bestSeason(peak)],
    [t("data.permit"),       peak.elev >= 3000 ? t("data.permit.yes") : t("data.permit.rec")],
  ];

  $("#dataTable").innerHTML = rows
    .map(([k,v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
    .join("");
}

/* Lapse rate: ~6.5°C / 1000m drop from sea level reference.
   Rough Yangon annual: 21-31°C → summit estimate. */
function estimateSummitTemps(elev) {
  const dropC = elev * 6.5 / 1000;
  return {
    min: Math.round(21 - dropC - 3),
    max: Math.round(31 - dropC),
  };
}

/* Barometric formula approximation */
function estimatePressure(elev) {
  return Math.round(1013.25 * Math.pow(1 - (0.0065 * elev / 288.15), 5.255));
}

/* Convert lat/lon to a compact UTM-like string (zone 46-47 covers Myanmar) */
function toUTM(lat, lon) {
  const zone = Math.floor((lon + 180) / 6) + 1;
  const hemi = lat >= 0 ? "N" : "S";
  // Rough conversion (not full UTM) — gives "47N 0586000mE 3138000mN" style
  // For an exact UTM we'd need proj4. This is a quick approximation.
  const a = 6378137, e2 = 0.00669438;
  const lonOrigin = (zone - 1) * 6 - 180 + 3;
  const φ = lat * Math.PI / 180, λ = lon * Math.PI / 180, λ0 = lonOrigin * Math.PI / 180;
  const N = a / Math.sqrt(1 - e2 * Math.sin(φ) ** 2);
  const T = Math.tan(φ) ** 2;
  const C = e2 / (1 - e2) * Math.cos(φ) ** 2;
  const A = Math.cos(φ) * (λ - λ0);
  const M = a * ((1 - e2/4 - 3*e2*e2/64) * φ
                - (3*e2/8 + 3*e2*e2/32) * Math.sin(2*φ)
                + (15*e2*e2/256) * Math.sin(4*φ));
  const x = 0.9996 * N * (A + (1 - T + C) * A**3/6) + 500000;
  const y = 0.9996 * (M + N * Math.tan(φ) * (A*A/2 + (5 - T + 9*C) * A**4/24));
  return `${zone}${hemi}  ${Math.round(x).toLocaleString()}mE  ${Math.round(y).toLocaleString()}mN`;
}

/* ---------- 5. CLIMATE ---------- */
function renderClimate(peak) {
  const c = climateZone(peak.elev);
  const html = `
    <div class="climate-card">
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
    </div>
    <p><strong>${t("climate.recommended")}</strong> ${bestSeason(peak)}</p>
    <p><strong>${t("climate.monsoon_warn")}</strong> ${t("climate.monsoon_text")}</p>
    ${peak.elev >= 3000 ? `<p><strong>${t("climate.snowline")}</strong> ${t("climate.snowline_text")}</p>` : ''}
    ${peak.elev >= 2500 ? `<p><strong>${t("climate.altitude")}</strong> ${t("climate.altitude_text")}</p>` : ''}
  `;
  $("#climateInfo").innerHTML = html;
}

/* ---------- 6. NEARBY PEAKS ---------- */
function renderNearby(peak) {
  const list = nearestPeaks(peak, 6);
  $("#nearbyList").innerHTML = list.map(({ peak: p, km }) => {
    const slug = slugify(p.name);
    return `
      <li>
        <a href="peak.html?id=${slug}">
          <strong>${locField(p, "name")}</strong>
          <span class="nearby-meta">${p.elev.toLocaleString()} m • ${localizeRegion(p.region)} • <em>${km.toFixed(0)} ${t("nearby.away")}</em></span>
        </a>
      </li>`;
  }).join("");
}

/* ---------- 7. BEFORE YOU GO ---------- */
function renderBeforeYouGo(peak) {
  const items = [];
  if (peak.elev >= 4000) items.push(t("byg.crampons"));
  if (peak.elev >= 3000) items.push(t("byg.diamox"));
  if (peak.elev >= 2500) items.push(t("byg.sleeping_bag"));
  items.push(t("byg.sat_messenger"));
  items.push(t("byg.permit"));
  items.push(t("byg.insurance"));
  if (peak.region === "Kachin" || peak.region === "Sagaing") items.push(t("byg.zone_permit"));
  if (peak.elev < 1500) items.push(t("byg.malaria"));
  items.push(t("byg.cash"));

  $("#beforeYouGo").innerHTML = items.map(i => `<li>${i}</li>`).join("");
}

/* ---------- 8. WIKIPEDIA ----------
   Uses the current-language Wikipedia edition first, falling back to
   English if no Burmese article exists.                              */
async function loadWikipedia(peak) {
  // Reset visibility — important when language switches and we re-render
  $("#wikiBlock").hidden = true;
  $("#wikiUnavailable").hidden = true;

  const result = await fetchWikipediaSummary(peak);

  if (result) {
    const { data, lang, title } = result;
    $("#wikiExtract").textContent = data.extract;
    $("#wikiLink").href = data.content_urls?.desktop?.page ||
                          `${wikiBaseUrl(lang)}/wiki/${encodeURIComponent(title)}`;
    // If we fell back to English in Burmese mode, surface that to the reader
    const fallback = (getLang() === "my" && lang === "en");
    const heading = $("#wikiBlock h3");
    if (heading) {
      heading.textContent = fallback
        ? `📖 ${t("peakpage.wiki.title").replace(/^📖\s*/, "")} (English fallback)`
        : t("peakpage.wiki.title");
    }
    $("#wikiBlock").hidden = false;
  } else {
    const searchBase = wikiBaseUrl();
    const searchTerm = locField(peak, "name") || peak.name;
    $("#wikiSearchLink").href =
      `${searchBase}/w/index.php?search=${encodeURIComponent(searchTerm)}`;
    $("#wikiUnavailable").hidden = false;
  }
}

/* ---------- 9. PHOTOS ---------- */
async function loadPhotos(peak) {
  const gallery = $("#photoGallery");
  const queries = [
    peak.wiki?.replace(/_/g, " "),
    peak.name,
    `${peak.name} Myanmar`,
    `${peak.region} State Myanmar mountains`
  ].filter(Boolean);

  const images = [];

  // 1) Try Wikipedia page image first (preferring current language edition)
  const wikiResult = await fetchWikipediaSummary(peak);
  if (wikiResult) {
    const d = wikiResult.data;
    const caption = wikiResult.title.replace(/_/g, " ");
    const credit = wikiResult.lang === "my" ? "မြန်မာဝီကီပီးဒီးယား" : "Wikipedia";
    if (d.originalimage)  images.push({ url: d.originalimage.source, caption, credit });
    else if (d.thumbnail) images.push({ url: d.thumbnail.source,     caption, credit });
  }

  // 2) Wikimedia Commons image search
  for (const q of queries) {
    if (images.length >= 6) break;
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q)}&gsrlimit=6&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=600&format=json&origin=*`;
      const r = await fetch(url);
      if (!r.ok) continue;
      const d = await r.json();
      const pages = d?.query?.pages;
      if (!pages) continue;
      Object.values(pages).forEach(p => {
        const info = p.imageinfo?.[0];
        if (!info) return;
        const ext = info.url.split(".").pop().toLowerCase();
        if (!["jpg","jpeg","png","webp"].includes(ext)) return;
        if (images.find(i => i.url === info.url)) return;
        const credit = info.extmetadata?.Artist?.value?.replace(/<[^>]+>/g, "") || "Wikimedia Commons";
        images.push({
          url: info.url,
          thumb: info.thumburl || info.url,
          caption: p.title.replace(/^File:/, "").replace(/\.[^.]+$/, ""),
          credit,
        });
      });
    } catch {}
  }

  renderGallery(images.slice(0, 6));
}

function renderGallery(images) {
  const gallery = $("#photoGallery");
  if (!images.length) {
    gallery.innerHTML = `
      <div class="photo-empty">
        <p>📷 No photos found on Wikimedia Commons for this peak.</p>
        <p style="font-size:0.85rem; color:var(--ink-dim);">Try searching <a href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent($("#peakName").textContent + " Myanmar")}" target="_blank" rel="noopener">Wikimedia Commons →</a></p>
      </div>`;
    return;
  }
  gallery.innerHTML = images.map(img => `
    <figure class="photo-item">
      <a href="${img.url}" target="_blank" rel="noopener">
        <img src="${img.thumb || img.url}" alt="${escapeHtml(img.caption)}" loading="lazy" onerror="this.parentElement.parentElement.remove()" />
      </a>
      <figcaption>
        <span class="photo-caption">${escapeHtml(img.caption)}</span>
        <span class="photo-credit-inline">© ${escapeHtml(img.credit)}</span>
      </figcaption>
    </figure>
  `).join("");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

/* ---------- 10. WEATHER ---------- */
async function loadWeather(peak) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${peak.lat}&longitude=${peak.lon}` +
              `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,` +
              `weather_code,wind_speed_10m,wind_direction_10m,pressure_msl` +
              `&daily=weather_code,temperature_2m_max,temperature_2m_min,` +
              `precipitation_sum,wind_speed_10m_max,sunrise,sunset,uv_index_max` +
              `&hourly=temperature_2m,precipitation_probability` +
              `&timezone=auto&forecast_days=7`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API " + res.status);
    const data = await res.json();
    renderWeatherNow(data);
    renderForecast(data);
  } catch (e) {
    $("#peakWeatherNow").innerHTML = `<p class="placeholder">⚠ Could not load weather: ${e.message}</p>`;
  }
}

function renderWeatherNow(data) {
  const c = data.current;
  const [icon, desc] = wmoInfo(c.weather_code);
  $("#peakWeatherNow").innerHTML = `
    <div class="icon-big" aria-hidden="true">${icon}</div>
    <div class="now-grid">
      <div><small>${t("weather.now.conditions")}</small><strong>${desc}</strong></div>
      <div><small>${t("weather.now.temp")}</small><strong>${Math.round(c.temperature_2m)}°C</strong></div>
      <div><small>${t("weather.now.feels")}</small><strong>${Math.round(c.apparent_temperature)}°C</strong></div>
      <div><small>${t("weather.now.humidity")}</small><strong>${c.relative_humidity_2m}%</strong></div>
      <div><small>${t("weather.now.wind")}</small><strong>${Math.round(c.wind_speed_10m)} km/h ${windDir(c.wind_direction_10m)}</strong></div>
      <div><small>${t("weather.now.pressure")}</small><strong>${Math.round(c.pressure_msl)} hPa</strong></div>
    </div>`;
}

function windDir(deg) {
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  return dirs[Math.round(deg / 45) % 8];
}

function renderForecast(data) {
  const days = data.daily;
  const fc = $("#peakForecast");
  fc.innerHTML = "";
  for (let i = 0; i < days.time.length; i++) {
    const date = new Date(days.time[i]);
    const dayKeys = ["day.sun","day.mon","day.tue","day.wed","day.thu","day.fri","day.sat"];
    const name = i === 0 ? t("day.today") : `${t(dayKeys[date.getDay()])} ${date.getDate()}`;
    const [ic, dc] = wmoInfo(days.weather_code[i]);
    const sunrise = days.sunrise[i].split("T")[1];
    const sunset  = days.sunset[i].split("T")[1];

    const el = document.createElement("div");
    el.className = "forecast-day";
    el.innerHTML = `
      <div class="day-name">${name}</div>
      <div class="icon" title="${dc}">${ic}</div>
      <div class="temps">
        <span class="max">${Math.round(days.temperature_2m_max[i])}°</span> /
        <span class="min">${Math.round(days.temperature_2m_min[i])}°</span>
      </div>
      <div class="precip">💧 ${days.precipitation_sum[i].toFixed(1)} mm</div>
      <div class="precip">💨 ${Math.round(days.wind_speed_10m_max[i])} km/h</div>
      <div class="precip">☀ UV ${days.uv_index_max[i].toFixed(0)}</div>
      <div class="precip" style="font-size:0.7rem;">🌅 ${sunrise.slice(0,5)} 🌇 ${sunset.slice(0,5)}</div>`;
    fc.appendChild(el);
  }
}

/* ---------- 11. GPX DOWNLOAD ---------- */
function setupGpxDownload(peak) {
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Peaks of Myanmar" xmlns="http://www.topografix.com/GPX/1/1">
  <wpt lat="${peak.lat}" lon="${peak.lon}">
    <ele>${peak.elev}</ele>
    <name>${peak.name}</name>
    <desc>${peak.info}</desc>
    <type>Mountain summit</type>
  </wpt>
</gpx>`;
  const blob = new Blob([gpx], { type: "application/gpx+xml" });
  const url = URL.createObjectURL(blob);
  const link = $("#gpxDownload");
  link.href = url;
  link.download = `${slugify(peak.name)}.gpx`;
}

/* ---------- 12. UTIL ---------- */
function shortSeason(peak) {
  if (peak.elev >= 4500) return "Nov – Feb";
  if (peak.elev >= 3000) return "Oct – Mar";
  return "Oct – Apr";
}
