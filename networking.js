import { toCuisine } from './enums';


const OVERPASS_SERVERS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];

const toRad = deg => (deg * Math.PI) / 180;

export const distanceMiles = (lat1, lon1, lat2, lon2) => {
  const R = 3959; // miles
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

// 1600 meters = 1 mile
export const getNearbyRestaurants = async (lat, lon) => {
  const query = `
    [out:json][timeout:25];
    nwr["amenity"~"^(restaurant|fast_food|cafe)$"]["name"](around:1000,${lat},${lon});
    out center 80;
  `;

  for (const server of OVERPASS_SERVERS) {
    try {
      const res = await fetch(server, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'tummeh-class-project',
        },
        body: 'data=' + encodeURIComponent(query),
      });

      if (res.status == 200) {
        const json = await res.json();

        return json.elements
          .map(el => {
            const elLat = el.lat != null ? el.lat : el.center?.lat;
            const elLon = el.lon != null ? el.lon : el.center?.lon;
            const tags = el.tags ? el.tags : {};
            const street = [tags['addr:housenumber'], tags['addr:street']]
              .filter(Boolean)
              .join(' ');
            return {
              id: `${el.type}-${el.id}`,
              name: tags.name,
              cuisine: toCuisine(tags.cuisine),
              address: street || tags['addr:city'] || '',
              lat: elLat,
              lon: elLon,
              distanceMiles: elLat != null ? distanceMiles(lat, lon, elLat, elLon) : 99,
            };
          })
          .filter(r => r.lat != null)
          .sort((a, b) => a.distanceMiles - b.distanceMiles);
      }
      console.log(server + ' returned ' + res.status);
    } catch (e) {
      console.log(server + ' failed', e);
    }
  }

  throw new Error('All Overpass servers failed');
};