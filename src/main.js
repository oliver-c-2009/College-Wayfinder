import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import './style.css';
import { MaptilerLayer } from "@maptiler/leaflet-maptilersdk";

const category = "Social";
const key = import.meta.env.VITE_MAPTILER_API_KEY;

function init() {
  const container = document.getElementById('app');

  if (!container) throw new Error('There is no div with the id: "app"');

  const map = L.map(container).setView([51.45634583597446, -2.593014202752377], 19);

  L.tileLayer('https://openstreetmap.org{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  if (key) {
    new MaptilerLayer({
      apiKey: key,
    }).addTo(map);
  }

  if (category === "Social") {
    const marker = L.marker([51.45634583597446, -2.593014202752377]).addTo(map);
    marker.bindPopup(`
      <b>Hello world!</b><br>
      I am a popup.<br>
      test <br>
      test
    `).openPopup();
  }
}

init();


// https://leafletjs.com/examples/custom-icons/
// https://www.raymondcamden.com/2024/10/09/custom-markers-with-leaflet 
// https://leafletjs.com/examples/quick-start/  