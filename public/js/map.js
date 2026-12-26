mapboxgl.accessToken = mapToken;

const coords = listing?.geometry?.coordinates;
const hasValidCoords =
  Array.isArray(coords) &&
  coords.length === 2 &&
  coords.every((n) => typeof n === "number" && Number.isFinite(n));

const mapEl = document.getElementById("map");

if (hasValidCoords && mapEl) {
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coords, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 12, // starting zoom
  });

  const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(coords)
    .setPopup(
      new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<h5>${listing.title}</h5><p>Exact location provided after booking.</p>`
      )
    )
    .addTo(map);
} else if (mapEl) {
  mapEl.innerHTML = "<p class='text-muted'>Map location unavailable.</p>";
}