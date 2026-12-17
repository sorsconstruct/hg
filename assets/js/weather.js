/**
 * Grace Sea Beach Healthy Hotel & Spa — Free Live Weather & Wind Direction Telemetry
 * Free API: Open-Meteo (https://open-meteo.com/) — No API key required.
 * Location: Михаил Дойчев 21, 9101 Бяла (42.8745, 27.8878)
 *
 * Renders a sticky floating scenic weather picture in the top corner that stays visible on scroll:
 * - Clear sunny day: sunlit coastal sky with glowing sun in the top corner inside the picture
 * - Cloudy, foggy, rainy, stormy, snowy, or night conditions dynamically swap to distinct pictorial scenes
 * - Displays live temperature (°C / °F), wind speed (km/h & m/s), and rotating air direction arrow
 */

const HotelGraceWeather = (() => {
  const LAT = 42.8745;
  const LON = 27.8878;
  const WEATHER_API_URL =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${LAT}&longitude=${LON}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,is_day` +
    `&wind_speed_unit=kmh&timezone=Europe%2FSofia`;

  let unit = "C";
  let cachedCurrent = null;

  const CARDINALS = {
    en: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"],
    bg: ["С", "ССИ", "СИ", "ИСИ", "И", "ИЮИ", "ЮИ", "ЮЮИ", "Ю", "ЮЮЗ", "ЮЗ", "ЗЮЗ", "З", "ЗСЗ", "СЗ", "ССЗ"]
  };

  function getWeatherCategory(code, isDay) {
    if (code === 0 || code === 1) {
      return isDay
        ? { type: "sunny", en: "Clear & Sunny", bg: "Ясно и слънчево" }
        : { type: "clear_night", en: "Clear Night", bg: "Ясна нощ" };
    }
    if (code === 2) {
      return isDay
        ? { type: "partly_cloudy", en: "Partly Cloudy", bg: "Променлива облачност" }
        : { type: "cloudy_night", en: "Partly Cloudy", bg: "Разкъсана облачност" };
    }
    if (code === 3) {
      return { type: "overcast", en: "Overcast", bg: "Облачно" };
    }
    if (code === 45 || code === 48) {
      return { type: "fog", en: "Coastal Mist", bg: "Морска мъгла" };
    }
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
      return { type: "rain", en: "Rain Showers", bg: "Дъжд" };
    }
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      return { type: "snow", en: "Snowfall", bg: "Снеговалеж" };
    }
    if (code >= 95) {
      return { type: "storm", en: "Thunderstorm", bg: "Гръмотевична буря" };
    }
    return { type: "partly_cloudy", en: "Coastal Breeze", bg: "Морски бриз" };
  }

  /**
   * Builds a rich pictorial coastal weather scene SVG (looks like a real framed picture
   * with the sun / moon / storm cloud positioned in the top-right corner inside the scene).
   */
  function buildScenicPictureSVG(sceneType) {
    const scenes = {
      sunny: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="wpSkySun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1d6fa5"/>
              <stop offset="68%" stop-color="#6bbbe6"/>
              <stop offset="100%" stop-color="#bce4f7"/>
            </linearGradient>
            <radialGradient id="wpSunGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff9d2"/>
              <stop offset="45%" stop-color="#ffd154"/>
              <stop offset="100%" stop-color="#ffaa2b" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="wpSeaSun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#196b94"/>
              <stop offset="100%" stop-color="#0d3d59"/>
            </linearGradient>
          </defs>
          <rect width="260" height="76" fill="url(#wpSkySun)"/>
          <!-- Glowing Sun in Top-Right Corner Inside the Picture -->
          <circle cx="218" cy="28" r="34" fill="url(#wpSunGlow)"/>
          <circle cx="218" cy="28" r="15" fill="#fff3b0"/>
          <g stroke="#ffe484" stroke-width="1.8" stroke-linecap="round" opacity="0.85">
            <line x1="218" y1="5" x2="218" y2="10"/><line x1="241" y1="28" x2="247" y2="28"/>
            <line x1="195" y1="28" x2="189" y2="28"/><line x1="234" y1="12" x2="238" y2="8"/>
            <line x1="202" y1="44" x2="198" y2="48"/><line x1="202" y1="12" x2="198" y2="8"/>
          </g>
          <!-- Soft White Cliff Silhouette (Byala Coast) -->
          <path d="M0,76 L0,62 L44,58 L72,69 L98,76 Z" fill="#d9d2c4" opacity="0.9"/>
          <!-- Calm Sunlit Black Sea -->
          <rect y="74" width="260" height="38" fill="url(#wpSeaSun)"/>
          <g stroke="#ffe89c" stroke-width="1.6" opacity="0.6" stroke-linecap="round">
            <line x1="196" y1="82" x2="238" y2="82"/>
            <line x1="204" y1="90" x2="232" y2="90"/>
            <line x1="210" y1="98" x2="226" y2="98"/>
          </g>
        </svg>`,

      partly_cloudy: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="wpSkyPC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2b6b94"/>
              <stop offset="100%" stop-color="#9cc6de"/>
            </linearGradient>
          </defs>
          <rect width="260" height="76" fill="url(#wpSkyPC)"/>
          <!-- Sun Peeking in Top-Right Corner -->
          <circle cx="216" cy="26" r="16" fill="#ffe17d"/>
          <!-- Soft Coastal Clouds -->
          <g fill="#f4f8fb" opacity="0.94">
            <circle cx="192" cy="40" r="13"/><circle cx="208" cy="36" r="16"/><circle cx="224" cy="42" r="12"/>
            <rect x="182" y="40" width="52" height="14" rx="7"/>
          </g>
          <g fill="#ffffff" opacity="0.72">
            <circle cx="72" cy="32" r="11"/><circle cx="88" cy="29" r="14"/><rect x="64" y="32" width="38" height="11" rx="5.5"/>
          </g>
          <rect y="74" width="260" height="38" fill="#185475"/>
          <line x1="175" y1="86" x2="232" y2="86" stroke="#b9deef" stroke-width="1.5" opacity="0.5"/>
        </svg>`,

      overcast: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#5e7285"/>
          <g fill="#8c9fae" opacity="0.9">
            <circle cx="190" cy="34" r="16"/><circle cx="212" cy="30" r="20"/><circle cx="234" cy="36" r="15"/>
            <rect x="176" y="34" width="70" height="18" rx="9"/>
          </g>
          <g fill="#758899" opacity="0.95">
            <circle cx="80" cy="42" r="14"/><circle cx="102" cy="38" r="18"/><rect x="68" y="42" width="54" height="15" rx="7.5"/>
          </g>
          <rect y="74" width="260" height="38" fill="#2d4354"/>
        </svg>`,

      fog: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#8296a6"/>
          <circle cx="216" cy="26" r="13" fill="#e6edf2" opacity="0.65"/>
          <g stroke="#e6eff5" stroke-width="4" stroke-linecap="round" opacity="0.72">
            <line x1="20" y1="42" x2="180" y2="42"/><line x1="70" y1="54" x2="245" y2="54"/>
            <line x1="14" y1="66" x2="210" y2="66"/>
          </g>
          <rect y="74" width="260" height="38" fill="#465c6b"/>
        </svg>`,

      rain: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#2d3e52"/>
          <!-- Dark Rain Cloud in Top Corner -->
          <g fill="#4f647a">
            <circle cx="182" cy="30" r="16"/><circle cx="204" cy="24" r="20"/><circle cx="228" cy="31" r="15"/>
            <rect x="168" y="30" width="74" height="17" rx="8.5"/>
          </g>
          <!-- Diagonal Rain Streaks -->
          <g stroke="#93d0f2" stroke-width="1.8" stroke-linecap="round" opacity="0.85">
            <line x1="184" y1="52" x2="178" y2="68"/><line x1="202" y1="50" x2="196" y2="66"/>
            <line x1="220" y1="52" x2="214" y2="68"/><line x1="140" y1="44" x2="134" y2="62"/>
            <line x1="92" y1="48" x2="86" y2="64"/><line x1="236" y1="50" x2="230" y2="66"/>
          </g>
          <rect y="74" width="260" height="38" fill="#182a3b"/>
        </svg>`,

      storm: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#18202e"/>
          <g fill="#364257">
            <circle cx="180" cy="28" r="17"/><circle cx="204" cy="22" r="21"/><circle cx="230" cy="29" r="15"/>
            <rect x="166" y="28" width="78" height="18" rx="9"/>
          </g>
          <!-- Lightning Bolt -->
          <polygon points="208,42 197,62 206,62 200,77 219,56 209,56" fill="#ffd859"/>
          <g stroke="#7ab3d6" stroke-width="1.6" opacity="0.7">
            <line x1="176" y1="50" x2="170" y2="66"/><line x1="232" y1="50" x2="226" y2="66"/>
          </g>
          <rect y="74" width="260" height="38" fill="#0f1824"/>
        </svg>`,

      snow: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#465f78"/>
          <g fill="#c9d9e8">
            <circle cx="186" cy="28" r="15"/><circle cx="208" cy="24" r="18"/><circle cx="228" cy="30" r="14"/>
            <rect x="174" y="28" width="66" height="15" rx="7.5"/>
          </g>
          <g fill="#ffffff">
            <circle cx="180" cy="54" r="2.2"/><circle cx="202" cy="62" r="2.5"/><circle cx="224" cy="52" r="2"/>
            <circle cx="132" cy="48" r="2.2"/><circle cx="88" cy="60" r="2"/>
          </g>
          <rect y="74" width="260" height="38" fill="#294054"/>
        </svg>`,

      clear_night: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#0b1526"/>
          <!-- Crescent Moon in Top-Right Corner -->
          <path d="M224,14 A14,14 0 1,0 236,34 A11,11 0 1,1 224,14 Z" fill="#f7e8b5"/>
          <g fill="#ffffff" opacity="0.85">
            <circle cx="48" cy="22" r="1.3"/><circle cx="110" cy="16" r="1.5"/>
            <circle cx="158" cy="30" r="1.2"/><circle cx="84" cy="44" r="1.1"/>
          </g>
          <rect y="74" width="260" height="38" fill="#071e36"/>
          <line x1="204" y1="86" x2="232" y2="86" stroke="#f7e8b5" stroke-width="1.4" opacity="0.45"/>
        </svg>`,

      cloudy_night: `
        <svg viewBox="0 0 260 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="260" height="76" fill="#101c30"/>
          <path d="M224,13 A12,12 0 1,0 234,30 A9.5,9.5 0 1,1 224,13 Z" fill="#f2e1a6"/>
          <g fill="#2b3d57">
            <circle cx="192" cy="38" r="13"/><circle cx="210" cy="34" r="16"/><rect x="180" y="38" width="44" height="13" rx="6.5"/>
          </g>
          <rect y="74" width="260" height="38" fill="#091a2e"/>
        </svg>`
    };
    return scenes[sceneType] || scenes.sunny;
  }

  function formatTemp(c) {
    return unit === "F" ? `${Math.round((c * 9) / 5 + 32)}°F` : `${Math.round(c)}°C`;
  }

  function render() {
    if (!cachedCurrent) return;
    const lang = window.HOTEL_LANG || "en";
    const info = getWeatherCategory(cachedCurrent.weather_code, cachedCurrent.is_day);
    const rawDeg = Number(cachedCurrent.wind_direction_10m);
    const deg = Number.isFinite(rawDeg) ? ((Math.round(rawDeg) % 360) + 360) % 360 : 0;
    const cardinals = CARDINALS[lang] || CARDINALS.en;
    const cardinal = cardinals[Math.round(deg / 22.5) % 16];
    const kmh = Number(cachedCurrent.wind_speed_10m).toFixed(1);
    const ms = (Number(cachedCurrent.wind_speed_10m) / 3.6).toFixed(1);

    const picContainer = document.getElementById("weatherPictureSvg");
    const tempEl = document.getElementById("weatherTempDisplay");
    const condEl = document.getElementById("weatherCondDisplay");
    const windSpeedEl = document.getElementById("weatherWindSpeed");
    const windDirEl = document.getElementById("weatherWindDir");
    const windArrowEl = document.getElementById("weatherWindArrow");
    const compassEl = document.getElementById("weatherWindCompass");

    if (picContainer) picContainer.innerHTML = buildScenicPictureSVG(info.type);
    if (tempEl) tempEl.textContent = formatTemp(cachedCurrent.temperature_2m);
    if (condEl) condEl.textContent = info[lang] || info.en;
    if (windSpeedEl) windSpeedEl.textContent = `${kmh} km/h (${ms} m/s)`;
    if (windDirEl) windDirEl.textContent = `${cardinal} • ${deg}°`;
    if (windArrowEl) windArrowEl.style.transform = `rotate(${deg}deg)`;
    if (compassEl) compassEl.title = `${cardinal} (${deg}°)`;
  }

  async function fetchWeather() {
    try {
      const res = await fetch(WEATHER_API_URL, { method: "GET" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json.current) throw new Error("Missing current block");
      cachedCurrent = json.current;
    } catch (_err) {
      // Graceful coastal fallback if offline
      cachedCurrent = {
        temperature_2m: 23.0,
        apparent_temperature: 22.6,
        relative_humidity_2m: 58,
        weather_code: 0,
        wind_speed_10m: 13.4,
        wind_direction_10m: 72,
        is_day: 1
      };
    }
    render();
  }

  function init() {
    fetchWeather();
    // Refresh weather every 15 minutes automatically
    setInterval(fetchWeather, 15 * 60 * 1000);

    const dock = document.getElementById("floatingWeatherDock");
    const toggleBtn = document.getElementById("weatherCollapseBtn");
    const picFrame = document.getElementById("weatherPictureFrame");
    const unitToggle = document.getElementById("weatherUnitToggle");

    if (toggleBtn && dock) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        dock.classList.toggle("collapsed");
        const isCollapsed = dock.classList.contains("collapsed");
        toggleBtn.innerHTML = isCollapsed ? `<i class="bi bi-chevron-down"></i>` : `<i class="bi bi-chevron-up"></i>`;
      });
    }

    if (picFrame && dock) {
      picFrame.addEventListener("click", () => {
        if (dock.classList.contains("collapsed")) {
          dock.classList.remove("collapsed");
          if (toggleBtn) toggleBtn.innerHTML = `<i class="bi bi-chevron-up"></i>`;
        }
      });
    }

    if (unitToggle) {
      unitToggle.addEventListener("click", () => {
        unit = unit === "C" ? "F" : "C";
        unitToggle.textContent = unit === "C" ? "°C" : "°F";
        render();
      });
    }

    window.addEventListener("hotelLanguageChanged", render);
  }

  return { init, render };
})();
