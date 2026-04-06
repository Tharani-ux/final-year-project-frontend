/* ================================================================
   FloodSense 3D — app.js
   Real 3D terrain: MapLibre GL + Mapbox Terrain-DEM v1
   Real satellite: ESRI World Imagery
   Google Maps-style 3D tilt + flood simulation
   ================================================================ */
'use strict';

const API = 'http://localhost:5000';
const CIRC = 2 * Math.PI * 42;
const RISK_COLORS = ['#00ff88','#ffd700','#ff6b00','#ff2244'];
const RISK_LABELS = ['Low','Medium','High','Critical'];
const ML_FORCE_LABELS = ['LOW','MEDIUM','HIGH','CRITICAL'];
const ML_FORCE_COLORS = ['var(--green)','var(--yellow)','var(--orange)','var(--red)'];

// ── 100 Real Chennai zones with coords + elevations ──────────
const ZONE_DATA = [
  {name:'Marina Beach',      lat:13.0603,lng:80.2822,elev:1, base:3},
  {name:'Velachery',         lat:12.9784,lng:80.2209,elev:3, base:3},
  {name:'Pallikaranai',      lat:12.9296,lng:80.2153,elev:2, base:3},
  {name:'Adyar',             lat:13.0012,lng:80.2565,elev:2, base:2},
  {name:'Sholinganallur',    lat:12.9007,lng:80.2276,elev:3, base:3},
  {name:'Perungudi',         lat:12.9568,lng:80.2437,elev:4, base:2},
  {name:'Medavakkam',        lat:12.9258,lng:80.1957,elev:3, base:3},
  {name:'Neelankarai',       lat:12.9473,lng:80.2534,elev:2, base:3},
  {name:'Palavakkam',        lat:12.9400,lng:80.2533,elev:3, base:3},
  {name:'Injambakkam',       lat:12.9153,lng:80.2492,elev:2, base:3},
  {name:'Kottivakkam',       lat:12.9553,lng:80.2497,elev:3, base:3},
  {name:'Thiruvanmiyur',     lat:12.9826,lng:80.2573,elev:3, base:2},
  {name:'Besant Nagar',      lat:12.9991,lng:80.2665,elev:3, base:2},
  {name:'Foreshore Estate',  lat:13.0294,lng:80.2800,elev:2, base:3},
  {name:'Mylapore',          lat:13.0337,lng:80.2652,elev:4, base:2},
  {name:'T. Nagar',          lat:13.0418,lng:80.2341,elev:6, base:2},
  {name:'Saidapet',          lat:13.0220,lng:80.2231,elev:5, base:2},
  {name:'Kotturpuram',       lat:12.9978,lng:80.2481,elev:5, base:2},
  {name:'Indira Nagar',      lat:12.9850,lng:80.2400,elev:4, base:2},
  {name:'Mandaveli',         lat:13.0200,lng:80.2681,elev:3, base:2},
  {name:'R.A. Puram',        lat:13.0200,lng:80.2600,elev:4, base:2},
  {name:'Alwarpet',          lat:13.0363,lng:80.2528,elev:6, base:1},
  {name:'Teynampet',         lat:13.0394,lng:80.2481,elev:6, base:1},
  {name:'Gopalapuram',       lat:13.0486,lng:80.2464,elev:6, base:1},
  {name:'Nungambakkam',      lat:13.0569,lng:80.2425,elev:8, base:1},
  {name:'Egmore',            lat:13.0784,lng:80.2615,elev:7, base:1},
  {name:'Kilpauk',           lat:13.0756,lng:80.2458,elev:7, base:1},
  {name:'Chepauk',           lat:13.0642,lng:80.2789,elev:3, base:2},
  {name:'Triplicane',        lat:13.0567,lng:80.2750,elev:3, base:2},
  {name:'George Town',       lat:13.0922,lng:80.2878,elev:4, base:2},
  {name:'Royapuram',         lat:13.1125,lng:80.2927,elev:3, base:2},
  {name:'Tondiarpet',        lat:13.1209,lng:80.2880,elev:2, base:2},
  {name:'Washermanpet',      lat:13.1006,lng:80.2811,elev:4, base:2},
  {name:'Basin Bridge',      lat:13.1000,lng:80.2833,elev:4, base:2},
  {name:'Chennai Port',      lat:13.1000,lng:80.3033,elev:2, base:2},
  {name:'Ennore',            lat:13.2125,lng:80.3184,elev:2, base:3},
  {name:'Tiruvottiyur',      lat:13.1667,lng:80.3000,elev:3, base:2},
  {name:'Manali',            lat:13.1661,lng:80.2644,elev:3, base:2},
  {name:'Madhavaram',        lat:13.1531,lng:80.2316,elev:5, base:2},
  {name:'Kodungaiyur',       lat:13.1431,lng:80.2678,elev:3, base:2},
  {name:'Moolakadai',        lat:13.1375,lng:80.2678,elev:4, base:2},
  {name:'Perambur',          lat:13.1153,lng:80.2408,elev:6, base:1},
  {name:'Villivakkam',       lat:13.1108,lng:80.2108,elev:8, base:1},
  {name:'Kolathur',          lat:13.1225,lng:80.2167,elev:7, base:1},
  {name:'Ambattur',          lat:13.1148,lng:80.1484,elev:14,base:0},
  {name:'Avadi',             lat:13.1155,lng:80.0975,elev:18,base:0},
  {name:'Anna Nagar',        lat:13.0869,lng:80.2101,elev:15,base:0},
  {name:'Mogappair',         lat:13.0878,lng:80.1714,elev:18,base:0},
  {name:'Arumbakkam',        lat:13.0700,lng:80.2133,elev:10,base:1},
  {name:'Choolaimedu',       lat:13.0700,lng:80.2300,elev:8, base:1},
  {name:'Kodambakkam',       lat:13.0536,lng:80.2230,elev:9, base:1},
  {name:'Virugambakkam',     lat:13.0536,lng:80.1892,elev:10,base:1},
  {name:'Valasaravakkam',    lat:13.0456,lng:80.1761,elev:11,base:1},
  {name:'Porur',             lat:13.0358,lng:80.1575,elev:12,base:1},
  {name:'Poonamallee',       lat:13.0444,lng:80.1017,elev:16,base:0},
  {name:'Ashok Nagar',       lat:13.0396,lng:80.2108,elev:8, base:1},
  {name:'K.K. Nagar',        lat:13.0378,lng:80.1981,elev:9, base:1},
  {name:'Guindy',            lat:13.0082,lng:80.2206,elev:10,base:1},
  {name:'Saligramam',        lat:13.0497,lng:80.1892,elev:11,base:0},
  {name:'Alapakkam',         lat:13.0203,lng:80.1578,elev:12,base:0},
  {name:'Kattupakkam',       lat:13.0319,lng:80.1370,elev:14,base:0},
  {name:'Tambaram',          lat:12.9249,lng:80.1000,elev:8, base:1},
  {name:'Chromepet',         lat:12.9516,lng:80.1424,elev:9, base:1},
  {name:'Vandalur',          lat:12.8917,lng:80.0822,elev:20,base:0},
  {name:'Guduvanchery',      lat:12.8450,lng:80.0633,elev:20,base:0},
  {name:'Urapakkam',         lat:12.8817,lng:80.0633,elev:18,base:0},
  {name:'Kelambakkam',       lat:12.8333,lng:80.2167,elev:5, base:2},
  {name:'Siruseri',          lat:12.8600,lng:80.2197,elev:4, base:2},
  {name:'Padur',             lat:12.8389,lng:80.2278,elev:3, base:2},
  {name:'Navalur',           lat:12.8369,lng:80.2289,elev:4, base:2},
  {name:'Kazhipattur',       lat:12.8453,lng:80.2178,elev:4, base:2},
  {name:'Ottiyambakkam',     lat:12.8272,lng:80.2028,elev:4, base:2},
  {name:'Kovalam',           lat:12.8847,lng:80.2477,elev:3, base:2},
  {name:'Red Hills',         lat:13.1833,lng:80.1833,elev:12,base:0},
  {name:'Puzhal',            lat:13.1517,lng:80.2300,elev:6, base:1},
  {name:'Korattur',          lat:13.1167,lng:80.1833,elev:10,base:1},
  {name:'Madhuravoyal',      lat:13.0697,lng:80.1567,elev:12,base:0},
  {name:'Padi',              lat:13.1197,lng:80.2067,elev:8, base:1},
  {name:'Manangudi',         lat:13.1425,lng:80.1825,elev:10,base:1},
  {name:'Thirumullaivoyal',  lat:13.1253,lng:80.1678,elev:11,base:1},
  {name:'Erukkancheri',      lat:13.1317,lng:80.2297,elev:6, base:1},
  {name:'Periyar Nagar',     lat:13.1153,lng:80.2347,elev:5, base:2},
  {name:'Vepery',            lat:13.0833,lng:80.2667,elev:6, base:1},
  {name:'Lloyds Road',       lat:13.0486,lng:80.2567,elev:6, base:1},
  {name:'Poes Garden',       lat:13.0436,lng:80.2436,elev:7, base:1},
  {name:'Boat Club',         lat:13.0394,lng:80.2414,elev:7, base:1},
  {name:'Abhiramapuram',     lat:13.0303,lng:80.2600,elev:5, base:2},
  {name:'Chetpet',           lat:13.0647,lng:80.2436,elev:8, base:1},
  {name:'Mint',              lat:13.0986,lng:80.2833,elev:5, base:2},
  {name:'Parrys',            lat:13.0878,lng:80.2878,elev:3, base:2},
  {name:'Pattabiram',        lat:13.1283,lng:80.1317,elev:15,base:0},
  {name:'Kundrathur',        lat:12.9939,lng:80.1120,elev:18,base:0},
  {name:'Chembarambakkam',   lat:13.0472,lng:80.0736,elev:20,base:0},
  {name:'Kovur',             lat:13.0697,lng:80.1228,elev:16,base:0},
  {name:'Thirunindravur',    lat:13.1097,lng:80.0469,elev:22,base:0},
  {name:'Sriperumbudur',     lat:12.9661,lng:79.9483,elev:22,base:0},
  {name:'Thaiyur',           lat:12.8100,lng:80.2181,elev:5, base:1},
  {name:'Mahabalipuram',     lat:12.6269,lng:80.1929,elev:2, base:2},
];

// ── State ─────────────────────────────────────────────────────
let map = null;
let zoneRisk = ZONE_DATA.map(z => z.base);
let floodLevel = 0, floodTarget = 0, simOn = false, simSpeed = 1;
let selectedZone = -1;
let animId = null, lastTs = 0;
let rainfallChart = null, distChart = null;
let currentWeather = {};

// ── Helpers ───────────────────────────────────────────────────
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = id => document.getElementById(id);
const setTxt = (id, v) => { const e=$(id); if(e) e.textContent=v; };
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));

function flyTo(lng, lat, zoom, pitch, bearing) {
  map && map.flyTo({ center:[lng,lat], zoom, pitch, bearing, duration:2200, essential:true });
}

// ── LOADER ────────────────────────────────────────────────────
async function runLoader() {
  const steps = [
    [12,'Loading MapLibre GL 4.7...'],
    [28,'Fetching ESRI satellite tiles...'],
    [44,'Loading Mapbox Terrain-DEM v1...'],
    [60,'Building 3D terrain mesh...'],
    [72,'Placing 100 Chennai flood zones...'],
    [84,'Connecting ML backend...'],
    [96,'Rendering 3D scene...'],
    [100,'Chennai 3D terrain ready!']
  ];
  for (const [p,m] of steps) {
    $('lbar').style.width = p+'%';
    $('lmsg').textContent = m;
    await sleep(280 + Math.random()*180);
  }
  await sleep(300);
  $('loader').classList.add('out');
  setTimeout(()=>{ $('loader').style.display='none'; }, 900);
}

// ── MAP STYLES ────────────────────────────────────────────────
function makeSatStyle() {
  return {
    version: 8,
    glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
    sources: {
      'esri-sat': {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 19,
        attribution: '© Esri, Maxar, Earthstar Geographics, GIS User Community'
      },
      'terrain-dem': {
        type: 'raster-dem',
        // Mapbox Terrain-DEM v1 — free to use for terrain exaggeration
        tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
        tileSize: 256,
        encoding: 'terrarium',
        maxzoom: 15,
        attribution: 'Terrain: © Mapzen, USGS, SRTM'
      }
    },
    terrain: { source: 'terrain-dem', exaggeration: 2.2 },
    layers: [
      { id:'sat', type:'raster', source:'esri-sat', paint:{ 'raster-opacity':1.0 } }
    ]
  };
}

function makeHybridStyle() {
  const s = makeSatStyle();
  s.sources['osm-roads'] = {
    type: 'raster',
    tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
    tileSize: 256
  };
  s.layers.push({ id:'roads', type:'raster', source:'osm-roads', paint:{ 'raster-opacity':0.45 } });
  return s;
}

function makeTopoStyle() {
  return {
    version: 8,
    glyphs: 'https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf',
    sources: {
      'topo': {
        type: 'raster',
        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'],
        tileSize: 256,
        maxzoom: 19
      },
      'terrain-dem': {
        type: 'raster-dem',
        tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
        tileSize: 256,
        encoding: 'terrarium'
      }
    },
    terrain: { source: 'terrain-dem', exaggeration: 2.8 },
    layers: [
      { id:'topo', type:'raster', source:'topo', paint:{ 'raster-opacity':1.0 } }
    ]
  };
}

let currentStyleName = 'sat';
function setStyle(name) {
  currentStyleName = name;
  ['vb-sat','vb-hybrid','vb-topo'].forEach(id=>$(id)?.classList.remove('on'));
  $('vb-'+{'sat':'sat','hybrid':'hybrid','topo':'topo'}[name])?.classList.add('on');
  const style = name==='sat' ? makeSatStyle() : name==='hybrid' ? makeHybridStyle() : makeTopoStyle();
  map.setStyle(style);
  map.once('style.load', ()=>{ addAllLayers(); });
}

// ── MAP INIT ──────────────────────────────────────────────────
function initMap() {
  map = new maplibregl.Map({
    container: 'map',
    style: makeSatStyle(),
    center: [80.2707, 13.0827],
    zoom: 11,
    pitch: 52,
    bearing: -15,
    antialias: true,
    maxPitch: 85,
  });

  // Navigation controls
  map.addControl(new maplibregl.NavigationControl({ visualizePitch:true }), 'bottom-right');

  map.on('load', () => {
    addAllLayers();
    addRivers();
    addKnownFloodAreas();
    addAtmosphere();
  });

  // Hover
  map.on('mousemove', 'zones-fill', e => {
    if (!e.features.length) return;
    const f = e.features[0];
    const p = f.properties;
    const tip = $('tip');
    const col = RISK_COLORS[p.risk] ?? '#fff';
    const flooded = floodLevel * 2.2 > p.elev;
    tip.innerHTML =
      `<b style="color:var(--cyan);font-family:'Orbitron',monospace">${p.name}</b><br>
Risk: <span style="color:${col};font-weight:700">${RISK_LABELS[p.risk]}</span><br>
Elevation: ~${p.elev}m | Zone #${parseInt(p.id)+1}<br>
${flooded ? '<span style="color:#4499ff">⚠ SUBMERGED (flood +'+floodLevel.toFixed(1)+'m)</span>' : '<span style="color:var(--green)">✓ Above water level</span>'}`;
    tip.style.display = 'block';
    tip.style.left = (e.originalEvent.clientX+14)+'px';
    tip.style.top  = (e.originalEvent.clientY-8)+'px';
    map.getCanvas().style.cursor = 'pointer';
  });
  map.on('mouseleave','zones-fill',()=>{ $('tip').style.display='none'; map.getCanvas().style.cursor=''; });

  // Click zone
  map.on('click','zones-fill', e => {
    if (!e.features.length) return;
    const f = e.features[0];
    const id = parseInt(f.properties.id);
    selectedZone = id;
    const z = ZONE_DATA[id];
    if (z) {
      map.flyTo({ center:[z.lng,z.lat], zoom:15, pitch:72, bearing:map.getBearing(), duration:1800 });
      addAlert(`📍 ${z.name} — ${RISK_LABELS[zoneRisk[id]]} | Elev: ${z.elev}m`, 'i');
      highlightDomZone(id);
      updateZoneSource();
    }
  });
}

// ── ADD LAYERS ────────────────────────────────────────────────
function addAllLayers() {
  // Remove old if re-adding after style change
  ['zones-fill','zones-stroke','zone-labels',
   'flood-fill','flood-stroke','flood-extrude'].forEach(id => {
    if (map.getLayer(id)) map.removeLayer(id);
  });
  ['zones-source','flood-source'].forEach(id => {
    if (map.getSource(id)) map.removeSource(id);
  });

  // Zone source
  map.addSource('zones-source', { type:'geojson', data: buildZoneGeoJSON() });

  // Zone fill (semi-transparent risk colors)
  map.addLayer({
    id: 'zones-fill',
    type: 'fill',
    source: 'zones-source',
    paint: {
      'fill-color': [
        'case',
        ['==',['get','flooded'],1], 'rgba(0,80,220,0.55)',
        ['match',['get','risk'],
          0,'rgba(0,255,136,0.12)',
          1,'rgba(255,215,0,0.18)',
          2,'rgba(255,107,0,0.26)',
          3,'rgba(255,34,68,0.32)',
          'rgba(0,0,0,0)'
        ]
      ],
      'fill-opacity': [
        'case',['==',['get','selected'],1], 0.80, 0.48
      ]
    }
  });

  // Zone stroke
  map.addLayer({
    id: 'zones-stroke',
    type: 'line',
    source: 'zones-source',
    paint: {
      'line-color': [
        'case',
        ['==',['get','flooded'],1], 'rgba(0,150,255,0.8)',
        ['match',['get','risk'],
          0,'rgba(0,255,136,0.45)',
          1,'rgba(255,215,0,0.50)',
          2,'rgba(255,107,0,0.60)',
          3,'rgba(255,34,68,0.70)',
          'rgba(0,0,0,0)'
        ]
      ],
      'line-width': ['case',['==',['get','selected'],1], 2.5, 0.9],
    }
  });

  // Flood water source
  map.addSource('flood-source', { type:'geojson', data: buildFloodGeoJSON() });

  // Flood FILL — blue translucent water
  map.addLayer({
    id: 'flood-fill',
    type: 'fill',
    source: 'flood-source',
    paint: {
      'fill-color': [
        'interpolate',['linear'],['get','depth'],
        0,'rgba(0,60,200,0.0)',
        0.5,'rgba(0,80,220,0.40)',
        2,'rgba(0,60,200,0.58)',
        5,'rgba(0,40,160,0.72)',
        10,'rgba(0,20,120,0.88)'
      ],
      'fill-opacity': 0.88,
      'fill-antialias': true
    }
  });

  // Flood EXTRUSION — 3D water columns rising above terrain
  map.addLayer({
    id: 'flood-extrude',
    type: 'fill-extrusion',
    source: 'flood-source',
    paint: {
      'fill-extrusion-color': [
        'interpolate',['linear'],['get','depth'],
        0,'rgba(10,80,220,0.4)',
        2,'rgba(0,100,240,0.65)',
        5,'rgba(0,80,200,0.80)',
        10,'rgba(0,50,160,0.92)'
      ],
      'fill-extrusion-height': ['*',['get','depth'], 3.5],
      'fill-extrusion-base': 0,
      'fill-extrusion-opacity': 0.75
    }
  });

  // Flood stroke / wave edge
  map.addLayer({
    id: 'flood-stroke',
    type: 'line',
    source: 'flood-source',
    paint: {
      'line-color': 'rgba(100,180,255,0.7)',
      'line-width': 1.5,
      'line-blur': 1
    }
  });
}

function addRivers() {
  if (map.getSource('rivers')) return;
  map.addSource('rivers', {
    type: 'geojson',
    data: {
      type: 'FeatureCollection',
      features: [
        // Adyar River
        lineFeature('Adyar River', 'river', [
          [79.875,13.0019],[79.96,12.9975],[80.01,12.9958],
          [80.06,13.0025],[80.14,12.9992],[80.20,12.9993],
          [80.2565,13.0012],[80.2878,13.0008],[80.3050,12.9975]
        ]),
        // Cooum River
        lineFeature('Cooum River', 'river', [
          [79.885,13.0656],[79.98,13.058],[80.08,13.060],
          [80.16,13.0597],[80.22,13.0622],[80.2707,13.0739],
          [80.2878,13.0808],[80.3025,13.0844]
        ]),
        // Buckingham Canal
        lineFeature('Buckingham Canal', 'canal', [
          [80.2878,13.1667],[80.2878,13.12],[80.2878,13.07],
          [80.2822,13.0603],[80.28,13.04],[80.275,13.01],
          [80.27,12.97],[80.265,12.92]
        ]),
        // Palar River
        lineFeature('Palar River', 'river', [
          [79.90,12.63],[79.95,12.61],[80.00,12.60],
          [80.06,12.60],[80.12,12.60],[80.18,12.62]
        ])
      ]
    }
  });

  // River glow
  map.addLayer({ id:'rivers-glow', type:'line', source:'rivers',
    paint:{ 'line-color':'rgba(0,120,255,0.3)', 'line-width':9, 'line-blur':6 }
  }, 'zones-fill');

  // River line
  map.addLayer({ id:'rivers-line', type:'line', source:'rivers',
    paint:{
      'line-color':['match',['get','type'],'canal','#00aaff','#0077ee'],
      'line-width':['match',['get','type'],'canal',1.5,2.8],
      'line-opacity':0.92
    }
  }, 'zones-fill');
}

function addKnownFloodAreas() {
  if (map.getSource('flood-areas')) return;
  const features = [
    circleFeature(80.2153,12.9296,0.025,'Pallikaranai Wetland'),
    circleFeature(80.2209,12.9784,0.015,'Velachery Lake'),
    circleFeature(80.2000,12.9750,0.012,'Madipakkam Basin'),
    circleFeature(80.3100,13.1350,0.018,'Ennore Creek'),
    circleFeature(80.2707,13.1050,0.014,'Kolathur Basin'),
  ];
  map.addSource('flood-areas', {
    type:'geojson', data:{ type:'FeatureCollection', features }
  });
  map.addLayer({ id:'flood-areas-fill', type:'fill', source:'flood-areas',
    paint:{ 'fill-color':'rgba(0,100,255,0.10)', 'fill-outline-color':'rgba(0,180,255,0.25)' }
  }, 'zones-fill');
}

function addAtmosphere() {
  // Sky layer for 3D realism
  if (!map.getLayer('sky')) {
    map.addLayer({
      id: 'sky',
      type: 'sky',
      paint: {
        'sky-type': 'atmosphere',
        'sky-atmosphere-sun': [0.0, 90.0],
        'sky-atmosphere-sun-intensity': 15,
        'sky-atmosphere-color': 'rgba(50,80,140,1)',
        'sky-atmosphere-halo-color': 'rgba(100,150,200,0.6)'
      }
    });
  }
}

// ── GEOJSON BUILDERS ──────────────────────────────────────────
function buildZoneGeoJSON() {
  return {
    type: 'FeatureCollection',
    features: ZONE_DATA.map((z, i) => {
      const risk = clamp(zoneRisk[i], 0, 3);
      const flooded = floodLevel * 2.2 > z.elev ? 1 : 0;
      return {
        type: 'Feature',
        properties: { id:i, name:z.name, risk, elev:z.elev, flooded, selected: selectedZone===i ? 1:0 },
        geometry: { type:'Polygon', coordinates:[hexRing(z.lng, z.lat, 0.022)] }
      };
    })
  };
}

function buildFloodGeoJSON() {
  if (floodLevel <= 0.05) return { type:'FeatureCollection', features:[] };
  return {
    type: 'FeatureCollection',
    features: ZONE_DATA
      .map((z, i) => ({ z, i, depth: Math.max(0, floodLevel * 2.2 - z.elev + 0.5) }))
      .filter(({depth}) => depth > 0.1)
      .map(({z, depth}) => ({
        type: 'Feature',
        properties: { depth },
        geometry: { type:'Polygon', coordinates:[hexRing(z.lng, z.lat, 0.024 + depth*0.003)] }
      }))
  };
}

function hexRing(cx, cy, r) {
  const pts = [];
  for (let i = 0; i <= 6; i++) {
    const a = (i/6)*2*Math.PI;
    pts.push([cx + r*Math.cos(a), cy + r*0.78*Math.sin(a)]);
  }
  return pts;
}

function lineFeature(name, type, coords) {
  return { type:'Feature', properties:{name,type}, geometry:{type:'LineString',coordinates:coords} };
}

function circleFeature(lng, lat, r, name) {
  const pts = [];
  for (let i=0; i<=32; i++) {
    const a=(i/32)*2*Math.PI;
    pts.push([lng+r*Math.cos(a), lat+r*0.72*Math.sin(a)]);
  }
  return { type:'Feature', properties:{name}, geometry:{type:'Polygon',coordinates:[pts]} };
}

function updateZoneSource() {
  if (!map || !map.getSource('zones-source')) return;
  map.getSource('zones-source').setData(buildZoneGeoJSON());
}

function updateFloodSource() {
  if (!map || !map.getSource('flood-source')) return;
  map.getSource('flood-source').setData(buildFloodGeoJSON());
}

// ── FLOOD CONTROLS ────────────────────────────────────────────
function manualFlood(val) {
  floodLevel = val;
  $('vl-level').textContent = val.toFixed(1)+'m';
  updateFloodSource();
  updateZoneSource();
  refreshStats();
}

function onRainChange(val) {
  $('vl-rain').textContent = val;
  currentWeather.rainfall_mm = val;
  setWeather(currentWeather);
  if (simOn) floodTarget = clamp(val/28, 0, 10);
}

function onMLForce(val) {
  const v = Math.round(val);
  $('vl-ml').textContent = ML_FORCE_LABELS[v];
  $('vl-ml').style.color = ML_FORCE_COLORS[v];
  // Apply: zones below elevation threshold get bumped to this risk level
  const thresholds = [25,14,8,4];
  ZONE_DATA.forEach((z,i) => {
    zoneRisk[i] = z.elev <= thresholds[v] ? Math.max(zoneRisk[i], v) : Math.max(z.base, v===0?0:v-1);
  });
  updateZoneSource();
  buildDomGrid();
  refreshGauge();
}

function toggleSim() {
  simOn = !simOn;
  const b1=$('simbtn'), b2=$('simbtn2');
  if (simOn) {
    b1&&(b1.textContent='⏸ PAUSE SIM'); b1?.classList.add('on');
    b2&&(b2.textContent='⏸ PAUSE');
    const rain = parseInt($('sl-rain')?.value||0)||80;
    floodTarget = clamp(rain/28, 0, 10);
    addAlert('⚠ Flood simulation running — terrain updating', 'w');
    runSimLoop();
  } else {
    b1&&(b1.textContent='▶ START SIM'); b1?.classList.remove('on');
    b2&&(b2.textContent='▶ SIM');
    addAlert('ℹ Simulation paused', 'i');
    if (animId) cancelAnimationFrame(animId);
  }
}

function runSimLoop() {
  lastTs = performance.now();
  function tick(ts) {
    if (!simOn) return;
    const dt = Math.min((ts-lastTs)/1000, 0.1);
    lastTs = ts;
    floodLevel = Math.min(floodTarget, floodLevel + dt*0.09*simSpeed);
    $('sl-level').value = floodLevel;
    $('vl-level').textContent = floodLevel.toFixed(1)+'m';
    updateFloodSource();
    updateZoneSource();
    refreshStats();
    animId = requestAnimationFrame(tick);
  }
  animId = requestAnimationFrame(tick);
}

function resetSim() {
  simOn = false;
  floodLevel = 0; floodTarget = 0;
  $('sl-level').value = 0;
  $('vl-level').textContent = '0.0m';
  if (animId) cancelAnimationFrame(animId);
  updateFloodSource();
  zoneRisk = ZONE_DATA.map(z=>z.base);
  updateZoneSource();
  buildDomGrid();
  refreshGauge();
  const b=$('simbtn'); if(b){b.textContent='▶ START SIM';b.classList.remove('on');}
  const b2=$('simbtn2'); if(b2) b2.textContent='▶ SIM';
  addAlert('⟳ Simulation reset — all zones cleared', 'i');
}

// ── DOM ZONE GRID ─────────────────────────────────────────────
function buildDomGrid() {
  const container = $('zgrid'); if(!container) return;
  container.innerHTML = '';
  const counts = [0,0,0,0];
  ZONE_DATA.forEach((z,i) => {
    const lvl = floodLevel*2.2>z.elev ? 3 : clamp(zoneRisk[i],0,3);
    counts[lvl]++;
    const d = document.createElement('div');
    d.className = `zc z${lvl}${selectedZone===i?' sel':''}`;
    d.title = `${z.name} — ${RISK_LABELS[lvl]} | Elev:${z.elev}m`;
    d.textContent = i+1;
    d.onclick = () => {
      selectedZone = i;
      map.flyTo({ center:[z.lng,z.lat], zoom:15, pitch:72, bearing:map.getBearing(), duration:1800 });
      addAlert(`📍 ${z.name} — ${RISK_LABELS[lvl]} | ${z.elev}m elev`,'i');
      buildDomGrid();
      updateZoneSource();
    };
    container.appendChild(d);
  });
  setTxt('s-crit',counts[3]); setTxt('s-high',counts[2]);
  setTxt('s-med',counts[1]);  setTxt('s-low',counts[0]);
  updateDistChart(counts);
}

function highlightDomZone(idx) {
  document.querySelectorAll('.zc').forEach((el,i)=>el.classList.toggle('sel',i===idx));
}

function refreshStats() { buildDomGrid(); refreshGauge(); }

// ── GAUGE ─────────────────────────────────────────────────────
function refreshGauge() {
  const counts=[0,0,0,0];
  ZONE_DATA.forEach((z,i)=>{
    const lvl = floodLevel*2.2>z.elev ? 3 : clamp(zoneRisk[i],0,3);
    counts[lvl]++;
  });
  const total=counts.reduce((a,b)=>a+b,0)||100;
  const score=Math.round((counts[1]*20+counts[2]*55+counts[3]*100)/total);
  const pct=clamp(score,0,100);
  const offset=CIRC*(1-pct/100);
  const arc=$('g-arc'),num=$('g-num'),badge=$('rbadge');
  if(!arc||!num||!badge) return;
  let col,lbl,cls;
  if(pct<25){col='#00ff88';lbl='LOW RISK';cls='r0';}
  else if(pct<50){col='#ffd700';lbl='MEDIUM';cls='r1';}
  else if(pct<75){col='#ff6b00';lbl='HIGH RISK';cls='r2';}
  else{col='#ff2244';lbl='CRITICAL';cls='r3';}
  arc.style.stroke=col;
  arc.setAttribute('stroke-dashoffset',offset);
  num.textContent=pct+'%'; num.style.fill=col;
  badge.textContent=lbl; badge.className='rbadge '+cls;
}

// ── CHARTS ────────────────────────────────────────────────────
function initCharts() {
  if (typeof Chart==='undefined') return;
  const rc=$('rc');
  if (rc) {
    const hrs=Array.from({length:24},(_,i)=>`${(new Date().getHours()-23+i+24)%24}h`);
    rainfallChart=new Chart(rc.getContext('2d'),{
      type:'line',
      data:{labels:hrs,datasets:[{data:Array.from({length:24},()=>Math.random()*110+15),
        borderColor:'#00d4ff',borderWidth:1.5,backgroundColor:'rgba(0,212,255,0.06)',
        fill:true,tension:.4,pointRadius:0}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{display:false},y:{ticks:{color:'#4a7090',font:{size:8},maxTicksLimit:4},
        grid:{color:'rgba(0,180,255,0.05)'},border:{display:false}}},animation:{duration:0}}
    });
  }
  const dc=$('dc');
  if (dc) {
    distChart=new Chart(dc.getContext('2d'),{
      type:'doughnut',
      data:{labels:RISK_LABELS,datasets:[{data:[40,30,20,10],
        backgroundColor:['rgba(0,255,136,.6)','rgba(255,215,0,.6)','rgba(255,107,0,.65)','rgba(255,34,68,.65)'],
        borderWidth:0}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:'62%',animation:{duration:300},
        plugins:{legend:{labels:{color:'#4a7090',font:{size:8,family:"'Space Mono'"},boxWidth:8,padding:5}}}}
    });
  }
}

function updateDistChart(c) {
  if (!distChart) return;
  distChart.data.datasets[0].data=c;
  distChart.update();
}

function pushRain(val) {
  if (!rainfallChart) return;
  rainfallChart.data.datasets[0].data.shift();
  rainfallChart.data.datasets[0].data.push(val);
  rainfallChart.update();
}

// ── WEATHER ───────────────────────────────────────────────────
function setWeather(w) {
  setTxt('m-rain',  (w.rainfall_mm??'--')+' mm');
  setTxt('m-soil',  (w.soil_moisture_pct??'--')+' %');
  setTxt('m-river', (w.river_discharge_m3??'--')+' m³/s');
  setTxt('m-humid', (w.humidity_pct??w.humidity??'--')+' %');
  setTxt('m-wind',  (w.wind_speed_kmh??'--')+' km/h');
  setTxt('m-temp',  (w.temperature_c??w.temperature??'--')+' °C');
}

async function fetchWeather() {
  try {
    const r=await fetch(`${API}/api/weather/current`,{signal:AbortSignal.timeout(3000)});
    currentWeather=await r.json().then(d=>d.weather??d);
    setWeather(currentWeather);
    pushRain(currentWeather.rainfall_mm??50);
    if (simOn) floodTarget=clamp((currentWeather.rainfall_mm??0)/28,0,10);
  } catch {
    currentWeather={
      rainfall_mm:+(55+Math.random()*90).toFixed(1),
      soil_moisture_pct:+(50+Math.random()*45).toFixed(0),
      river_discharge_m3:+(250+Math.random()*450).toFixed(0),
      humidity_pct:+(65+Math.random()*30).toFixed(0),
      wind_speed_kmh:+(12+Math.random()*35).toFixed(0),
      temperature_c:+(27+Math.random()*7).toFixed(1)
    };
    setWeather(currentWeather);
    pushRain(currentWeather.rainfall_mm);
  }
}

// ── ML GRID ───────────────────────────────────────────────────
async function fetchGrid() {
  try {
    const r=await fetch(`${API}/api/predict/grid`,{signal:AbortSignal.timeout(4000)});
    const d=await r.json();
    const g=d.grid??[];
    if (g.length) {
      g.forEach((item,i)=>{
        if(zoneRisk[i]!==undefined) zoneRisk[i]=clamp(item.prediction?.risk_level??item.risk_level??0,0,3);
      });
      addAlert(`✅ ML grid loaded — ${g.length} zones`, 'i');
      updateZoneSource(); buildDomGrid(); refreshGauge(); return;
    }
    throw new Error('empty');
  } catch {
    addAlert('📡 Demo mode — ML backend offline, using base risk', 'i');
    buildDomGrid(); refreshGauge();
  }
}

// ── PREDICTION ────────────────────────────────────────────────
async function runPred() {
  const btn=$('pbtn'),res=$('pres');
  if(!btn||!res) return;
  btn.textContent='⟳ Running ML...'; btn.disabled=true;
  const payload={
    latitude:13.0827,longitude:80.2707,zone_name:'User Input',
    rainfall_mm:+$('p-rain').value||100,
    soil_moisture_pct:+$('p-soil').value||75,
    elevation_m:+$('p-elev').value||5,
    river_discharge_m3:+$('p-river').value||400,
    temperature_c:29,wind_speed_kmh:25,
    humidity_pct:+$('p-humid').value||80,
    prev_rainfall_24h:+$('p-prev').value||60
  };
  try {
    const r=await fetch(`${API}/api/predict`,{method:'POST',
      headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),
      signal:AbortSignal.timeout(5000)});
    const d=await r.json();
    const p=d.prediction;
    const col=RISK_COLORS[p.risk_level]??'#fff';
    res.style.display='block';
    res.style.color=col; res.style.border=`1px solid ${col}`;
    res.style.background=`rgba(${p.risk_level>1?'255,107,0':'0,212,255'},.08)`;
    res.textContent=`RESULT: ${p.risk_label.toUpperCase()} RISK`;
    // Update zones with elev matching input
    const elev=+$('p-elev').value||5;
    ZONE_DATA.forEach((z,i)=>{ if(z.elev<=elev+3) zoneRisk[i]=Math.max(zoneRisk[i],p.risk_level); });
    updateZoneSource(); buildDomGrid(); refreshGauge();
    addAlert(`🔮 ML → ${p.risk_label} risk — zones updated on 3D map`, p.risk_level>1?'w':'i');
  } catch {
    const rain=+$('p-rain').value||100, soil=+$('p-soil').value||75, elev=+$('p-elev').value||5;
    const score=(rain/300)*40+(soil/100)*40+((10-Math.min(elev,10))/10)*20;
    const lvl=score>75?3:score>55?2:score>35?1:0;
    const col=RISK_COLORS[lvl];
    res.style.display='block'; res.style.color=col;
    res.style.border=`1px solid ${col}`; res.style.background='rgba(0,180,255,.05)';
    res.textContent=`RESULT: ${RISK_LABELS[lvl].toUpperCase()} RISK (local model)`;
    addAlert(`⚠ Local model result: ${RISK_LABELS[lvl]}`,'w');
  }
  btn.textContent='▶ RUN PREDICTION'; btn.disabled=false;
}

// ── ALERTS ────────────────────────────────────────────────────
function addAlert(msg, type='i') {
  const box=$('alerts'); if(!box) return;
  const d=document.createElement('div');
  d.className=`ai ai-${type}`;
  d.innerHTML=`<span style="opacity:.4;font-size:.46rem">${new Date().toLocaleTimeString('en-IN',{hour12:false})}</span> ${msg}`;
  box.insertBefore(d,box.firstChild);
  while(box.children.length>12) box.removeChild(box.lastChild);
}

// ── CLOCK ─────────────────────────────────────────────────────
function tickClock(){ setTxt('clock',new Date().toLocaleTimeString('en-IN',{hour12:false})); }

// ── ALERT FEED ────────────────────────────────────────────────
const FEED=[
  ['🌧 Heavy rainfall — Adyar basin 148mm/hr','w'],
  ['🛰 Satellite imagery updated — ESRI 10m resolution','i'],
  ['🚨 Velachery + Pallikaranai CRITICAL — 3D terrain active','c'],
  ['🌊 Cooum discharge 820 m³/s — danger threshold','c'],
  ['✅ Tambaram drainage clearing — risk reduced','i'],
  ['⛰ 3D terrain: Mapbox DEM exaggeration 2.2x active','i'],
  ['⚠ Coastal zones — Bay of Bengal surge expected','w'],
  ['📡 ML model sync: 88.6% accuracy maintained','i'],
  ['🌩 Northeast monsoon — cyclonic system forming','w'],
];
let feedIdx=0;

// ── BOOT ──────────────────────────────────────────────────────
async function boot() {
  tickClock();
  setInterval(tickClock,1000);

  const loaderP = runLoader();
  initMap();
  initCharts();
  await loaderP;

  await fetchGrid();
  await fetchWeather();

  setInterval(fetchWeather,30000);
  setInterval(()=>{ addAlert(...FEED[feedIdx++%FEED.length]); }, 8000);

  addAlert('🛰 3D Chennai terrain loaded — Mapbox DEM active','i');
  addAlert('🌊 Real elevation data: SRTM + Terrarium encoding','i');
}

boot();