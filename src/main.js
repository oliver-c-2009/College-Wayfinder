import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import './style.css';
import { MaptilerLayer } from "@maptiler/leaflet-maptilersdk";

const key = import.meta.env.VITE_MAPTILER_API_KEY;

function init() {
  const container = document.getElementById('app');

  if (!container) throw new Error('There is no div with the id: "app"');

  const map = L.map(container).setView([51.45634583597446, -2.593014202752377], 20);

  L.tileLayer('https://openstreetmap.org{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  if (key) {
    new MaptilerLayer({
      apiKey: key,
    }).addTo(map);
  }
}

init();
