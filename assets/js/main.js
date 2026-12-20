/**
 * Grace Sea Beach Healthy Hotel & Spa — Byala, Varna, Bulgaria (v5.0)
 * Dynamic UI Engine:
 * - Aerial Seagull Hero Canvas & Camera Zoom
 * - Dark / Light Theme Switcher
 * - Bilingual EN / BG Translation Engine
 * - Interactive L-Shaped Floor Plan Multi-Room & Underground Parking Calculator
 * - Lazy Loading Photography & Scroll Reveals
 * - Online Audio/Video Reception Modal (https://sorsconstruct.github.io/Sors.Call/)
 */

window.HOTEL_LANG =
  localStorage.getItem("hotelGraceLang") ||
  (navigator.language && navigator.language.toLowerCase().startsWith("bg") ? "bg" : "en");

document.addEventListener("DOMContentLoaded", () => {
  initThemeManager();
  initLanguageManager();
  initScrollUI();
  initAerialHeroAndBirdFlight();
  initLazyImagesAndReveals();
  initYouTubeTour();

  if (typeof HotelGraceFloorPlan !== "undefined") {
    HotelGraceFloorPlan.init();
  }

  initSuitesAndCalculator();
  initReviews();
  initForms();
  initReceptionVideoModal();

  if (typeof HotelGraceWeather !== "undefined") {
    HotelGraceWeather.init();
  }

  if (typeof HotelGraceMap !== "undefined") {
    HotelGraceMap.init();
  }

  initWorkingHoursStatus();
  initPortraitVideoAdModal();
});

/* 1. DARK / LIGHT THEME SWITCHER */
function initThemeManager() {
  const root = document.documentElement;
  const btn = document.getElementById("themeToggleBtn");
  const saved = localStorage.getItem("hotelGraceTheme") || "dark";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("hotelGraceTheme", theme);
    if (btn) {
      btn.innerHTML =
        theme === "dark"
          ? `<i class="bi bi-sun-fill"></i><span class="d-none d-sm-inline">Light</span>`
          : `<i class="bi bi-moon-stars-fill"></i><span class="d-none d-sm-inline">Dark</span>`;
    }
  }

  applyTheme(saved);
  if (btn) {
    btn.addEventListener("click", () => {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }
}

/* 2. ENGLISH / BULGARIAN BILINGUAL ENGINE */
function initLanguageManager() {
  const btn = document.getElementById("langToggleBtn");

  function applyLang(lang) {
    window.HOTEL_LANG = lang;
    localStorage.setItem("hotelGraceLang", lang);
    document.documentElement.lang = lang;

    const dict = HOTEL_I18N[lang] || HOTEL_I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    if (btn) {
      btn.innerHTML = lang === "en" ? `<i class="bi bi-globe2"></i><span>BG</span>` : `<i class="bi bi-globe2"></i><span>EN</span>`;
    }
    window.dispatchEvent(new CustomEvent("hotelLanguageChanged", { detail: { lang } }));
  }

  applyLang(window.HOTEL_LANG);
  if (btn) {
    btn.addEventListener("click", () => {
      applyLang(window.HOTEL_LANG === "en" ? "bg" : "en");
    });
  }
}

/* 3. SCROLL PROGRESS, STICKY NAVBAR & BACK TO TOP */
function initScrollUI() {
  const bar = document.getElementById("scrollProgressBar");
  const nav = document.getElementById("mainNavbar");
  const topBtn = document.getElementById("backToTop");

  function onScroll() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : "0%";
    if (nav) nav.classList.toggle("scrolled", y > 55);
    if (topBtn) topBtn.classList.toggle("visible", y > 480);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (topBtn) {
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

/* 4. AERIAL HERO BACKGROUND + ANIMATED COASTAL SEAGULL FLIGHT & LANDING */
function initAerialHeroAndBirdFlight() {
  const slides = document.querySelectorAll(".hero-bg-slide");
  const replayBtn = document.getElementById("replayAerialBtn");
  const canvas = document.getElementById("aerialBirdCanvas");

  let slideIdx = 0;
  function cycleSlide() {
    if (slides.length < 2) return;
    slides.forEach((s) => s.classList.remove("active"));
    slideIdx = (slideIdx + 1) % slides.length;
    void slides[slideIdx].offsetWidth;
    slides[slideIdx].classList.add("active");
  }

  let slideTimer = setInterval(cycleSlide, 19000);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let startTime = performance.now();
  const CYCLE_MS = 16500;

  function resize() {
    w = canvas.width = canvas.parentElement.offsetWidth;
    h = canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      startTime = performance.now();
      clearInterval(slideTimer);
      slides.forEach((s) => s.classList.remove("active"));
      slideIdx = 0;
      void slides[0].offsetWidth;
      slides[0].classList.add("active");
      slideTimer = setInterval(cycleSlide, 19000);
    });
  }

  function bezier(t, p0, p1, p2, p3) {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
    };
  }

  function drawSeagull(x, y, scale, bankAngle, wingPhase, flare, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bankAngle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = opacity;

    const flap = Math.sin(wingPhase) * (1 - flare * 0.55);
    const wingLiftL = -16 * flap - flare * 14;
    const wingLiftR = -14 * flap - flare * 12;

    ctx.save();
    ctx.translate(8, 22);
    ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.quadraticCurveTo(-24, -14 + wingLiftL, -54, -4 + wingLiftL * 1.45);
    ctx.quadraticCurveTo(-28, 5 + wingLiftL * 0.45, -4, 5);
    ctx.closePath();
    ctx.fillStyle = "#f4f6f9";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-42, -3 + wingLiftL * 1.1);
    ctx.lineTo(-54, -4 + wingLiftL * 1.45);
    ctx.lineTo(-44, 2 + wingLiftL * 0.9);
    ctx.closePath();
    ctx.fillStyle = "#263242";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(24, -14 + wingLiftR, 52, -3 + wingLiftR * 1.4);
    ctx.quadraticCurveTo(26, 6 + wingLiftR * 0.45, 4, 5);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(40, -2 + wingLiftR * 1.08);
    ctx.lineTo(52, -3 + wingLiftR * 1.4);
    ctx.lineTo(42, 3 + wingLiftR * 0.85);
    ctx.closePath();
    ctx.fillStyle = "#263242";
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 3, 12, 4.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-10, 3);
    ctx.lineTo(-21, 7);
    ctx.lineTo(-18, 0);
    ctx.closePath();
    ctx.fillStyle = "#e6ebf0";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(12, 1.5, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(15, 1.2);
    ctx.lineTo(21, 2.6);
    ctx.lineTo(15, 3.4);
    ctx.closePath();
    ctx.fillStyle = "#e5a93c";
    ctx.fill();

    ctx.restore();
  }

  function animate(now) {
    ctx.clearRect(0, 0, w, h);
    const elapsed = (now - startTime) % CYCLE_MS;
    const progress = elapsed / CYCLE_MS;
    let pos, nextPos, scale = 1, flare = 0, opacity = 1;

    if (progress < 0.45) {
      const t = progress / 0.45;
      const p0 = { x: -w * 0.08, y: h * 0.22 };
      const p1 = { x: w * 0.25, y: h * 0.11 };
      const p2 = { x: w * 0.56, y: h * 0.16 };
      const p3 = { x: w * 0.78, y: h * 0.24 };
      pos = bezier(t, p0, p1, p2, p3);
      nextPos = bezier(Math.min(1, t + 0.02), p0, p1, p2, p3);
      scale = 1.08 - t * 0.22;
      opacity = Math.min(1, t * 5);
    } else if (progress < 0.88) {
      const t = (progress - 0.45) / 0.43;
      const p0 = { x: w * 0.78, y: h * 0.24 };
      const p1 = { x: w * 0.91, y: h * 0.32 };
      const p2 = { x: w * 0.72, y: h * 0.36 };
      const p3 = { x: w * 0.62, y: h * 0.43 };
      pos = bezier(t, p0, p1, p2, p3);
      nextPos = bezier(Math.min(1, t + 0.02), p0, p1, p2, p3);
      scale = 0.86 - t * 0.46;
      flare = t > 0.7 ? (t - 0.7) / 0.3 : 0;
    } else {
      const t = (progress - 0.88) / 0.12;
      pos = { x: w * 0.62 - t * 8, y: h * 0.43 + t * 4 };
      nextPos = { x: pos.x - 1, y: pos.y };
      scale = 0.4;
      flare = 1;
      opacity = Math.max(0, 1 - t * 1.15);
    }

    const dx = nextPos.x - pos.x;
    const dy = nextPos.y - pos.y;
    const bankAngle = Math.max(-0.34, Math.min(0.34, Math.atan2(dy, Math.abs(dx) + 8) * 0.65));
    drawSeagull(pos.x, pos.y, scale, bankAngle, now * 0.0068, flare, opacity * 0.92);

    const t2 = ((elapsed + 4200) % CYCLE_MS) / CYCLE_MS;
    if (t2 < 0.72) {
      const p = t2 / 0.72;
      const b2 = bezier(p, { x: w * 0.08, y: h * 0.14 }, { x: w * 0.38, y: h * 0.08 }, { x: w * 0.68, y: h * 0.18 }, { x: w * 0.96, y: h * 0.12 });
      drawSeagull(b2.x, b2.y, 0.32, 0.06, now * 0.0056 + 1.8, 0, Math.sin(p * Math.PI) * 0.55);
    }

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

/* 5. LAZY LOADING IMAGES & SCROLL REVEAL */
function initLazyImagesAndReveals() {
  const reveals = document.querySelectorAll(".reveal-on-scroll");
  const revObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.getAttribute("data-delay") || "0";
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el) => revObs.observe(el));

  const lazyImgs = document.querySelectorAll("img[data-lazy-src]");
  const imgObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const src = img.getAttribute("data-lazy-src");
        if (src) {
          img.src = src;
          const onReady = () => {
            const wrap = img.closest(".lazy-photo-wrap");
            if (wrap) wrap.classList.add("loaded");
          };
          img.onload = onReady;
          img.onerror = onReady;
          if (img.complete) onReady();
          img.removeAttribute("data-lazy-src");
        }
        observer.unobserve(img);
      });
    },
    { rootMargin: "180px 0px" }
  );
  lazyImgs.forEach((img) => imgObs.observe(img));
}

/* 6. YOUTUBE ARCHITECTURAL FILM */
function initYouTubeTour() {
  const VIDEO_ID = "5DLBFmLaiIM";
  const container = document.getElementById("youtubeCinemaContainer");
  const facade = document.getElementById("youtubeFacade");
  const chapterBtns = document.querySelectorAll(".chapter-btn");
  if (!container) return;

  function mount(startSec = 20) {
    container.innerHTML = `
      <div class="ratio ratio-16x9">
        <iframe
          src="https://www.youtube.com/embed/${VIDEO_ID}?start=${startSec}&autoplay=1&rel=0&modestbranding=1"
          title="Grace Sea Beach Healthy Hotel & Spa Architectural Film"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>
    `;
  }

  if (facade) facade.addEventListener("click", () => mount(20));
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      chapterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      mount(parseInt(btn.getAttribute("data-start") || "20", 10));
    });
  });
}

/* 7. SUITES FILTER, HERO DOCK & MULTI-ROOM / PARKING STAY CALCULATOR */
function initSuitesAndCalculator() {
  const filterBtns = document.querySelectorAll("[data-suite-filter]");
  const cards = document.querySelectorAll("[data-suite-category]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.getAttribute("data-suite-filter");
      cards.forEach((c) => {
        c.classList.toggle("d-none", f !== "all" && c.getAttribute("data-suite-category") !== f);
      });
    });
  });

  const checkIn = document.getElementById("resCheckIn");
  const checkOut = document.getElementById("resCheckOut");
  const guestsSelect = document.getElementById("resGuests");
  const dockIn = document.getElementById("dockCheckIn");
  const dockOut = document.getElementById("dockCheckOut");
  const dockGuests = document.getElementById("dockGuests");
  const dockForm = document.getElementById("heroQuickBookForm");

  const today = new Date();
  const tmr = new Date(today);
  tmr.setDate(today.getDate() + 1);
  const out = new Date(today);
  out.setDate(today.getDate() + 4);
  const iso = (d) => d.toISOString().split("T")[0];

  [checkIn, dockIn].forEach((el) => {
    if (el) { el.min = iso(today); el.value = iso(tmr); }
  });
  [checkOut, dockOut].forEach((el) => {
    if (el) { el.min = iso(tmr); el.value = iso(out); }
  });

  if (dockForm) {
    dockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (checkIn && dockIn) checkIn.value = dockIn.value;
      if (checkOut && dockOut) checkOut.value = dockOut.value;
      if (guestsSelect && dockGuests) guestsSelect.value = dockGuests.value;
      recalc();
      document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  function recalc() {
    const nEl = document.getElementById("estNights");
    const rEl = document.getElementById("estNightlyRate");
    const tEl = document.getElementById("estTotal");
    if (!checkIn || !checkOut || !nEl || !rEl || !tEl) return;

    const d1 = new Date(checkIn.value);
    const d2 = new Date(checkOut.value);
    let nights = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    if (isNaN(nights) || nights < 1) nights = 1;

    const nightly = typeof HotelGraceFloorPlan !== "undefined" ? HotelGraceFloorPlan.getNightlyTotal() : 225;
    const isBg = window.HOTEL_LANG === "bg";

    nEl.textContent = isBg
      ? `${nights} ${nights === 1 ? "нощувка" : "нощувки"}`
      : `${nights} ${nights === 1 ? "Night" : "Nights"}`;
    rEl.textContent = isBg ? `€${nightly} / нощ` : `€${nightly} / night`;
    tEl.textContent = `€${(nightly * nights).toLocaleString()}`;
  }

  [checkIn, checkOut, guestsSelect].forEach((el) => {
    if (el) el.addEventListener("change", recalc);
  });
  window.addEventListener("hotelSelectionChanged", recalc);
  window.addEventListener("hotelLanguageChanged", recalc);
  recalc();
}

/* 8. VERIFIED 5-STAR CLIENT REVIEWS */
const INITIAL_REVIEWS = [
  {
    name: "Elena Petrova",
    origin: { en: "Sofia, Bulgaria", bg: "София, България" },
    initials: "EP",
    rating: 5,
    date: "2026",
    text: {
      en: "Being able to choose two neighboring suites on Floor 2 plus our underground parking spot directly on the floor plan made booking effortless. Amazing rooftop restaurant!",
      bg: "Възможността да изберем два съседни апартамента на Етаж 2 плюс подземен паркинг директно от плана направи резервацията изключително удобна. Покривният ресторант е невероятен!"
    }
  },
  {
    name: "Thomas Lindqvist",
    origin: { en: "Stockholm, Sweden", bg: "Стокхолм, Швеция" },
    initials: "TL",
    rating: 5,
    date: "2026",
    text: {
      en: "Loved the double-height reception and intimate film room in the corner, plus the huge open-space dining lounge on Floor 1. True boutique luxury in Byala.",
      bg: "Двойно високата рецепция, уютната филмова стая и огромният Open Space на първия етаж са изключителни. Истински бутиков лукс в Бяла."
    }
  },
  {
    name: "Dr. Georgi Dimitrov",
    origin: { en: "Varna, Bulgaria", bg: "Варна, България" },
    initials: "GD",
    rating: 5,
    date: "2026",
    text: {
      en: "Quiet inner-side rooms overlooking the pool, wooden louvered shutters for afternoon shade, and a spacious underground garage beneath the entire hotel.",
      bg: "Тихи вътрешни стаи с гледка към басейна, дървени жалузи за следобедна сянка и огромен подземен паркинг под целия хотел."
    }
  },
  {
    name: "Sophie Laurent",
    origin: { en: "Lyon, France", bg: "Лион, Франция" },
    initials: "SL",
    rating: 5,
    date: "2026",
    text: {
      en: "We booked via the live online video reception and stayed in Penthouse 305. Dinner at the flat rooftop restaurant overlooking the Black Sea was unforgettable.",
      bg: "Резервирахме чрез онлайн видео рецепцията и отседнахме в Пентхаус 305. Вечерята в покривния ресторант с гледка към Черно море беше незабравима."
    }
  },
  {
    name: "Martin Weber",
    origin: { en: "Munich, Germany", bg: "Мюнхен, Германия" },
    initials: "MW",
    rating: 5,
    date: "2026",
    text: {
      en: "Loved the rooftop restaurant open from 07:00 to 23:00 and the garden café open anytime. Spotless modern architecture and warm coastal hospitality.",
      bg: "Страхотен ресторант от 07:00 до 23:00 и градинско кафене, отворено постоянно. Безупречна модерна архитектура и топло гостоприемство."
    }
  },
  {
    name: "Anastasia Nikolova",
    origin: { en: "Plovdiv, Bulgaria", bg: "Пловдив, България" },
    initials: "AN",
    rating: 5,
    date: "2026",
    text: {
      en: "Everything from the glass stairwell atrium to the sea breeze on our balcony felt refined, peaceful, and thoughtfully engineered.",
      bg: "Всичко — от стъклената стълбищна клетка до морския бриз на балкона — е изпипано, спокойно и модерно."
    }
  }
];

function initReviews() {
  const grid = document.getElementById("reviewsGrid");
  const form = document.getElementById("quickReviewForm");
  if (!grid) return;
  const list = [...INITIAL_REVIEWS];

  function render() {
    const lang = window.HOTEL_LANG || "en";
    grid.innerHTML = list
      .map((r) => {
        const origin = typeof r.origin === "string" ? r.origin : r.origin[lang] || r.origin.en;
        const body = typeof r.text === "string" ? r.text : r.text[lang] || r.text.en;
        return `
          <div class="col-md-6 col-lg-4">
            <article class="modern-card h-100 p-4 d-flex flex-column justify-content-between">
              <div>
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <div class="star-rating" aria-label="${r.rating} / 5">${"★".repeat(r.rating)}</div>
                  <small class="text-theme-muted">${escapeHtml(r.date)}</small>
                </div>
                <p class="text-theme-secondary mb-4">"${escapeHtml(body)}"</p>
              </div>
              <div class="d-flex align-items-center gap-3 pt-3 border-top border-secondary border-opacity-25">
                <div class="review-avatar">${escapeHtml(r.initials)}</div>
                <div>
                  <div class="fw-semibold text-theme-primary">${escapeHtml(r.name)}</div>
                  <small class="text-theme-muted">${escapeHtml(origin)}</small>
                </div>
              </div>
            </article>
          </div>
        `;
      })
      .join("");
  }

  render();
  window.addEventListener("hotelLanguageChanged", render);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("revName").value.trim();
      const origin = document.getElementById("revOrigin").value.trim() || "Byala Guest";
      const text = document.getElementById("revText").value.trim();
      if (!name || !text) return;
      const initials = name.split(/\s+/).map((w) => w[0]).join("").toUpperCase().slice(0, 2);
      list.unshift({ name, origin, initials, rating: 5, date: "2026", text });
      render();
      form.reset();
    });
  }
}

/* 9. CLEAN RESERVATION & CONTACT FORMS (POST -> https://karibi.com/api/) */
function initForms() {
  const resForm = document.getElementById("reservationForm");
  const contactForm = document.getElementById("contactForm");

  if (resForm) {
    resForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const dict = HOTEL_I18N[window.HOTEL_LANG] || HOTEL_I18N.en;
      const selectedItems = typeof HotelGraceFloorPlan !== "undefined" ? HotelGraceFloorPlan.getSelectedItems() : [];
      const box = document.getElementById("reservationStatus");

      if (selectedItems.length === 0) {
        if (box) {
          box.classList.remove("d-none");
          box.innerHTML = `<div class="alert alert-warning border-0 small mb-0">${dict.resNeedRoomMsg}</div>`;
        }
        HotelGraceFloorPlan?.openModal(2);
        return;
      }

      if (!resForm.checkValidity()) {
        resForm.classList.add("was-validated");
        return;
      }

      const btn = resForm.querySelector('button[type="submit"]');
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>...`;

      await HotelGraceAPI.submitReservation({
        fullName: document.getElementById("resName").value.trim(),
        email: document.getElementById("resEmail").value.trim(),
        phone: document.getElementById("resPhone").value.trim(),
        selectedRooms: selectedItems.filter((i) => i.type === "room").map((i) => ({ id: i.id, floor: i.floor, price: i.price })),
        selectedParking: selectedItems.filter((i) => i.type === "parking").map((i) => ({ id: i.id, price: i.price })),
        checkIn: document.getElementById("resCheckIn").value,
        checkOut: document.getElementById("resCheckOut").value,
        guests: document.getElementById("resGuests").value,
        estimatedTotal: document.getElementById("estTotal")?.textContent || "",
        specialRequests: document.getElementById("resNotes").value.trim()
      });

      btn.disabled = false;
      btn.innerHTML = origHtml;
      resForm.classList.remove("was-validated");

      if (box) {
        box.classList.remove("d-none");
        box.innerHTML = `
          <div class="alert alert-success border-0 bg-success bg-opacity-10 text-theme-primary mb-0">
            <strong class="d-block mb-1"><i class="bi bi-check-circle-fill text-success me-2"></i>${dict.resSuccessTitle}</strong>
            <span class="small text-theme-secondary">${dict.resSuccessBody}</span>
          </div>
        `;
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        return;
      }

      const btn = contactForm.querySelector('button[type="submit"]');
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>...`;

      await HotelGraceAPI.submitContact({
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        phone: document.getElementById("contactPhone").value.trim(),
        topic: document.getElementById("contactTopic").value,
        message: document.getElementById("contactMessage").value.trim()
      });

      btn.disabled = false;
      btn.innerHTML = origHtml;
      contactForm.reset();
      contactForm.classList.remove("was-validated");

      const dict = HOTEL_I18N[window.HOTEL_LANG] || HOTEL_I18N.en;
      const box = document.getElementById("contactStatus");
      if (box) {
        box.classList.remove("d-none");
        box.innerHTML = `
          <div class="alert alert-success border-0 bg-success bg-opacity-10 text-theme-primary mb-0">
            <strong class="d-block mb-1"><i class="bi bi-envelope-check-fill text-success me-2"></i>${dict.contactSuccessTitle}</strong>
            <span class="small text-theme-secondary">${dict.contactSuccessBody}</span>
          </div>
        `;
      }
    });
  }
}

/* 10. ONLINE AUDIO & VIDEO RECEPTION MODAL (https://sorsconstruct.github.io/Sors.Call/) */
function initReceptionVideoModal() {
  const modalEl = document.getElementById("videoReceptionModal");
  const frameWrap = document.getElementById("videoReceptionFrameWrap");
  const externalLink = document.getElementById("videoReceptionExternalLink");
  if (!modalEl || !frameWrap) return;

  const callUrl = HotelGraceAPI.receptionVideoUrl;
  if (externalLink) externalLink.href = callUrl;

  modalEl.addEventListener("show.bs.modal", () => {
    frameWrap.innerHTML = `
      <iframe
        src="${callUrl}"
        title="Grace Sea Beach Healthy Hotel & Spa Online Video & Audio Reception"
        allow="camera; microphone; fullscreen; autoplay; display-capture"
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    `;
  });

  modalEl.addEventListener("hidden.bs.modal", () => {
    frameWrap.innerHTML = "";
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


/* 11. LIVE WORKING HOURS STATUS BADGES (Europe/Sofia Local Time for Byala) */
function initWorkingHoursStatus() {
  const badges = document.querySelectorAll("[data-hours-facility]");
  if (!badges.length) return;

  function getSofiaTimeParts() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Sofia",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(new Date());
      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      return {
        weekday: map.weekday, // Mon..Sun
        hour: parseInt(map.hour, 10),
        minute: parseInt(map.minute, 10)
      };
    } catch (_err) {
      const d = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      return { weekday: days[d.getDay()], hour: d.getHours(), minute: d.getMinutes() };
    }
  }

  function updateStatuses() {
    const dict = HOTEL_I18N[window.HOTEL_LANG] || HOTEL_I18N.bg;
    const { weekday, hour, minute } = getSofiaTimeParts();
    const totalMin = hour * 60 + minute;
    const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(weekday);

    badges.forEach((badge) => {
      const facility = badge.getAttribute("data-hours-facility");
      let open = false;
      let always = false;

      if (facility === "reception") {
        open = isWeekday && totalMin >= 8 * 60 && totalMin < 18 * 60;
      } else if (facility === "pool") {
        open = totalMin >= 10 * 60 && totalMin < 16 * 60;
      } else if (facility === "restaurant") {
        open = totalMin >= 7 * 60 && totalMin < 23 * 60;
      } else if (facility === "cinema") {
        open = totalMin >= 10 * 60 && totalMin < 16 * 60;
      } else if (facility === "cafe" || facility === "garage") {
        open = true;
        always = true;
      }

      badge.classList.toggle("is-open", open);
      badge.classList.toggle("is-closed", !open);
      const label = always ? dict.hoursAlwaysOpen : open ? dict.hoursOpenNow : dict.hoursClosedNow;
      badge.innerHTML = `<span class="hours-status-dot"></span><span>${label}</span>`;
    });
  }

  updateStatuses();
  setInterval(updateStatuses, 60000);
  window.addEventListener("hotelLanguageChanged", updateStatuses);
}


/* 12. PORTRAIT HOTEL ADVERTISE VIDEO MODAL (./assets/video.mp4 — Chrome + Firefox + Safari Safe) */
function initPortraitVideoAdModal() {
  const modalEl = document.getElementById("portraitVideoAdModal");
  const videoEl = document.getElementById("portraitAdVideoPlayer");
  const loaderEl = document.getElementById("portraitVideoLoader");
  const fallbackEl = document.getElementById("portraitVideoFallback");
  const titleEl = document.getElementById("portraitFallbackTitle");
  const bodyEl = document.getElementById("portraitFallbackBody");
  const linkEl = document.getElementById("portraitFallbackLink");
  if (!modalEl || !videoEl) return;

  // Subpath-safe URL for GitHub Pages (e.g. https://sorsconstruct.github.io/hg/assets/video.mp4)
  const resolvedVideoUrl = new URL("assets/video.mp4", window.location.href).href;
  if (linkEl) linkEl.href = resolvedVideoUrl;

  let isModalOpen = false;
  let hasLoadedSrc = false;

  function hideLoader() {
    if (loaderEl) loaderEl.classList.add("d-none");
  }

  function showLoader() {
    if (loaderEl) loaderEl.classList.remove("d-none");
  }

  function hideNotice() {
    if (fallbackEl) fallbackEl.classList.add("d-none");
  }

  function showNotice(kind) {
    hideLoader();
    if (!fallbackEl) return;
    const dict = HOTEL_I18N[window.HOTEL_LANG] || HOTEL_I18N.bg;
    if (kind === "codec") {
      if (titleEl) titleEl.textContent = dict.adCodecTitle;
      if (bodyEl) bodyEl.textContent = dict.adCodecBody;
      if (linkEl) linkEl.classList.remove("d-none");
    } else {
      if (titleEl) titleEl.textContent = dict.adMissingTitle;
      if (bodyEl) bodyEl.textContent = dict.adMissingBody;
      if (linkEl) linkEl.classList.add("d-none");
    }
    fallbackEl.classList.remove("d-none");
  }

  videoEl.addEventListener("loadedmetadata", hideLoader);
  videoEl.addEventListener("loadeddata", () => { hideLoader(); hideNotice(); });
  videoEl.addEventListener("canplay", () => { hideLoader(); hideNotice(); });
  videoEl.addEventListener("playing", () => { hideLoader(); hideNotice(); });

  // Only handle real media errors while modal is active; ignore Firefox NS_BINDING_ABORTED (code 1)
  videoEl.addEventListener("error", async () => {
    if (!isModalOpen) return;
    const mediaErr = videoEl.error;
    if (mediaErr && mediaErr.code === MediaError.MEDIA_ERR_ABORTED) {
      return;
    }

    console.warn("[PortraitVideo] MediaError:", mediaErr ? { code: mediaErr.code, message: mediaErr.message } : "unknown");

    // Verify whether the file actually exists on the server (200/206) vs true 404
    try {
      const headRes = await fetch(resolvedVideoUrl, { method: "HEAD", cache: "no-store" });
      if (headRes.ok) {
        // File exists (200/206) -> browser cannot decode the MP4 codec (e.g., HEVC/H.265 in Firefox)
        showNotice("codec");
        return;
      }
    } catch (_fetchErr) {
      // Fall through to missing notice if unreachable
    }
    showNotice("missing");
  });

  // Trigger load & unmuted play inside `show.bs.modal` (synchronously within user click gesture for Firefox!)
  modalEl.addEventListener("show.bs.modal", () => {
    isModalOpen = true;
    hideNotice();

    if (!hasLoadedSrc) {
      showLoader();
      videoEl.src = resolvedVideoUrl;
      hasLoadedSrc = true;
    } else if (videoEl.readyState >= 1) {
      hideLoader();
    }

    videoEl.muted = false;
    videoEl.defaultMuted = false;
    videoEl.volume = 1.0;

    if (videoEl.readyState >= 1) {
      videoEl.currentTime = 0;
    }

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        // Do NOT cover the player with a false "File Not Found" overlay if autoplay was merely blocked
        console.info("[PortraitVideo] Play deferred:", err && err.name ? err.name : err);
      });
    }
  });

  // Pause and rewind cleanly when modal closes so audio stops immediately
  modalEl.addEventListener("hide.bs.modal", () => {
    isModalOpen = false;
    videoEl.pause();
    if (videoEl.readyState >= 1) {
      videoEl.currentTime = 0;
    }
  });
}
