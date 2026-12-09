/* Public records only. No login or private-location access is used. */
(async () => {
  'use strict';
  const app = document.getElementById('wildlife-app');
  if (!app) return;
  const $ = id => document.getElementById(id);
  if (!window.L) { $('wildlife-status').textContent = 'Map library could not load. Please reload when online.'; return; }
  const form = $('wildlife-filters');
  let geo;
  try {
    const response = await fetch(app.dataset.areasUrl);
    if (!response.ok) throw new Error('Boundary file unavailable');
    geo = await response.json();
    if (!geo.features?.length || geo.features.some(f => !['Polygon','MultiPolygon'].includes(f.geometry?.type))) throw new Error('Invalid campus polygons');
  } catch (error) { $('wildlife-status').textContent = 'Could not load campus delineations: ' + error.message; return; }
  const names = ['The Oval & central north campus','Lake Lagunita','Main Quad','Arboretum & Palm Drive','East campus & athletics','Science district & west campus','South campus & residential gardens'];
  const areas = geo.features.map((feature,i) => ({ feature, id:feature.properties.id || 'area-'+(i+1), name:feature.properties.name || names[i] || 'Area '+(i+1), notes:feature.properties.notes || 'Natural-history notes coming soon. Area name is provisional; boundary supplied by Andrew.' }));
  const inRing = ([lat,lng], ring) => {
    let inside = false;
    for (let i=0,j=ring.length-1;i<ring.length;j=i++) {
      const [a,b]=ring[i], [c,d]=ring[j];
      if ((b>lng)!==(d>lng) && lat<(c-a)*(lng-b)/(d-b)+a) inside=!inside;
    }
    return inside;
  };
  const inFeature = (point, feature) => {
    const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    return polygons.some(rings => inRing(point, rings[0].map(([lng,lat])=>[lat,lng])) && !rings.slice(1).some(hole=>inRing(point,hole.map(([lng,lat])=>[lat,lng]))));
  };
  const campusBounds = L.geoJSON(geo).getBounds();
  function sizeWorkspace() {
    const workspace=app.querySelector('.wildlife-workspace');
    const top=workspace.getBoundingClientRect().top+window.scrollY;
    app.style.setProperty('--wildlife-viewport-height',Math.max(360,window.innerHeight-top-12)+'px');
  }
  sizeWorkspace();
  window.addEventListener('resize',sizeWorkspace);
  new ResizeObserver(sizeWorkspace).observe(form);
  // A square of roughly 20 square miles; restrict both zoom-out and panning.
  const center = campusBounds.getCenter();
  const halfLat = Math.sqrt(20) / 2 / 69;
  const halfLng = halfLat / Math.cos(center.lat * Math.PI / 180);
  const viewBounds = L.latLngBounds([center.lat-halfLat,center.lng-halfLng],[center.lat+halfLat,center.lng+halfLng]);
  const map = L.map('wildlife-map', { preferCanvas:true, scrollWheelZoom:false, maxBounds:viewBounds, maxBoundsViscosity:1 }).fitBounds(campusBounds);
  function constrainView() {
    map.invalidateSize();
    map.setMinZoom(Math.max(0,map.getBoundsZoom(viewBounds,true)));
    map.panInsideBounds(viewBounds,{animate:false});
  }
  constrainView();
  L.tileLayer('https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_5la7_1_f89feae1780fa2ee77726db3', {
    maxZoom:20, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
  }).on('tileerror', () => { $('wildlife-status').textContent='Basemap tile unavailable. Observation filters remain usable; check the CARTO key or network.'; }).addTo(map);
  const areaLayers=[];
  let selectedAreaId='';
  areas.forEach(area => {
    const layer=L.geoJSON(area.feature,{bubblingMouseEvents:true,style:{color:'#5c7771',weight:1,fillOpacity:.035}}).bindTooltip(area.name).addTo(map);
    areaLayers.push([area,layer]);
  });
  const renderer=L.canvas({padding:.3});
  const points=L.layerGroup().addTo(map);
  let records=[], matches=[];
  function selectArea(id) {
    selectedAreaId=id;
    render();
    const selected=areaLayers.find(([area])=>area.id===id);
    map.fitBounds(selected?selected[1].getBounds():campusBounds,{padding:[16,16]});
  }
  // Resolve area selection once at map level so polygon bubbling cannot reset it.
  map.on('click',event=> {
    const area=areas.find(a=>inFeature([event.latlng.lat,event.latlng.lng],a.feature));
    selectArea(area&&selectedAreaId!==area.id?area.id:'');
  });
  map.on('contextmenu',event=> { L.DomEvent.preventDefault(event.originalEvent); selectArea(''); });
  const statusOf=o => o.taxon?.establishment_means?.establishment_means || o.taxon?.establishment_means || '';
  function isStatus(o,wanted) {
    return o.taxon?.[wanted]===true || statusOf(o)===wanted;
  }
  function details(o) {
    const panel=$('wildlife-selected'); panel.replaceChildren();
    const heading=document.createElement('h3'); heading.textContent=o.taxon?.preferred_common_name||o.taxon?.name||'Unidentified organism'; panel.append(heading);
    const description=document.createElement('p');
    description.textContent=[o.taxon?.name,o.observed_on||'Date unknown',o.obscured?'Approximate/obscured location':null].filter(Boolean).join(' · '); panel.append(description);
    const photo=o.photos?.[0];
    if(photo?.url?.startsWith('https://')) {
      const img=document.createElement('img'); img.src=photo.url.replace('/square.','/medium.'); img.alt=heading.textContent; img.loading='lazy'; panel.append(img);
      const credit=document.createElement('small'); credit.textContent=photo.attribution||'Photo attribution unavailable'; panel.append(credit);
    }
    const p=document.createElement('p'), link=document.createElement('a'); link.href='https://www.inaturalist.org/observations/'+o.id; link.target='_blank'; link.rel='noopener'; link.textContent='View record on iNaturalist'; p.append(link); panel.append(p);
    if(o.geojson?.coordinates) map.panTo([o.geojson.coordinates[1],o.geojson.coordinates[0]]);
  }
  function render() {
    const f=Object.fromEntries(new FormData(form));
    if(f.from&&f.to&&f.from>f.to) { $('wildlife-status').textContent='Start date must be before the end date.'; return; }
    const area=areas.find(a=>a.id===selectedAreaId);
    $('wildlife-area-title').textContent=area?.name||'Main campus';
    $('wildlife-area-notes').textContent=area?.notes||'Select a delineated area to explore its observations and natural-history notes.';
    $('wildlife-selected').textContent='Click an observation marker to see its details.';
    areaLayers.forEach(([a,l])=>l.setStyle({weight:a.id===selectedAreaId?3:1,fillOpacity:a.id===selectedAreaId ? 0.13 : 0.035}));
    matches=records.filter(o=> {
      return o.user?.id===9685036 &&
        (!f.clade||o.taxon?.iconic_taxon_name===f.clade) && (!f.status||isStatus(o,f.status)) &&
        (!f.from||(o.observed_on&&o.observed_on>=f.from)) && (!f.to||(o.observed_on&&o.observed_on<=f.to)) &&
        (!area||inFeature([o.geojson.coordinates[1],o.geojson.coordinates[0]],area.feature));
    });
    matches.sort((a,b)=>(b.observed_on||'').localeCompare(a.observed_on||''));
    points.clearLayers();
    matches.forEach(o=> {
      const c=o.geojson.coordinates;
      L.circleMarker([c[1],c[0]],{renderer,bubblingMouseEvents:false,radius:4,weight:1,color:o.user?.id===9685036?'#b65f1c':'#21594e',fillOpacity:.7}).on('click',()=>details(o)).on('contextmenu',event=> { L.DomEvent.preventDefault(event.originalEvent); selectArea(''); }).addTo(points);
    });
    const species=new Set(matches.filter(o=>o.taxon?.rank==='species').map(o=>o.taxon.id));
    const stats=[['Observations',matches.length],['Species',species.size]];
    const root=$('wildlife-stats'); root.replaceChildren();
    stats.forEach(([label,n])=> {const d=document.createElement('div');d.className='wildlife-stat';const strong=document.createElement('strong');strong.textContent=n.toLocaleString();d.append(strong,document.createTextNode(label));root.append(d);});
  }
  async function load() {
    try {
      const response=await fetch(app.dataset.observationsUrl,{cache:'no-cache'});
      if(!response.ok)throw new Error('Saved dataset unavailable');
      const data=await response.json();
      if(!Array.isArray(data.records))throw new Error('Invalid saved dataset');
      records=data.records.filter(o=>o.user?.id===9685036&&o.geojson?.coordinates);
      $('wildlife-status').textContent='';
      render();
    } catch(error) { $('wildlife-status').textContent='Could not finish loading: '+error.message+'. Existing records remain available.';render(); }
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('change',render);
  form.addEventListener('reset',()=>setTimeout(()=>selectArea(''),0));
  new ResizeObserver(constrainView).observe($('wildlife-map'));
  render();
  load();
})();
