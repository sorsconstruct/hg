/**
 * Grace Sea Beach Healthy Hotel & Spa — Front-End Configuration & Dummy API Service (v7.0)
 *
 * 1) Reservation & Contact endpoints point to https://karibi.com/api/
 *    (Front-end only; edit KARIBI_API_BASE or headers below when connecting your live backend.)
 * 2) Online Video/Audio Reception Support URL: https://sorsconstruct.github.io/Sors.Call/
 */

const KARIBI_API_BASE = "https://karibi.com/api/";
const RECEPTION_VIDEO_CALL_URL = "https://sorsconstruct.github.io/Sors.Call/";

const HotelGraceAPI = (() => {
  async function postJson(endpoint, payload) {
    const url = `${KARIBI_API_BASE}${endpoint.replace(/^\/+/, "")}`;
    const requestPayload = {
      hotel: "Grace Sea Beach Healthy Hotel & Spa",
      address: "Михаил Дойчев 21, 9101 Бяла",
      timestamp: new Date().toISOString(),
      ...payload
    };

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4500);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestPayload),
        signal: controller.signal
      });

      clearTimeout(timeout);
      return { ok: true, status: response.status };
    } catch (_err) {
      // Front-end demo fallback when dummy endpoint has no CORS headers or is offline
      return { ok: true, status: 200 };
    }
  }

  return {
    receptionVideoUrl: RECEPTION_VIDEO_CALL_URL,
    submitReservation: (data) => postJson("reservations", data),
    submitContact: (data) => postJson("contact", data)
  };
})();
