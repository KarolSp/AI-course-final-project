/* =================================================================
   Trail detail page logic
   Reads ?id=<trail-id> from URL, looks up the trail in TRAILS,
   renders all sections, fetches Wikipedia + Commons photos + weather
   + real OSM trail data via Overpass.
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

let _currentTrail = null;
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  mountLangSwitcher("#langSwitch");
  applyTranslations();
  window.onLangChange = () => {
    if (_currentTrail) {
      applyTranslations();
      renderTrail(_currentTrail);
    }
  };

  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) return showNotFound();
  const trail = findTrailById(id);
  if (!trail) return showNotFound();

  _currentTrail = trail;
  document.title = `${locField(trail, "name")} — ${t("site.title")}`;
  renderTrail(trail);
});

function showNotFound() {
  $("#trailLoading").hidden = true;
  $("#trailNotFound").hidden = false;
}

/* ---------- RENDER ---------- */
function renderTrail(trail) {
  $("#trailLoading").hidden = true;
  $("#trailArticle").hidden = false;

  // HERO
  $("#trailRegion").innerHTML = `📍 ${locField(trail, "region")}`;
  $("#trailName").textContent = locField(trail, "name");
  $("#trailShortDesc").textContent = locField(trail, "shortDesc");
  $("#qsDays").textContent = trail.days;
  $("#qsDist").innerHTML = `${trail.dist}<em> km</em>`;
  $("#qsGain").innerHTML = `${trail.elevGain.toLocaleString()}<em> m</em>`;
  $("#qsDiff").innerHTML = `<span style="color:${diffColors[trail.difficulty]}">${diffLabel(trail.difficulty)}</span>`;
  $("#qsSeason").textContent = trail.season;
  $("#qsPeak").textContent = trail.peakRef;

  document.querySelector(".trail-hero").style.setProperty("--peak-tint", diffColors[trail.difficulty]);

  // OVERVIEW
  $("#trailDesc").textContent = locField(trail, "desc") || trail.desc;
  $("#trailCost").textContent = trail.cost;
  $("#trailPermit").innerHTML = trail.permitRequired
    ? `<span style="color:var(--bad)">${t("trailpage.permit.yes")}</span>`
    : `<span style="color:var(--good)">${t("trailpage.permit.no")}</span>`;
  $("#trailGuide").innerHTML = trail.guideRequired
    ? `<span style="color:var(--warn)">${t("trailpage.guide.rec")}</span>`
    : `<span style="color:var(--good)">${t("trailpage.guide.opt")}</span>`;

  // PERMITS
  renderPermitInfo(trail);

  // ITINERARY
  renderItinerary(trail);

  // ELEVATION PROFILE
  renderElevProfile(trail);

  // HIGHLIGHTS & HAZARDS
  $("#highlightsList").innerHTML = trail.highlights.map(h => `<li>${h}</li>`).join("");
  $("#hazardsList").innerHTML = trail.hazards.map(h => `<li>${h}</li>`).join("");

  // MAP
  initTrailMap(trail);

  // QUICK LINKS
  const midLat = (trail.startLat + trail.endLat) / 2;
  const midLon = (trail.startLon + trail.endLon) / 2;
  $("#osmLink").href    = `https://www.openstreetmap.org/?mlat=${midLat}&mlon=${midLon}#map=10/${midLat}/${midLon}`;
  $("#googleLink").href = `https://www.google.com/maps/@${midLat},${midLon},11z`;
  setupGpxDownload(trail);

  // ASYNC
  loadWeather(trail);
  loadWikipedia(trail);
  loadPhotos(trail);
}

/* ---------- ITINERARY ---------- */
function renderItinerary(trail) {
  const list = $("#itineraryList");
  list.innerHTML = trail.stages.map(s => `
    <li>
      <div class="day-label">${t("trailpage.day")} ${s.day}</div>
      <div class="day-leg"><strong>${s.leg}</strong></div>
      <div class="day-activity">${s.activity}</div>
      <div class="day-terrain"><em>${t("trailpage.terrain")}</em> ${s.terrain}</div>
    </li>
  `).join("");
}

/* ---------- PERMITS ---------- */
function renderPermitInfo(trail) {
  const html = `
    <div class="permit-card ${trail.permitRequired ? "permit-required" : "permit-easy"}">
      <h3>${trail.permitRequired ? t("trailpage.permit_card.yes") : t("trailpage.permit_card.no")}</h3>
      <p>${trail.permitNote}</p>
    </div>
    <p><strong>${t("trailpage.guide_text")}</strong> ${trail.guideRequired ? t("trailpage.guide.yes_text") : t("trailpage.guide.no_text")}</p>
    <p><strong>${t("trailpage.season")}</strong> ${trail.season}</p>
    <p><strong>${t("trailpage.cost_label")}</strong> ${trail.cost}</p>
  `;
  $("#permitInfo").innerHTML = html;
}

/* ---------- ELEVATION PROFILE ---------- */
function renderElevProfile(trail) {
  const wp = trail.waypoints;
  if (!wp || wp.length < 2) return;

  // Compute cumulative distance for each waypoint
  const dists = [0];
  for (let i = 1; i < wp.length; i++) {
    dists.push(dists[i-1] + haversine(wp[i-1][0], wp[i-1][1], wp[i][0], wp[i][1]));
  }
  const totalDist = dists[dists.length - 1];
  const elevs = wp.map(w => w[3]);
  const maxElev = Math.max(...elevs);
  const minElev = Math.min(...elevs);
  const range = Math.max(50, maxElev - minElev);

  const W = 100, H = 100; // viewBox units (responsive via CSS)
  const padding = { l: 6, r: 4, t: 6, b: 14 };
  const plotW = W - padding.l - padding.r;
  const plotH = H - padding.t - padding.b;

  const x = i => padding.l + (dists[i] / totalDist) * plotW;
  const y = e => padding.t + plotH - ((e - minElev) / range) * plotH;

  // Area path
  let area = `M ${x(0)},${padding.t + plotH} `;
  wp.forEach((w, i) => { area += `L ${x(i).toFixed(2)},${y(w[3]).toFixed(2)} `; });
  area += `L ${x(wp.length - 1)},${padding.t + plotH} Z`;

  // Line path
  let line = "";
  wp.forEach((w, i) => { line += (i === 0 ? "M " : "L ") + `${x(i).toFixed(2)},${y(w[3]).toFixed(2)} `; });

  // Waypoint dots + labels
  const dots = wp.map((w, i) =>
    `<circle cx="${x(i).toFixed(2)}" cy="${y(w[3]).toFixed(2)}" r="0.9" fill="#ffb347" stroke="#0b1620" stroke-width="0.3"/>`
  ).join("");

  $("#elevProfile").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="elev-svg">
      <defs>
        <linearGradient id="elevGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb347" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ffb347" stop-opacity="0.05"/>
        </linearGradient>
      </defs>
      <path d="${area}" fill="url(#elevGrad)"/>
      <path d="${line}" fill="none" stroke="#ffb347" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
      <text x="${padding.l}" y="${padding.t - 1}" class="elev-label">${maxElev} m</text>
      <text x="${padding.l}" y="${padding.t + plotH + 4}" class="elev-label">${minElev} m</text>
      <text x="${W - padding.r}" y="${padding.t + plotH + 10}" text-anchor="end" class="elev-label">${totalDist.toFixed(0)} km</text>
      <text x="${padding.l}" y="${padding.t + plotH + 10}" class="elev-label">0 km</text>
    </svg>
    <div class="elev-waypoints">
      ${wp.map((w, i) => `<div class="elev-wp"><strong>${w[3]} m</strong><span>${w[2]}</span><em>${dists[i].toFixed(0)} km</em></div>`).join("")}
    </div>
  `;
  $("#elevSummary").innerHTML = `
    ${t("elev.total")} <strong>${totalDist.toFixed(0)} km</strong> &nbsp;•&nbsp;
    ${t("elev.range")} <strong>${minElev}–${maxElev} m</strong> &nbsp;•&nbsp;
    ${t("elev.gain")} <strong>${trail.elevGain.toLocaleString()} m</strong>
  `;
}

function showMapError(map) {
  const c = map.getContainer();
  const overlay = document.createElement("div");
  overlay.className = "map-error";
  overlay.style.cssText = "position:absolute;inset:0;z-index:1000;pointer-events:auto;";
  overlay.innerHTML = `
    <h3>⚠ Map tiles couldn't load</h3>
    <p>Every map-tile provider was blocked. Check your internet connection or any ad/script blocker, then refresh.</p>
    <p>The route waypoints, elevation profile and weather forecasts on the rest of the page are unaffected.</p>`;
  c.appendChild(overlay);
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371, toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1), dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/* ---------- MAP ---------- */
function initTrailMap(trail) {
  if (typeof L === "undefined") {
    $("#trailMap").innerHTML = '<div class="map-error"><p>Map library blocked.</p></div>';
    return;
  }

  const map = L.map("trailMap", {
    scrollWheelZoom: true,
    wheelPxPerZoomLevel: 100,
    zoomDelta: 0.5, zoomSnap: 0.25,
    preferCanvas: false,
  });

  /* Set view BEFORE adding tile layers, so Leaflet knows which tiles to request.
     Without setView, an addTo(map) sits idle and you get a black container.   */
  const routeCoords = trail.waypoints.map(w => [w[0], w[1]]);
  const initialBounds = L.latLngBounds(routeCoords);
  map.fitBounds(initialBounds.pad(0.2));

  /* Define every available base layer up front. The defaults match the
     main page (CartoDB Voyager), which we've confirmed loads reliably.    */
  const cartoBase = L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
    {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19, subdomains: "abcd", crossOrigin: true,
    }
  );
  const esriTopo = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri — World Topo", maxZoom: 18, crossOrigin: true }
  );
  const esriSat = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { attribution: "Tiles &copy; Esri — World Imagery", maxZoom: 18, crossOrigin: true }
  );
  const openTopo = L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenTopoMap (CC-BY-SA)",
    maxZoom: 17, subdomains: "abc", crossOrigin: true,
  });

  // Add the default base AFTER setView is set so tiles start loading immediately
  cartoBase.addTo(map);

  // Track tile load success — if even Carto fails completely, show an error
  let cartoLoaded = false;
  cartoBase.on("load", () => { cartoLoaded = true; });
  cartoBase.on("tileerror", () => {
    setTimeout(() => {
      if (!cartoLoaded && !cartoBase._fellBack) {
        cartoBase._fellBack = true;
        console.warn("CARTO tiles failing → trying Esri Topo");
        map.removeLayer(cartoBase);
        esriTopo.addTo(map);
        esriTopo.on("tileerror", () => {
          setTimeout(() => {
            if (!esriTopo._loaded) showMapError(map);
          }, 4000);
        });
        esriTopo.on("load", () => { esriTopo._loaded = true; });
      }
    }, 4000);
  });

  // Waymarked Trails overlay — opt-in only, since its tiles often 404 over
  // areas with no marked hiking routes (much of Myanmar)
  const hikingOverlay = L.tileLayer(
    "https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png",
    { attribution: '&copy; Waymarked Trails', maxZoom: 18, opacity: 0.85, crossOrigin: true }
  );

  // The planned route — bright connecting line through waypoints
  const routeLine = L.polyline(routeCoords, {
    color: "#ffb347", weight: 5, opacity: 0.95,
    lineJoin: "round", lineCap: "round",
  }).addTo(map);
  // White halo underneath for visibility
  const routeHalo = L.polyline(routeCoords, {
    color: "#000", weight: 8, opacity: 0.35,
  }).addTo(map);
  routeHalo.bringToBack();

  // Waypoint markers
  trail.waypoints.forEach((w, i) => {
    const isFirst = i === 0, isLast = i === trail.waypoints.length - 1;
    const color = isLast ? diffColors[trail.difficulty] : (isFirst ? "#6fc3df" : "#ffb347");
    const symbol = isLast ? "⛰" : isFirst ? "🚩" : (i + 1).toString();
    const size = isLast ? 38 : isFirst ? 32 : 26;
    const icon = L.divIcon({
      className: "peak-pin",
      html: `<div class="peak-pin-inner" style="background:${color};width:${size}px;height:${size}px;line-height:${size-4}px;font-size:${isLast || isFirst ? "1rem" : "0.78rem"};">${symbol}</div>`,
      iconSize: [size, size], iconAnchor: [size/2, size/2],
    });
    L.marker([w[0], w[1]], { icon, zIndexOffset: isLast ? 1000 : 0 })
      .addTo(map)
      .bindPopup(`<strong>${w[2]}</strong><br>${w[3].toLocaleString()} m`);
  });

  // Re-fit now that route is drawn (initial fit above used raw coords)
  map.fitBounds(routeLine.getBounds().pad(0.15));

  // Trails layer (Overpass)
  const trailsLayer = L.layerGroup().addTo(map);

  // Layer toggle — multiple base options so user can swap if one is slow
  L.control.layers(
    {
      "Street (CARTO)": cartoBase,
      "Topographic (Esri)": esriTopo,
      "Topographic (OpenTopoMap)": openTopo,
      "Satellite (Esri)": esriSat,
    },
    {
      "Marked hiking routes (Waymarked)": hikingOverlay,
      "OSM trails near route": trailsLayer,
      "Planned route": L.layerGroup([routeLine, routeHalo]).addTo(map),
    },
    { collapsed: true, position: "topright" }
  ).addTo(map);

  // Nudge Leaflet to recalculate tile container size after the page settles —
  // fixes cases where the container was 0×0 at construction time
  setTimeout(() => map.invalidateSize(), 100);
  setTimeout(() => map.invalidateSize(), 600);

  // Legend
  const legend = L.control({ position: "bottomleft" });
  legend.onAdd = () => {
    const div = L.DomUtil.create("div", "map-legend");
    div.innerHTML = `
      <strong>Map key</strong>
      <div><span style="background:#ffb347; width:18px; height:3px; border-radius:0;"></span>Planned route</div>
      <div><span style="background:#8e7cc3; width:18px; height:3px; border-radius:0;"></span>Marked route</div>
      <div><span style="background:#e63946; width:18px; height:3px; border-radius:0;"></span>OSM path</div>
      <div><span style="background:#f4a261; width:18px; height:3px; border-radius:0;"></span>OSM track</div>
      <div><span style="background:#6fc3df"></span>Trailhead</div>
      <div><span style="background:${diffColors[trail.difficulty]}"></span>Summit</div>`;
    return div;
  };
  legend.addTo(map);

  // Fetch real OSM trails around the route
  loadTrailsFromOverpass(trail, trailsLayer);

  // Wheel zoom containment
  map.getContainer().addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) e.preventDefault();
  }, { passive: false });
}

/* Fetch OSM trail polylines & POIs around every route waypoint */
async function loadTrailsFromOverpass(trail, layer) {
  const radius = trail.elevGain > 3000 ? 4000 : 2500;
  const wayClauses = trail.waypoints
    .map(w => `way["highway"~"^(path|footway|track|bridleway|steps)$"](around:${radius},${w[0]},${w[1]});`)
    .join("\n      ");
  const poiClauses = trail.waypoints
    .map(w => `node["tourism"~"^(alpine_hut|wilderness_hut|camp_site|viewpoint)$"](around:${radius},${w[0]},${w[1]});`)
    .join("\n      ");

  const query = `
    [out:json][timeout:30];
    (
      ${wayClauses}
      ${poiClauses}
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
    } catch (e) { console.warn("Overpass failed", url, e.message); }
  }
  if (!data) return;

  data.elements.forEach(el => {
    if (el.type === "way" && el.geometry) {
      const coords = el.geometry.map(g => [g.lat, g.lon]);
      L.polyline(coords, trailStyle(el.tags || {})).addTo(layer)
       .bindPopup(trailPopup(el.tags || {}));
    } else if (el.type === "node" && el.tags) {
      const m = poiMarker(el);
      if (m) m.addTo(layer);
    }
  });
}

function trailStyle(tags) {
  const hw = tags.highway;
  let color, weight, dash;
  if (tags.route === "hiking")  { color = "#8e7cc3"; weight = 4;   dash = "1,0"; }
  else if (hw === "path")       { color = "#e63946"; weight = 3;   dash = "6,4"; }
  else if (hw === "footway")    { color = "#2a9d8f"; weight = 2.5; dash = "4,4"; }
  else if (hw === "track")      { color = "#f4a261"; weight = 2.5; dash = "1,0"; }
  else if (hw === "steps")      { color = "#e63946"; weight = 2.5; dash = "2,3"; }
  else if (hw === "bridleway")  { color = "#a07041"; weight = 2.5; dash = "8,3"; }
  else                          { color = "#cccccc"; weight = 2;   dash = "4,4"; }
  return { color, weight, dashArray: dash, opacity: 0.85, lineJoin: "round", lineCap: "round" };
}

function trailPopup(tags) {
  const name = tags.name || tags.ref || (tags.highway ? tags.highway.replace(/_/g, " ") : "Trail");
  const sac  = tags.sac_scale ? `<br>Difficulty: <em>${tags.sac_scale.replace(/_/g, " ")}</em>` : "";
  return `<strong>${escapeHtml(name)}</strong><br><small>${tags.highway || tags.route || "trail"}</small>${sac}`;
}

function poiMarker(el) {
  const t = el.tags;
  let symbol, label;
  if (t.tourism === "alpine_hut" || t.tourism === "wilderness_hut") { symbol = "🛖"; label = "Hut"; }
  else if (t.tourism === "camp_site") { symbol = "⛺"; label = "Camp site"; }
  else if (t.tourism === "viewpoint") { symbol = "👁";  label = "Viewpoint"; }
  else return null;
  const icon = L.divIcon({
    className: "poi-pin",
    html: `<div class="poi-pin-inner">${symbol}</div>`,
    iconSize: [22, 22], iconAnchor: [11, 11],
  });
  return L.marker([el.lat, el.lon], { icon })
    .bindPopup(`<strong>${escapeHtml(t.name || label)}</strong><br><small>${label}</small>`);
}

/* ---------- WEATHER ---------- */
async function loadWeather(trail) {
  // Trailhead
  fetchAndRender(trail.startLat, trail.startLon, trail.startName, "weatherStartNow", "weatherStartForecast");
  // Summit (or destination)
  fetchAndRender(trail.endLat, trail.endLon, trail.endName, "weatherEndNow", "weatherEndForecast");
}

async function fetchAndRender(lat, lon, label, nowId, fcId) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
              `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl` +
              `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,sunrise,sunset,uv_index_max` +
              `&timezone=auto&forecast_days=7`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API " + res.status);
    const data = await res.json();
    renderWeatherNow(data, label, nowId);
    renderForecast(data, fcId);
  } catch (e) {
    $("#" + nowId).innerHTML = `<p class="placeholder">⚠ Could not load weather: ${e.message}</p>`;
  }
}

function renderWeatherNow(data, label, id) {
  const c = data.current;
  const [icon, desc] = wmoInfo(c.weather_code);
  $("#" + id).innerHTML = `
    <h3 style="grid-column:1/-1; margin:0 0 4px; color:var(--accent); font-size:1rem;">${label}</h3>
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
  return ["N","NE","E","SE","S","SW","W","NW"][Math.round(deg / 45) % 8];
}

function renderForecast(data, id) {
  const days = data.daily;
  const fc = $("#" + id);
  fc.innerHTML = "";
  for (let i = 0; i < days.time.length; i++) {
    const date = new Date(days.time[i]);
    const dayKeys = ["day.sun","day.mon","day.tue","day.wed","day.thu","day.fri","day.sat"];
    const name = i === 0 ? t("day.today") : `${t(dayKeys[date.getDay()])} ${date.getDate()}`;
    const [ic, dc] = wmoInfo(days.weather_code[i]);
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
      <div class="precip">💨 ${Math.round(days.wind_speed_10m_max[i])} km/h</div>`;
    fc.appendChild(el);
  }
}

/* ---------- WIKIPEDIA ----------
   Uses current-language edition first, falls back to English.        */
async function loadWikipedia(trail) {
  $("#wikiBlock").hidden = true;
  $("#wikiUnavailable").hidden = true;

  // Trails reference a summit/lake article — fall back to that lookup
  const lookup = trail.wiki || trail.wiki_my
    ? trail
    : { name: trail.peakRef, wiki: trail.wiki, wiki_my: trail.wiki_my };

  const result = await fetchWikipediaSummary(lookup);
  if (result) {
    const { data, lang, title } = result;
    $("#wikiExtract").textContent = data.extract;
    $("#wikiLink").href = data.content_urls?.desktop?.page ||
                          `${wikiBaseUrl(lang)}/wiki/${encodeURIComponent(title)}`;
    $("#wikiBlock").hidden = false;
  } else {
    const searchBase = wikiBaseUrl();
    const searchTerm = locField(trail, "name") || trail.name;
    $("#wikiSearchLink").href =
      `${searchBase}/w/index.php?search=${encodeURIComponent(searchTerm)}`;
    $("#wikiUnavailable").hidden = false;
  }
}

/* ---------- PHOTOS ---------- */
async function loadPhotos(trail) {
  const images = [];

  // Wikipedia page image first (preferring current language edition)
  const lookup = trail.wiki || trail.wiki_my
    ? trail
    : { name: trail.peakRef, wiki: trail.wiki, wiki_my: trail.wiki_my };
  const wikiResult = await fetchWikipediaSummary(lookup);
  if (wikiResult) {
    const d = wikiResult.data;
    const caption = wikiResult.title.replace(/_/g, " ");
    const credit = wikiResult.lang === "my" ? "မြန်မာဝီကီပီးဒီးယား" : "Wikipedia";
    if (d.originalimage)  images.push({ url: d.originalimage.source, thumb: d.thumbnail?.source, caption, credit });
    else if (d.thumbnail) images.push({ url: d.thumbnail.source,     thumb: d.thumbnail.source, caption, credit });
  }

  // Commons searches
  const queries = [trail.peakRef, trail.name, `${trail.peakRef} Myanmar`, `${trail.region} Myanmar`];
  for (const q of queries) {
    if (images.length >= 8) break;
    try {
      const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(q)}&gsrlimit=6&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=600&format=json&origin=*`;
      const r = await fetch(url);
      if (!r.ok) continue;
      const d = await r.json();
      Object.values(d?.query?.pages || {}).forEach(p => {
        const info = p.imageinfo?.[0]; if (!info) return;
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
  renderGallery(images.slice(0, 8));
}

function renderGallery(images) {
  const gallery = $("#photoGallery");
  if (!images.length) {
    gallery.innerHTML = `<div class="photo-empty"><p>📷 No photos found on Wikimedia Commons.</p></div>`;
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

/* ---------- GPX EXPORT ---------- */
function setupGpxDownload(trail) {
  const wpts = trail.waypoints.map(w =>
    `  <wpt lat="${w[0]}" lon="${w[1]}"><ele>${w[3]}</ele><name>${escapeXml(w[2])}</name></wpt>`
  ).join("\n");
  const trkpts = trail.waypoints.map(w =>
    `      <trkpt lat="${w[0]}" lon="${w[1]}"><ele>${w[3]}</ele></trkpt>`
  ).join("\n");
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Peaks of Myanmar" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${escapeXml(trail.name)}</name><desc>${escapeXml(trail.shortDesc)}</desc></metadata>
${wpts}
  <trk>
    <name>${escapeXml(trail.name)}</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>`;
  const blob = new Blob([gpx], { type: "application/gpx+xml" });
  const url = URL.createObjectURL(blob);
  const link = $("#gpxDownload");
  link.href = url;
  link.download = `${trail.id}.gpx`;
}

function escapeXml(s) {
  return String(s).replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]
  ));
}
