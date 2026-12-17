# Grace Sea Beach Healthy Hotel & Spa — Михаил Дойчев 21, 9101 Бяла (v8.1)

## Новости във версия v8.0
- **Нова секция „Работно време“ (`#hours`)** с навигационен линк, двуезичен превод (`BG` / `EN`) и автоматичен статус на живо по местно време за Бяла (`Europe/Sofia`):
  - **Рецепция:** Понеделник – Петък, `08:00 – 18:00`
  - **Ресторант:** Всеки ден, `07:00 – 23:00`
  - **Басейн:** Всеки ден, `10:00 – 16:00`
  - **Кино салон, гейминг зала:** Всеки ден, `10:00 – 16:00`
  - **Кафене (вътрешно / външно / градина):** Отворено постоянно
  - **Подземен гараж:** Отворен постоянно — със забележка за забрана за влизане на автомобили с вътрешно горене и електрически автомобили и текст с дребен шрифт: *Гаражът не е с охрана.*
- **Синхронизирани текстове:** Обновени са секцията за контакти и планът на подземния гараж (`floorplan.js`), така че да съответстват изцяло на новото работно време и правилата на гаража.

## Fix in v8.1
- Replaced the missing Bootstrap Icon class (`bi-navigation-fill`) in the floating weather widget with a self-contained inline SVG 0°–360° compass circle and rotating directional arrow (`index.html`, `assets/css/style.css`, `assets/js/weather.js`), guaranteeing reliable rendering across all mobile and desktop browsers.
