import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import './style.css';
import "@maptiler/leaflet-maptilersdk";

function init() {
  const container = document.getElementById('app');

  if (!container) throw new Error('There is no div with the id: "app" ');

  const map = L.map(container, {
    center: L.latLng(41.387241,2.168963),
    zoom: 15,
  });

  // Create a MapTiler Layer inside Leaflet
  const mtLayer = new L.maptiler.maptilerLayer({
    // Get your free API key at https://cloud.maptiler.com
    apiKey : import.meta.env.VITE_API_KEY,
  }).addTo(map);
}

init();