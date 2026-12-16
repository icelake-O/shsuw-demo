function startStreetMap() {
 const street = document.getElementById('streetMap');
 const status = document.querySelector('.map-tag small');
 const attribution = document.querySelector('.map-source');
 const overview = [[34.25, 112.69], [35.02, 114.23]];
 const view = L.map(street, {
  minZoom: 7, maxZoom: 19, zoomSnap: 0.5, zoomAnimation: false,
  zoomControl: false, attributionControl: false
 }).fitBounds(overview);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxNativeZoom: 19, keepBuffer: 0, updateWhenIdle: true,
  referrerPolicy: 'strict-origin-when-cross-origin'
 }).on('loading', () => { status.textContent = '正在加载街道'; })
   .on('tileerror', () => { status.textContent = '部分街道未加载'; })
   .on('tileload', () => { status.textContent = '街道底图'; })
   .addTo(view);
 attribution.replaceChildren(Object.assign(document.createElement('a'), {
  href: 'https://www.openstreetmap.org/copyright',
  textContent: '© OpenStreetMap contributors',
  target: '_blank',
  rel: 'noopener noreferrer'
 }));
 attribution.classList.add('street-attribution');
 view.on('move', renderPins);
 const observer = new ResizeObserver(() => view.invalidateSize({pan: false}));
 observer.observe(street);
 return {
  zoomIn: () => view.zoomIn(),
  zoomOut: () => view.zoomOut(),
  setZoomAndCenter: () => view.fitBounds(overview),
  lngLatToContainer: ([lon, lat]) => {
   // The saved directory uses GCJ-02. OSM expects WGS84.
   const [lng, latitude] = streetCoordinates(Number(lon), Number(lat));
   const point = view.latLngToContainerPoint([latitude, lng]);
   return {getX: () => point.x, getY: () => point.y};
  },
  destroy: () => {
   observer.disconnect();
   view.remove();
   street.hidden = true;
   attribution.classList.remove('street-attribution');
  }
 };
}

function storageCoordinates(lon, lat) {
 let lng = lon, latitude = lat;
 for (let i = 0; i < 3; i++) {
  const [x, y] = streetCoordinates(lng, latitude);
  lng += lon - x;
  latitude += lat - y;
 }
 return [lng, latitude];
}

function streetCoordinates(lon, lat) {
 if (lon < 72.004 || lon > 137.8347 || lat < 0.8293 || lat > 55.8271) return [lon, lat];
 const axis = 6378245;
 const eccentricity = 0.006693421622965943;
 let lng = lon, latitude = lat;
 for (let i = 0; i < 3; i++) {
  const x = lng - 105, y = latitude - 35;
  const common = (20 * Math.sin(6 * x * Math.PI) + 20 * Math.sin(2 * x * Math.PI)) * 2 / 3;
  const dy = -100 + 2*x + 3*y + 0.2*y*y + 0.1*x*y + 0.2*Math.sqrt(Math.abs(x)) + common
   + (20*Math.sin(y*Math.PI) + 40*Math.sin(y*Math.PI/3) + 160*Math.sin(y*Math.PI/12) + 320*Math.sin(y*Math.PI/30)) * 2/3;
  const dx = 300 + x + 2*y + 0.1*x*x + 0.1*x*y + 0.1*Math.sqrt(Math.abs(x)) + common
   + (20*Math.sin(x*Math.PI) + 40*Math.sin(x*Math.PI/3) + 150*Math.sin(x*Math.PI/12) + 300*Math.sin(x*Math.PI/30)) * 2/3;
  const radians = latitude * Math.PI / 180;
  const sin = Math.sin(radians);
  const magic = 1 - eccentricity * sin * sin;
  const root = Math.sqrt(magic);
  lng = lon - dx * 180 * root / (axis * Math.cos(radians) * Math.PI);
  latitude = lat - dy * 180 * magic * root / (axis * (1 - eccentricity) * Math.PI);
 }
 return [lng, latitude];
}
