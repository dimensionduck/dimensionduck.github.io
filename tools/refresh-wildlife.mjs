import { readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const geo = JSON.parse(await readFile(new URL('assets/data/stanford-areas.geojson', root), 'utf8'));
const polygons = geo.features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates);
const vertices = polygons.flat(2);
function inRing([x, y], ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i], [c, d] = ring[j];
    if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) inside = !inside;
  }
  return inside;
}
const records = [];
let cursor = 0;
for (;;) {
  const query = new URLSearchParams({ user_id: '9685036', geo: 'true', per_page: '200', order: 'asc', order_by: 'id', id_above: String(cursor),
    swlng: String(Math.min(...vertices.map(p => p[0]))), swlat: String(Math.min(...vertices.map(p => p[1]))),
    nelng: String(Math.max(...vertices.map(p => p[0]))), nelat: String(Math.max(...vertices.map(p => p[1]))) });
  const response = await fetch('https://api.inaturalist.org/v1/observations?' + query, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`iNaturalist returned ${response.status}; saved dataset left unchanged`);
  const data = await response.json();
  if (!Array.isArray(data.results)) throw new Error('Invalid iNaturalist response');
  for (const o of data.results) {
    cursor = Math.max(cursor, o.id);
    const point = o.geojson?.coordinates;
    if (o.user?.id !== 9685036 || !point || !polygons.some(rings => inRing(point, rings[0]) && !rings.slice(1).some(h => inRing(point, h)))) continue;
    records.push({ id: o.id, geojson: o.geojson, observed_on: o.observed_on, quality_grade: o.quality_grade, obscured: o.obscured,
      user: { id: o.user.id, login: o.user.login },
      taxon: o.taxon && Object.fromEntries(['id','name','preferred_common_name','rank','iconic_taxon_name','native','endemic','introduced','establishment_means'].map(k => [k, o.taxon[k]])),
      photos: (o.photos || []).slice(0, 1).map(p => ({ url: p.url, attribution: p.attribution })) });
  }
  if (data.results.length < 200) break;
  await new Promise(resolve => setTimeout(resolve, 1100));
}
await writeFile(new URL('assets/data/stanford-observations.json', root), JSON.stringify({ updated_at: new Date().toISOString(), user_id: 9685036, records }));
console.log(`Saved ${records.length} campus observations.`);
