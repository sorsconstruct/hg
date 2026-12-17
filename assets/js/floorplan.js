/**
 * Grace Sea Beach Healthy Hotel & Spa — Interactive L-Shaped Architectural Floor Plan & Multi-Room / Parking Selector (v5.0)
 *
 * Exact physical building layout:
 * - Level -1 (Подземен паркинг): Entire L-footprint underground parking garage for guests (rentable bays P-01..P-14)
 * - Floor 1:
 *     * Long L-wing: 5 rooms on the INNER side (101..105), corridor on the OUTER side
 *     * Corner of L (Floor 1–2 double-height, no slab between 1 & 2): Reception + Small Cinema / Film Room
 *     * Short L-wing: Huge Open Space hall (large kitchen, dining table / restaurant area, living lounge + stairs to Floor 2)
 * - Floor 2:
 *     * Long L-wing: 5 rooms on the INNER side (201..205), corridor on the OUTER side
 *     * Corner of L: Double-height open atrium over Reception + Cinema Room mezzanine
 *     * Short L-wing: 2 rooms on OUTER line (206, 207) + corridor in the MIDDLE + 2 rooms on INNER line (208, 209)
 * - Floor 3:
 *     * Long L-wing: 5 rooms on the INNER side (301..305), corridor on the OUTER side
 *     * Corner of L: Panoramic Terrace & Glass Stairwell
 *     * Short L-wing: 2 rooms on OUTER line (306, 307) + corridor in the MIDDLE + 2 rooms on INNER line (308, 309)
 * - Roof (Покривна част):
 *     * Horizontal flat roof: Panoramic Restaurant on LONG L-wing + Solar Collectors on SHORT L-wing
 *
 * Supports multi-selection of multiple rooms across floors AND underground parking spaces.
 */

const HotelGraceFloorPlan = (() => {
  const ROOMS = [
    // FLOOR 1 — Long Wing (5 rooms, INNER side toward courtyard/pool; corridor on OUTER side)
    { id: "101", floor: 1, wing: "long", side: "inner", type: "room", price: 190, area: 34, guests: 2, occupied: false,
      name: { bg: "Апартамент 101", en: "Suite 101" },
      desc: { bg: "Дълга линия • Вътрешна (Двор и басейн)", en: "Long Wing • Inner (Courtyard & Pool)" } },
    { id: "102", floor: 1, wing: "long", side: "inner", type: "room", price: 195, area: 36, guests: 2, occupied: false,
      name: { bg: "Апартамент 102", en: "Suite 102" },
      desc: { bg: "Дълга линия • Вътрешна (Директен излаз басейн)", en: "Long Wing • Inner (Pool Walkout)" } },
    { id: "103", floor: 1, wing: "long", side: "inner", type: "room", price: 195, area: 36, guests: 3, occupied: true,
      name: { bg: "Апартамент 103", en: "Suite 103" },
      desc: { bg: "Дълга линия • Вътрешна (Двор и басейн)", en: "Long Wing • Inner (Courtyard & Pool)" } },
    { id: "104", floor: 1, wing: "long", side: "inner", type: "room", price: 205, area: 40, guests: 3, occupied: false,
      name: { bg: "Апартамент 104", en: "Suite 104" },
      desc: { bg: "Дълга линия • Вътрешна (Градина и басейн)", en: "Long Wing • Inner (Garden & Pool)" } },
    { id: "105", floor: 1, wing: "long", side: "inner", type: "room", price: 215, area: 44, guests: 4, occupied: false,
      name: { bg: "Апартамент 105", en: "Suite 105" },
      desc: { bg: "Дълга линия • Краен вътрешен апартамент", en: "Long Wing • Corner Pool Suite" } },

    // FLOOR 2 — Long Wing (5 rooms, INNER side; corridor OUTER side)
    { id: "201", floor: 2, wing: "long", side: "inner", type: "room", price: 225, area: 36, guests: 2, occupied: false,
      name: { bg: "Апартамент 201", en: "Suite 201" },
      desc: { bg: "Дълга линия • Вътрешна (Балкон към басейн)", en: "Long Wing • Inner Pool Balcony" } },
    { id: "202", floor: 2, wing: "long", side: "inner", type: "room", price: 230, area: 38, guests: 2, occupied: false,
      name: { bg: "Апартамент 202", en: "Suite 202" },
      desc: { bg: "Дълга линия • Вътрешна (Балкон и жалузи)", en: "Long Wing • Inner Louvered Balcony" } },
    { id: "203", floor: 2, wing: "long", side: "inner", type: "room", price: 235, area: 40, guests: 3, occupied: false,
      name: { bg: "Апартамент 203", en: "Suite 203" },
      desc: { bg: "Дълга линия • Вътрешна (Централен изглед)", en: "Long Wing • Central Pool View" } },
    { id: "204", floor: 2, wing: "long", side: "inner", type: "room", price: 240, area: 42, guests: 3, occupied: true,
      name: { bg: "Апартамент 204", en: "Suite 204" },
      desc: { bg: "Дълга линия • Вътрешна (Балкон към море/двор)", en: "Long Wing • Inner Sea & Pool" } },
    { id: "205", floor: 2, wing: "long", side: "inner", type: "room", price: 255, area: 48, guests: 4, occupied: false,
      name: { bg: "Апартамент 205", en: "Suite 205" },
      desc: { bg: "Дълга линия • Просторен краен апартамент", en: "Long Wing • Grand End Suite" } },

    // FLOOR 2 — Short Wing (2 OUTER line + corridor middle + 2 INNER line)
    { id: "206", floor: 2, wing: "short", side: "outer", type: "room", price: 205, area: 34, guests: 2, occupied: false,
      name: { bg: "Стая 206", en: "Room 206" },
      desc: { bg: "Къса линия • Външна страна (Панорама)", en: "Short Wing • Outer Side" } },
    { id: "207", floor: 2, wing: "short", side: "outer", type: "room", price: 215, area: 36, guests: 2, occupied: false,
      name: { bg: "Стая 207", en: "Room 207" },
      desc: { bg: "Къса линия • Външна ъглова с жалузи", en: "Short Wing • Outer Corner Louvered" } },
    { id: "208", floor: 2, wing: "short", side: "inner", type: "room", price: 220, area: 36, guests: 2, occupied: false,
      name: { bg: "Стая 208", en: "Room 208" },
      desc: { bg: "Къса линия • Вътрешна (Към басейна)", en: "Short Wing • Inner Pool View" } },
    { id: "209", floor: 2, wing: "short", side: "inner", type: "room", price: 230, area: 38, guests: 3, occupied: false,
      name: { bg: "Стая 209", en: "Room 209" },
      desc: { bg: "Къса линия • Вътрешна ъглова (Двор и море)", en: "Short Wing • Inner Corner View" } },

    // FLOOR 3 — Long Wing (5 rooms, INNER side; corridor OUTER side)
    { id: "301", floor: 3, wing: "long", side: "inner", type: "room", price: 265, area: 38, guests: 2, occupied: false,
      name: { bg: "Панорамен 301", en: "Panoramic 301" },
      desc: { bg: "Дълга линия • Вътрешна (Висока морска гледка)", en: "Long Wing • High Sea & Pool View" } },
    { id: "302", floor: 3, wing: "long", side: "inner", type: "room", price: 270, area: 40, guests: 2, occupied: false,
      name: { bg: "Панорамен 302", en: "Panoramic 302" },
      desc: { bg: "Дълга линия • Вътрешна (Панорамен балкон)", en: "Long Wing • Panoramic Balcony" } },
    { id: "303", floor: 3, wing: "long", side: "inner", type: "room", price: 280, area: 42, guests: 3, occupied: false,
      name: { bg: "Панорамен 303", en: "Panoramic 303" },
      desc: { bg: "Дълга линия • Вътрешна (Черно море)", en: "Long Wing • Black Sea Horizon" } },
    { id: "304", floor: 3, wing: "long", side: "inner", type: "room", price: 285, area: 44, guests: 3, occupied: false,
      name: { bg: "Панорамен 304", en: "Panoramic 304" },
      desc: { bg: "Дълга линия • Вътрешна (Лукс балкон)", en: "Long Wing • Luxury Balcony" } },
    { id: "305", floor: 3, wing: "long", side: "inner", type: "room", price: 320, area: 54, guests: 4, occupied: false,
      name: { bg: "Пентхаус 305", en: "Penthouse 305" },
      desc: { bg: "Дълга линия • Премиум ъглов пентхаус", en: "Long Wing • Premier Corner Penthouse" } },

    // FLOOR 3 — Short Wing (2 OUTER line + corridor middle + 2 INNER line)
    { id: "306", floor: 3, wing: "short", side: "outer", type: "room", price: 245, area: 36, guests: 2, occupied: false,
      name: { bg: "Стая 306", en: "Room 306" },
      desc: { bg: "Къса линия • Външна страна (Висок етаж)", en: "Short Wing • Outer Upper Level" } },
    { id: "307", floor: 3, wing: "short", side: "outer", type: "room", price: 255, area: 38, guests: 2, occupied: true,
      name: { bg: "Стая 307", en: "Room 307" },
      desc: { bg: "Къса линия • Външна ъглова панорама", en: "Short Wing • Outer Corner Panorama" } },
    { id: "308", floor: 3, wing: "short", side: "inner", type: "room", price: 265, area: 38, guests: 2, occupied: false,
      name: { bg: "Стая 308", en: "Room 308" },
      desc: { bg: "Къса линия • Вътрешна (Море и басейн)", en: "Short Wing • Inner Sea & Pool" } },
    { id: "309", floor: 3, wing: "short", side: "inner", type: "room", price: 295, area: 44, guests: 3, occupied: false,
      name: { bg: "Апартамент 309", en: "Suite 309" },
      desc: { bg: "Къса линия • Вътрешен ъглов (До тераса)", en: "Short Wing • Inner Corner Terrace" } }
  ];

  // LEVEL -1 — Entire Underground Parking Garage across full L footprint (rentable per night)
  const PARKING = [
    { id: "P-01", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-01", en: "Parking P-01" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-02", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-02", en: "Parking P-02" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-03", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: true,  name: { bg: "Паркомясто P-03", en: "Parking P-03" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-04", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-04", en: "Parking P-04" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-05", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-05", en: "Parking P-05" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-06", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-06", en: "Parking P-06" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-07", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-07", en: "Garage Bay P-07" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },
    { id: "P-08", floor: -1, wing: "long", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-08", en: "Garage Bay P-08" }, desc: { bg: "Дълга подземна зона", en: "Long Underground Bay" } },

    { id: "P-09", floor: -1, wing: "short", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-09", en: "Parking P-09" }, desc: { bg: "Къса зона (До асансьор)", en: "Short Zone (Near Lift)" } },
    { id: "P-10", floor: -1, wing: "short", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-10", en: "Parking P-10" }, desc: { bg: "Къса зона (До асансьор)", en: "Short Zone (Near Lift)" } },
    { id: "P-11", floor: -1, wing: "short", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-11", en: "Parking P-11" }, desc: { bg: "Къса подземна зона", en: "Short Underground Bay" } },
    { id: "P-12", floor: -1, wing: "short", type: "parking", price: 15, ev: false, occupied: false, name: { bg: "Паркомясто P-12", en: "Parking P-12" }, desc: { bg: "Къса подземна зона", en: "Short Underground Bay" } },
    { id: "P-13", floor: -1, wing: "short", type: "parking", price: 22, ev: false, occupied: false, name: { bg: "VIP Широко P-13", en: "VIP Wide P-13" }, desc: { bg: "Широко SUV / Джип място", en: "Extra-Wide SUV Bay" } },
    { id: "P-14", floor: -1, wing: "short", type: "parking", price: 22, ev: false, occupied: false, name: { bg: "VIP Широко P-14", en: "VIP Wide P-14" }, desc: { bg: "Широко подземно място", en: "Extra-Wide Underground Bay" } }
  ];

  const ALL_UNITS = [...ROOMS, ...PARKING];
  const UNIT_MAP = Object.fromEntries(ALL_UNITS.map((u) => [u.id, u]));

  // Default pre-selected room so user sees immediate pricing, fully editable/clearable
  const selectedIds = new Set(["201"]);
  let activeFloor = 2;

  function isBg() {
    return (window.HOTEL_LANG || "bg") === "bg";
  }

  function getSelectedItems() {
    return Array.from(selectedIds)
      .map((id) => UNIT_MAP[id])
      .filter(Boolean);
  }

  function getNightlyTotal() {
    return getSelectedItems().reduce((sum, item) => sum + item.price, 0);
  }

  function countSelectedOnFloor(floor) {
    return getSelectedItems().filter((u) => u.floor === floor).length;
  }

  function renderUnitButton(unit) {
    const bg = isBg();
    const sel = selectedIds.has(unit.id);
    const isPark = unit.type === "parking";
    const statusCls = unit.occupied ? "occupied" : sel ? "selected" : "";
    const parkCls = isPark ? "parking-bay" : "";
    const subLabel = unit.occupied
      ? bg ? "Заета" : "Booked"
      : isPark
        ? (unit.ev ? "⚡ EV" : (bg ? "Свободно" : "Available"))
        : `${unit.area} m² • ${unit.guests} ${bg ? "гости" : "g."}`;

    return `
      <button type="button"
        class="fp-unit ${parkCls} ${statusCls}"
        data-unit-id="${unit.id}"
        ${unit.occupied ? "disabled" : ""}
        title="${unit.name[bg ? "bg" : "en"]} — ${unit.desc[bg ? "bg" : "en"]} (€${unit.price})">
        <span class="fp-unit-check"><i class="bi bi-check-lg"></i></span>
        <div>
          <div class="fp-unit-num">${isPark ? `<i class="bi bi-p-square me-1"></i>` : ""}${unit.id}</div>
          <div class="fp-unit-meta mt-1">${subLabel}</div>
        </div>
        <div class="fp-unit-price mt-2">€${unit.price}<span class="fw-normal text-theme-muted" style="font-size:0.64rem;">/${bg ? "нощ" : "nt"}</span></div>
      </button>
    `;
  }

  function renderFloorTabs() {
    const bg = isBg();
    const tabsEl = document.getElementById("fpFloorTabs");
    if (!tabsEl) return;

    const tabs = [
      { id: -1, icon: "bi-car-front-fill", label: bg ? "Паркинг (-1)" : "Parking (-1)" },
      { id: 1, icon: "bi-1-square", label: bg ? "Етаж 1" : "Floor 1" },
      { id: 2, icon: "bi-2-square", label: bg ? "Етаж 2" : "Floor 2" },
      { id: 3, icon: "bi-3-square", label: bg ? "Етаж 3" : "Floor 3" },
      { id: 4, icon: "bi-sun-fill", label: bg ? "Покрив" : "Roof" }
    ];

    tabsEl.innerHTML = tabs
      .map((t) => {
        const cnt = countSelectedOnFloor(t.id);
        return `
          <button type="button" class="fp-floor-tab ${activeFloor === t.id ? "active" : ""}" data-fp-floor="${t.id}">
            <i class="bi ${t.icon}"></i>
            <span>${t.label}</span>
            ${cnt > 0 ? `<span class="fp-tab-count">${cnt}</span>` : ""}
          </button>
        `;
      })
      .join("");

    tabsEl.querySelectorAll("[data-fp-floor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFloor = parseInt(btn.getAttribute("data-fp-floor"), 10);
        renderAll();
      });
    });
  }

  function renderFloorBlueprint() {
    const stage = document.getElementById("fpBlueprintStage");
    if (!stage) return;
    const bg = isBg();

    // LEVEL -1: FULL UNDERGROUND PARKING GARAGE
    if (activeFloor === -1) {
      const longBays = PARKING.filter((p) => p.wing === "long").map(renderUnitButton).join("");
      const shortBays = PARKING.filter((p) => p.wing === "short").map(renderUnitButton).join("");
      stage.innerHTML = `
        <div class="fp-l-grid">
          <div class="fp-zone-box fp-corner-cell justify-content-between">
            <div class="fp-feature-block">
              <div class="small fw-bold text-accent-gold"><i class="bi bi-arrow-down-up me-1"></i>${bg ? "Асансьор и стълби" : "Lift & Stairs"}</div>
              <div class="fp-unit-meta mt-1">${bg ? "Директна топла връзка до Рецепция и Етажи 1–3" : "Direct elevator access to Reception & Floors 1–3"}</div>
            </div>
            <div class="fp-feature-block">
              <div class="small fw-bold text-theme-primary"><i class="bi bi-sign-turn-right me-1"></i>${bg ? "Входна рампа" : "Entry / Exit Ramp"}</div>
              <div class="fp-unit-meta mt-1">${bg ? "Отворен постоянно • Без охрана" : "Open constantly • Unguarded"}</div>
            </div>
          </div>

          <div class="fp-zone-box fp-long-wing-cell">
            <div class="fp-corridor-h">
              <span><i class="bi bi-car-front me-1"></i>${bg ? "ДЪЛГА ПОДЗЕМНА ЗОНА — ПАРКОМЕСТА ПОД НАЕМ (P-01 – P-08)" : "LONG UNDERGROUND ZONE — RENTABLE BAYS (P-01 – P-08)"}</span>
              <span>${bg ? "Цялата L площ" : "Full L-Footprint"}</span>
            </div>
            <div class="fp-parking-long-grid">${longBays}</div>
          </div>

          <div class="fp-zone-box fp-short-wing-cell">
            <div class="fp-corridor-h">
              <span>${bg ? "КЪСА ЗОНА (P-09 – P-14)" : "SHORT ZONE (P-09 – P-14)"}</span>
            </div>
            <div class="fp-parking-short-grid">${shortBays}</div>
          </div>

          <div class="fp-courtyard-cell">
            <div class="fp-courtyard-inner justify-content-center gap-2">
              <i class="bi bi-shield-check fs-2 text-accent-gold"></i>
              <div class="fw-bold text-theme-primary">${bg ? "Огромен подземен паркинг под целия хотел" : "Full-Footprint Underground Guest Garage"}</div>
              <p class="small text-theme-secondary mb-0" style="max-width: 340px;">
                ${bg
                  ? "Отворен постоянно. Забрана за влизане на автомобили с вътрешно горене и електрически автомобили. (Гаражът не е с охрана.)"
                  : "Open constantly. Entry prohibited for ICE and electric vehicles. (The garage is not guarded.)"}
              </p>
            </div>
          </div>
        </div>
      `;
    }

    // ROOF LEVEL: HORIZONTAL FLAT ROOF (RESTAURANT ON LONG WING + SOLAR COLLECTORS ON SHORT WING)
    else if (activeFloor === 4) {
      stage.innerHTML = `
        <div class="fp-l-grid">
          <div class="fp-zone-box fp-corner-cell justify-content-center">
            <div class="fp-feature-block accent-reception text-center py-4">
              <i class="bi bi-door-open fs-3 text-accent-gold d-block mb-1"></i>
              <div class="fw-bold small">${bg ? "Покривен достъп" : "Rooftop Lobby"}</div>
              <div class="fp-unit-meta mt-1">${bg ? "Стъклена стълбищна клетка и асансьор" : "Glass Stairwell & Elevator Access"}</div>
            </div>
          </div>

          <div class="fp-zone-box fp-long-wing-cell justify-content-center">
            <div class="fp-feature-block accent-restaurant h-100 d-flex flex-column justify-content-center p-4">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="badge bg-dark bg-opacity-50 text-accent-gold border border-warning border-opacity-25">
                  ${bg ? "ДЪЛГА ПОКРИВНА ЛИНИЯ НА L" : "LONG ROOF LINE OF L"}
                </span>
                <i class="bi bi-cup-hot-fill fs-4 text-accent-gold"></i>
              </div>
              <h5 class="font-serif fw-bold fs-3 mb-2">${bg ? "Хоризонтален Покривен Панорамен Ресторант" : "Horizontal Rooftop Panoramic Restaurant"}</h5>
              <p class="small text-theme-secondary mb-0">
                ${bg
                  ? "Открит хоризонтален покрив с изискан ресторант, коктейл бар и 360° морска панорама към залива на Бяла и Черно море."
                  : "Open-air flat rooftop dining terrace, cocktail lounge, and sweeping 360° Black Sea views along the entire long wing."}
              </p>
            </div>
          </div>

          <div class="fp-zone-box fp-short-wing-cell justify-content-center">
            <div class="fp-feature-block accent-solar h-100 d-flex flex-column justify-content-center text-center p-3">
              <i class="bi bi-brightness-high-fill fs-2 text-warning d-block mb-2"></i>
              <div class="fw-bold small">${bg ? "Слънчеви колектори" : "Solar Collectors"}</div>
              <div class="fp-unit-meta mt-2">
                ${bg ? "Къса покривна линия на L • Еко соларна енергия и топла вода за хотела" : "Short L Roof Line • Eco Solar Energy & Hot Water Array"}
              </div>
            </div>
          </div>

          <div class="fp-courtyard-cell">
            <div class="fp-courtyard-inner justify-content-center gap-2">
              <div class="fp-pool-rect">
                <i class="bi bi-water fs-4 mb-1"></i>
                <span>${bg ? "Изглед към басейна долу" : "View Down to Courtyard Pool"}</span>
              </div>
              <small class="text-theme-muted mt-2">
                ${bg ? "Покривната част е общо пространство — изберете Етаж 1–3 за стаи или Ниво -1 за паркинг." : "Roof level is shared hospitality space — switch to Floors 1–3 for rooms or Level -1 for parking."}
              </small>
            </div>
          </div>
        </div>
      `;
    }

    // FLOORS 1, 2, 3 — REAL L-SHAPED ROOM & COMMON SPACE LAYOUT
    else {
      const longRooms = ROOMS.filter((r) => r.floor === activeFloor && r.wing === "long").map(renderUnitButton).join("");

      // Corner of L content by floor
      let cornerHtml = "";
      if (activeFloor === 1 || activeFloor === 2) {
        cornerHtml = `
          <div class="fp-feature-block accent-reception">
            <div class="d-flex justify-content-between align-items-center">
              <span class="fw-bold small"><i class="bi bi-bell-fill text-accent-gold me-1"></i>${bg ? "Рецепция" : "Reception"}</span>
              <span class="badge bg-dark bg-opacity-50 text-accent-gold" style="font-size:0.6rem;">${bg ? "Ет. 1–2" : "Fl. 1–2"}</span>
            </div>
            <div class="fp-unit-meta mt-1">
              ${bg
                ? (activeFloor === 1 ? "Двойна височина (без плоча между Ет. 1 и Ет. 2)" : "Отворен въздух над Рецепцията (без плоча)")
                : (activeFloor === 1 ? "Double-height atrium (no slab between Fl. 1 & 2)" : "Open double-height void above Reception")}
            </div>
          </div>
          <div class="fp-feature-block accent-cinema">
            <div class="fw-bold small"><i class="bi bi-film text-danger me-1"></i>${bg ? "Филмова стая" : "Cinema Room"}</div>
            <div class="fp-unit-meta mt-1">${bg ? "Малка частна кино зала в ъгъла на L (Ет. 1–2)" : "Intimate private film room in L-corner (Fl. 1–2)"}</div>
          </div>
        `;
      } else {
        cornerHtml = `
          <div class="fp-feature-block accent-reception h-100 d-flex flex-column justify-content-center">
            <div class="fw-bold small"><i class="bi bi-building-up text-accent-gold me-1"></i>${bg ? "Панорамна тераса и стълби" : "Terrace & Glass Stairs"}</div>
            <div class="fp-unit-meta mt-1">${bg ? "Ъгъл на L • Стъклена стълбищна клетка и пергола тераса към Покрив" : "L-Corner • 3-story glass stairwell & rooftop pergola access"}</div>
          </div>
        `;
      }

      // Short wing content: Floor 1 = Huge Open Space Hall | Floors 2-3 = 2 Outer + Middle Corridor + 2 Inner
      let shortWingHtml = "";
      if (activeFloor === 1) {
        shortWingHtml = `
          <div class="fp-feature-block h-100 d-flex flex-column justify-content-between p-3" style="min-height: 220px;">
            <div>
              <span class="badge bg-dark bg-opacity-50 text-accent-gold mb-2" style="font-size:0.62rem;">${bg ? "КЪСА ЛИНИЯ • ЕТАЖ 1" : "SHORT WING • FLOOR 1"}</span>
              <div class="fw-bold mb-1"><i class="bi bi-house-heart-fill text-accent-gold me-1"></i>${bg ? "Голям Open Space" : "Grand Open Space Hall"}</div>
              <p class="fp-unit-meta mb-2">
                ${bg
                  ? "Огромно общо хале без прегради: просторна кухня, голяма трапезарна маса (тип ресторант), хол с мека мебел и кътове за релакс."
                  : "Expansive single open hall: gourmet kitchen, grand restaurant-style dining table, living lounge, and social spaces."}
              </p>
            </div>
            <div class="p-2 rounded border border-secondary border-opacity-25 bg-dark bg-opacity-25 small d-flex align-items-center justify-content-between">
              <span><i class="bi bi-ladder text-accent-gold me-1"></i>${bg ? "Стълбище към Етаж 2" : "Staircase to Floor 2"}</span>
              <i class="bi bi-arrow-up-right text-accent-gold"></i>
            </div>
          </div>
        `;
      } else {
        const outerRooms = ROOMS.filter((r) => r.floor === activeFloor && r.wing === "short" && r.side === "outer").map(renderUnitButton).join("");
        const innerRooms = ROOMS.filter((r) => r.floor === activeFloor && r.wing === "short" && r.side === "inner").map(renderUnitButton).join("");
        shortWingHtml = `
          <div class="d-flex justify-content-between align-items-center px-1" style="font-size:0.64rem; color: var(--text-muted); font-weight:600;">
            <span>${bg ? "ВЪНШНА (2)" : "OUTER (2)"}</span>
            <span>${bg ? "ВЪТРЕШНА (2)" : "INNER (2)"}</span>
          </div>
          <div class="fp-short-split-grid">
            <div class="fp-short-col">${outerRooms}</div>
            <div class="fp-corridor-v">${bg ? "КОРИДОР" : "CORRIDOR"}</div>
            <div class="fp-short-col">${innerRooms}</div>
          </div>
        `;
      }

      stage.innerHTML = `
        <div class="fp-l-grid">
          <div class="fp-zone-box fp-corner-cell">${cornerHtml}</div>

          <div class="fp-zone-box fp-long-wing-cell">
            <div class="fp-corridor-h">
              <span><i class="bi bi-arrows-expand-vertical me-1"></i>${bg ? "ВЪНШНА СТРАНА — КОРИДОР (ДЪЛГА ЛИНИЯ НА L)" : "OUTER SIDE — CORRIDOR (LONG WING OF L)"}</span>
              <span>${bg ? "5 стаи от вътрешната страна ↓" : "5 Inner-Side Rooms ↓"}</span>
            </div>
            <div class="fp-long-rooms-row">${longRooms}</div>
          </div>

          <div class="fp-zone-box fp-short-wing-cell">${shortWingHtml}</div>

          <div class="fp-courtyard-cell">
            <div class="fp-courtyard-inner">
              <div class="small text-theme-muted text-uppercase fw-semibold" style="letter-spacing:0.14em; font-size:0.68rem;">
                <i class="bi bi-compass me-1 text-accent-gold"></i>${bg ? "Вътрешна страна на L • Гледка двор и Черно море" : "Inner Side of L • Courtyard & Black Sea View"}
              </div>
              <div class="fp-pool-rect my-2">
                <i class="bi bi-water fs-4 mb-1"></i>
                <span>${bg ? "Басейн и слънчева тераса" : "Swimming Pool & Sun Deck"}</span>
              </div>
              <div class="small text-theme-muted" style="font-size:0.72rem;">
                ${bg ? "Кликнете върху една или повече стаи, за да ги изберете" : "Click one or more rooms to select them for your stay"}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Bind click toggle on all available rooms and parking bays
    stage.querySelectorAll(".fp-unit:not(.occupied)").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-unit-id");
        if (selectedIds.has(id)) {
          selectedIds.delete(id);
        } else {
          selectedIds.add(id);
        }
        renderAll();
      });
    });
  }

  function renderModalSidebar() {
    const listEl = document.getElementById("fpSelectedList");
    const countEl = document.getElementById("fpSelectedCount");
    const nightlyEl = document.getElementById("fpNightlyTotal");
    const bg = isBg();
    const items = getSelectedItems();

    if (countEl) countEl.textContent = String(items.length);
    if (nightlyEl) nightlyEl.textContent = `€${getNightlyTotal()} / ${bg ? "нощ" : "night"}`;

    if (!listEl) return;
    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-4 small text-theme-muted">
          <i class="bi bi-door-open fs-3 d-block mb-2 opacity-50"></i>
          ${bg ? "Няма избрани стаи или паркоместа. Кликнете върху плана." : "No rooms or parking selected yet. Click units on the floor plan."}
        </div>
      `;
      return;
    }

    listEl.innerHTML = items
      .map((u) => {
        const floorBadge = u.floor === -1 ? (bg ? "Паркинг -1" : "Parking -1") : `${bg ? "Ет." : "Fl."} ${u.floor}`;
        return `
          <div class="fp-selected-row">
            <div class="lh-sm">
              <div class="fw-semibold text-theme-primary">
                ${u.type === "parking" ? `<i class="bi bi-car-front-fill text-info me-1"></i>` : `<i class="bi bi-door-closed-fill text-accent-gold me-1"></i>`}
                ${u.name[bg ? "bg" : "en"]}
              </div>
              <small class="text-theme-muted" style="font-size:0.7rem;">${floorBadge} • €${u.price}/${bg ? "нощ" : "nt"}</small>
            </div>
            <button type="button" class="btn btn-sm p-0 px-1 text-theme-muted" data-fp-remove="${u.id}" aria-label="Remove ${u.id}">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-fp-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedIds.delete(btn.getAttribute("data-fp-remove"));
        renderAll();
      });
    });
  }

  function syncFormDisplay() {
    const bg = isBg();
    const items = getSelectedItems();
    const rooms = items.filter((i) => i.type === "room");
    const parkings = items.filter((i) => i.type === "parking");

    // 1. Reservation Form Selectbox Trigger
    const formDisplay = document.getElementById("selectedRoomsDisplay");
    const hiddenInput = document.getElementById("resSelectedUnits");
    if (formDisplay) {
      if (items.length === 0) {
        formDisplay.innerHTML = `<span class="text-theme-muted">${bg ? "Натиснете за избор на стаи и паркинг от плана..." : "Click to select rooms & parking from the floor plan..."}</span>`;
      } else {
        formDisplay.innerHTML = `<div class="selected-chip-list">${items
          .map(
            (i) =>
              `<span class="selected-chip ${i.type === "parking" ? "chip-parking" : ""}">
                <i class="bi ${i.type === "parking" ? "bi-car-front-fill" : "bi-door-closed-fill"}"></i>
                ${i.name[bg ? "bg" : "en"]} (€${i.price})
              </span>`
          )
          .join("")}</div>`;
      }
    }

    if (hiddenInput) {
      hiddenInput.value = items.length > 0 ? items.map((i) => i.id).join(",") : "";
    }

    // 2. Hero Quick-Booking Dock Picker Display
    const dockDisplay = document.getElementById("dockSelectedDisplay");
    if (dockDisplay) {
      if (items.length === 0) {
        dockDisplay.textContent = bg ? "Изберете от плана..." : "Choose from plan...";
      } else {
        const parts = [];
        if (rooms.length) parts.push(`${rooms.length} ${bg ? (rooms.length === 1 ? "стая" : "стаи") : (rooms.length === 1 ? "Room" : "Rooms")}`);
        if (parkings.length) parts.push(`${parkings.length} ${bg ? "паркинг" : "Parking"}`);
        dockDisplay.textContent = `${parts.join(" + ")} (€${getNightlyTotal()}/${bg ? "нощ" : "nt"})`;
      }
    }

    // 3. Reservation Stay Summary Breakdown
    const summaryUnitsEl = document.getElementById("summarySelectedUnits");
    if (summaryUnitsEl) {
      summaryUnitsEl.textContent =
        items.length === 0
          ? (bg ? "Няма избрани" : "None selected")
          : items.map((i) => i.id).join(", ");
    }

    window.dispatchEvent(new CustomEvent("hotelSelectionChanged", { detail: { items, nightlyTotal: getNightlyTotal() } }));
  }

  function renderAll() {
    renderFloorTabs();
    renderFloorBlueprint();
    renderModalSidebar();
    syncFormDisplay();
  }

  function openModal(floorToShow = null) {
    if (floorToShow !== null) activeFloor = floorToShow;
    renderAll();
    const modalEl = document.getElementById("roomSelectorModal");
    if (modalEl && typeof bootstrap !== "undefined") {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  function init() {
    renderAll();

    // Open modal when clicking Reservation selectbox trigger or Hero dock picker
    ["roomPickerTrigger", "dockRoomPickerBtn", "openParkingShortcutBtn"].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", () => {
        openModal(id === "openParkingShortcutBtn" ? -1 : activeFloor);
      });
    });

    // Clear all selections button inside modal
    const clearBtn = document.getElementById("fpClearSelectionBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        selectedIds.clear();
        renderAll();
      });
    }

    // Quick jump to Underground Parking inside modal
    const jumpParkBtn = document.getElementById("fpJumpParkingBtn");
    if (jumpParkBtn) {
      jumpParkBtn.addEventListener("click", () => {
        activeFloor = -1;
        renderAll();
      });
    }

    // Suite showcase cards open modal directly on that floor
    document.querySelectorAll("[data-open-floor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const fl = parseInt(btn.getAttribute("data-open-floor") || "2", 10);
        const roomId = btn.getAttribute("data-preselect-room");
        if (roomId && UNIT_MAP[roomId] && !UNIT_MAP[roomId].occupied) {
          selectedIds.add(roomId);
        }
        openModal(fl);
      });
    });

    window.addEventListener("hotelLanguageChanged", renderAll);
  }

  return {
    init,
    openModal,
    getSelectedItems,
    getNightlyTotal
  };
})();
