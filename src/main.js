import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import './style.css';
import { MaptilerLayer } from "@maptiler/leaflet-maptilersdk";

const category = "Social";
const Tags = ["Student Discount", "Budget-Friendly", "Halal/Vegan Options", "Free Wi-Fi", "Quiet Zone"]
const key = import.meta.env.VITE_MAPTILER_API_KEY;

function init() {
  const container = document.getElementById('app');

  if (!container) throw new Error('There is no div with the id: "app"');

  const map = L.map(container).setView([51.45627229813484, -2.593003473917497], 18);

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
    var TescoImage = '<img src="https://lh3.googleusercontent.com/grass-cs/AABkmLcaNjfd60kIBmHoQHsY_iEbFHJV_rxtC-n4HomLMmbvSF-d5JJnSP_4xZ1YZ8LRzELejVl4OG-iS6Tzuu7PI6IXQRWihPhD157FBUVKDf0ptQwh03kHIYlwPZKDaAH0j9vuJu6AP6Wzdtlh=w408-h544-k-no" height="200px" width="200px"/>';
    const TescoMarker = L.marker([51.45720645686663, -2.5912947332688723]).addTo(map);
    const AccessMarker = L.marker([51.45642702920472, -2.593199634941705]).addTo(map);
    TescoMarker.bindPopup(`
      ` + TescoImage + `<br>
      <a href='https://www.tesco.com/store-locator/bristol/90-98-broadmead?sc_cmp=ref*yg*stc*2129&utm_source=yext_google&utm_campaign=local_Express_England&utm_medium=organic'>Tesco Express</a></br>
      <br>
      Monday To Saturday 6am – 11pm<br>
      Sunday, 11am – 5pm<br>
      <br>
      <a href='https://www.google.com/maps/dir/?api=1&destination=51.45720645686663,-2.5912947332688723&travelmode=walking'>Get Walking Directions</a></br>
    `);
  }
}

init();


// https://leafletjs.com/examples/custom-icons/
// https://www.raymondcamden.com/2024/10/09/custom-markers-with-leaflet 
// https://leafletjs.com/examples/quick-start/  
// https://rstudio.github.io/leaflet/articles/popups.html
// https://gis.stackexchange.com/questions/265319/leaflet-popup-insert-image 
// 