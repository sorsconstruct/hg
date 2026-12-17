/**
 * Grace Sea Beach Healthy Hotel & Spa — Lazy-Loaded Interactive Google Map & Auto-Driving Navigation (v7.0)
 *
 * Resolved from Google Maps share link: https://maps.app.goo.gl/Cd2bj1pyUM5nKvQ29
 * Official listing: Grace Sea Beach Healthy Hotel & Spa
 * Address: Михаил Дойчев 21, 9101 Бяла
 *
 * Best-practice implementation:
 * 1) Defers mounting the interactive Google Maps iframe until the user scrolls near
 *    the #location section via IntersectionObserver (rootMargin: "320px 0px"), plus
 *    native loading="lazy" — zero impact on initial page load.
 * 2) Uses Google Maps Universal Directions URL (api=1, destination + destination_place_id,
 *    travelmode=driving) with no hardcoded origin so Google Maps automatically routes
 *    from the user's current location directly to the exact hotel pin.
 * 3) If browser Geolocation permission is already granted, silently attaches exact
 *    GPS origin coordinates without triggering intrusive popups.
 */

const HotelGraceMap = (() => {
  const HOTEL_PLACE_ID = "ChIJRXrKf5w9pEARF-mbMZtgfzs";
  const DESTINATION_QUERY = "Grace Sea Beach Healthy Hotel & Spa, Михаил Дойчев 21, 9101 Бяла";
  const ENCODED_DEST = encodeURIComponent(DESTINATION_QUERY);

  let isMounted = false;
  let currentLang = "bg";

  function buildEmbedUrl(lang) {
    const hl = lang === "bg" ? "bg" : "en";
    return `https://maps.google.com/maps?q=${ENCODED_DEST}&hl=${hl}&z=17&ie=UTF8&iwloc=&output=embed`;
  }

  function buildDrivingUrl(originCoords = null) {
    let url =
      `https://www.google.com/maps/dir/?api=1` +
      `&destination=${ENCODED_DEST}` +
      `&destination_place_id=${encodeURIComponent(HOTEL_PLACE_ID)}` +
      `&travelmode=driving`;
    if (originCoords) {
      url += `&origin=${originCoords.lat},${originCoords.lng}`;
    }
    return url;
  }

  function mountMapIframe() {
    const container = document.getElementById("googleMapContainer");
    if (!container || isMounted) return;
    isMounted = true;
    currentLang = window.HOTEL_LANG || "bg";

    const iframe = document.createElement("iframe");
    iframe.id = "hotelGraceGoogleMapIframe";
    iframe.className = "google-map-iframe";
    iframe.src = buildEmbedUrl(currentLang);
    iframe.title = "Grace Sea Beach Healthy Hotel & Spa — Михаил Дойчев 21, 9101 Бяла";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allowFullscreen = true;

    iframe.addEventListener("load", () => {
      container.classList.add("map-loaded");
    });

    setTimeout(() => container.classList.add("map-loaded"), 2200);
    container.appendChild(iframe);
  }

  function syncMapLanguage() {
    if (!isMounted) return;
    const nextLang = window.HOTEL_LANG || "bg";
    if (nextLang === currentLang) return;
    currentLang = nextLang;
    const iframe = document.getElementById("hotelGraceGoogleMapIframe");
    if (iframe) {
      iframe.src = buildEmbedUrl(currentLang);
    }
  }

  function initDrivingButton() {
    const driveBtn = document.getElementById("googleDriveBtn");
    if (!driveBtn) return;

    driveBtn.href = buildDrivingUrl();

    if (navigator.permissions && navigator.geolocation) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then((perm) => {
          if (perm.state === "granted") {
            navigator.geolocation.getCurrentPosition(
              (pos) => {
                driveBtn.href = buildDrivingUrl({
                  lat: pos.coords.latitude.toFixed(6),
                  lng: pos.coords.longitude.toFixed(6)
                });
              },
              () => {},
              { maximumAge: 300000, timeout: 4000 }
            );
          }
        })
        .catch(() => {});
    }
  }

  function init() {
    initDrivingButton();

    const section = document.getElementById("location");
    if (!section) return;

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              mountMapIframe();
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "320px 0px", threshold: 0.01 }
      );
      obs.observe(section);
    } else {
      mountMapIframe();
    }

    window.addEventListener("hotelLanguageChanged", syncMapLanguage);
  }

  return { init, mountMapIframe };
})();
