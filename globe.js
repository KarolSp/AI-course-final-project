/* =================================================================
   Hub-page live widgets:
   1. Myanmar Standard Time clock (Asia/Yangon, UTC+6:30)
   2. World map with live day/night terminator + subsolar sun marker
   ================================================================= */

(function () {
  const $ = (s) => document.querySelector(s);

  /* ---------- 1. CLOCK ---------- */
  function pad(n) { return n.toString().padStart(2, "0"); }
  function fmtTimeMM() {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Yangon",
    }).format(new Date());
  }
  function fmtDateMM() {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
      timeZone: "Asia/Yangon",
    }).format(new Date());
  }
  function tickClock() {
    const tEl = $("#myanmarTime");
    const dEl = $("#myanmarDate");
    if (!tEl || !dEl) return;
    try {
      tEl.textContent = fmtTimeMM();
      dEl.textContent = fmtDateMM();
    } catch {
      // Manual UTC+6:30 fallback
      const now = new Date();
      const mm = new Date(now.getTime() + 6.5 * 3600 * 1000);
      tEl.textContent = `${pad(mm.getUTCHours())}:${pad(mm.getUTCMinutes())}:${pad(mm.getUTCSeconds())}`;
      dEl.textContent = mm.toUTCString().slice(0, 16);
    }
  }

  /* ---------- 2. SOLAR POSITION (subsolar point) ----------
     Simple approximation accurate to <1° — good enough for visualisation. */
  function subsolarPoint(date) {
    const dayOfYear = Math.floor(
      (date - new Date(Date.UTC(date.getUTCFullYear(), 0, 0))) / 86400000
    );
    const N = dayOfYear;
    // Solar declination (Cooper's formula)
    const decl = 23.44 * Math.sin((2 * Math.PI * (N - 81)) / 365);
    // Equation of time, minutes (Spencer's simplified)
    const b = (2 * Math.PI * (N - 81)) / 365;
    const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
    // Subsolar longitude: at solar noon (UTC 12:00 - EOT/60), sun is at lon=0
    const utcHours = date.getUTCHours() +
                     date.getUTCMinutes() / 60 +
                     date.getUTCSeconds() / 3600;
    let lon = -(utcHours - 12 - eot / 60) * 15;
    lon = ((lon + 540) % 360) - 180;
    return { lat: decl, lon };
  }

  /* For a given longitude, the latitude where the terminator crosses */
  function terminatorLat(lon, sub) {
    const rad = Math.PI / 180;
    const declRad = sub.lat * rad;
    const dLonRad = (lon - sub.lon) * rad;
    // Latitude where solar elevation = 0 (sunset/sunrise)
    const lat = Math.atan(-Math.cos(dLonRad) / Math.tan(declRad));
    return lat / rad;
  }

  /* ---------- 3. PROJECTION (Equirectangular) ---------- */
  const W = 720, H = 360;
  function project(lon, lat) {
    return {
      x: ((lon + 180) / 360) * W,
      y: ((90 - lat) / 180) * H,
    };
  }

  /* ---------- 4. DRAW GRID ---------- */
  function drawGrid() {
    const g = $("#globeGrid");
    if (!g) return;
    let html = "";
    for (let lon = -180; lon <= 180; lon += 30) {
      const x = project(lon, 0).x;
      html += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" />`;
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = project(0, lat).y;
      html += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" />`;
    }
    // Equator + tropics highlighted
    const eq = project(0, 0).y;
    html += `<line x1="0" y1="${eq}" x2="${W}" y2="${eq}" class="grid-equator"/>`;
    g.innerHTML = html;
  }

  /* ---------- 5. DRAW NIGHT POLYGON ---------- */
  function drawNight() {
    const path = $("#globeNight");
    const info = $("#globeSubInfo");
    if (!path) return;

    const now = new Date();
    const sub = subsolarPoint(now);

    // Sample terminator at every 2° of longitude
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      const lat = terminatorLat(lon, sub);
      pts.push({ lon, lat });
    }

    // Build the night polygon by closing through the pole that's in night.
    // If subsolar lat is positive (NH summer) the south pole is in night.
    const nightPolar = sub.lat > 0 ? -90 : 90;

    let d = "";
    pts.forEach((p, i) => {
      const { x, y } = project(p.lon, p.lat);
      d += (i === 0 ? "M " : "L ") + `${x.toFixed(1)} ${y.toFixed(1)} `;
    });
    // Close down to the night-side pole
    const right = project(180, nightPolar);
    const left  = project(-180, nightPolar);
    d += `L ${right.x.toFixed(1)} ${right.y.toFixed(1)} `;
    d += `L ${left.x.toFixed(1)} ${left.y.toFixed(1)} Z`;

    path.setAttribute("d", d);

    // Caption — keep the subsolar coordinates as text-only info
    if (info) {
      const lonStr = sub.lon >= 0 ? `${sub.lon.toFixed(1)}°E` : `${(-sub.lon).toFixed(1)}°W`;
      const latStr = sub.lat >= 0 ? `${sub.lat.toFixed(1)}°N` : `${(-sub.lat).toFixed(1)}°S`;
      info.textContent = `☀ ${latStr}, ${lonStr}`;
    }
  }

  /* ---------- 6. STARS on the night side ---------- */
  function drawStars() {
    const g = $("#globeStars");
    if (!g) return;
    let html = "";
    // Deterministic pseudo-random scatter so they don't dance on each redraw
    let seed = 1234;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let i = 0; i < 90; i++) {
      const x = rnd() * W;
      const y = rnd() * H;
      const r = rnd() * 1.2 + 0.4;
      const o = rnd() * 0.5 + 0.3;
      html += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff" opacity="${o.toFixed(2)}"/>`;
    }
    g.innerHTML = html;
  }

  /* ---------- 7. MYANMAR MARKER ---------- */
  function drawMyanmar() {
    const g = $("#globeMyanmar");
    if (!g) return;
    const { x, y } = project(96, 19); // approximate centroid
    g.innerHTML = `
      <circle cx="${x}" cy="${y}" r="3.5" fill="#ffb347" stroke="#1a1208" stroke-width="0.8"/>
      <circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="#ffb347" stroke-width="1.5" opacity="0.7">
        <animate attributeName="r" from="3.5" to="14" dur="1.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" from="0.7" to="0" dur="1.8s" repeatCount="indefinite"/>
      </circle>
    `;
  }

  /* ---------- 8. WORLD MAP (continents) ---------- */
  async function drawWorldMap() {
    const g = $("#globeWorld");
    if (!g) return;
    // Natural Earth 110m countries via jsDelivr — small, no key, CORS-enabled
    const url = "https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_110m_admin_0_countries.geojson";
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const geo = await res.json();
      const paths = [];
      geo.features.forEach(f => {
        const geom = f.geometry;
        if (!geom) return;
        const polys = geom.type === "Polygon" ? [geom.coordinates]
                    : geom.type === "MultiPolygon" ? geom.coordinates
                    : null;
        if (!polys) return;
        polys.forEach(rings => {
          rings.forEach(ring => {
            let d = "";
            ring.forEach((coord, i) => {
              const { x, y } = project(coord[0], coord[1]);
              d += (i === 0 ? "M " : "L ") + `${x.toFixed(1)} ${y.toFixed(1)} `;
            });
            d += "Z";
            paths.push(d);
          });
        });
      });
      g.innerHTML = `<path d="${paths.join(" ")}" class="globe-land"/>`;
    } catch (e) {
      console.warn("World map fetch failed:", e.message);
    }
  }

  /* ---------- 9. BOOT ---------- */
  function init() {
    if (!$("#globeSvg")) return; // only run on the hub page
    drawGrid();
    drawStars();
    drawMyanmar();
    drawWorldMap();
    drawNight();
    tickClock();

    // Clock: every second.
    setInterval(tickClock, 1000);
    // Terminator: every minute is plenty (sun moves 0.25°/min of longitude).
    setInterval(drawNight, 60 * 1000);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
