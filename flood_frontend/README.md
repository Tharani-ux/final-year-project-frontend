# 🌊 FloodSense 3D — UPGRADED Frontend
## Real Satellite Terrain + ML-Driven Flood Simulation

---

## What Changed (Major Upgrade)

### Before → After
| Feature | Before | After |
|---|---|---|
| Terrain | Three.js procedural grey mesh | **Real ESRI satellite imagery** of Chennai |
| Flood sim | Basic water mesh rise | **MapLibre GL vector layers** per-zone |
| Controls | Only start/pause | **Full sliders**: level, speed, rain, ML override |
| Zones | Random colours | **Real Chennai areas** (Velachery, Adyar, etc.) |
| Rivers | None | **Adyar, Cooum, Buckingham Canal** polylines |
| Low areas | None | **Pallikaranai wetland, lakes** highlighted |
| ML integration | Demo only | **Zone colours update from ML predictions** |

---

## How to Run

```bash
cd flood_frontend
python3 -m http.server 3000
# Open: http://localhost:3000
```

Make sure backend is running for live ML:
```bash
cd flood_backend && python3 run.py
```

---

## New Controls

### Flood Simulation Panel (Right Side)
| Control | What it does |
|---|---|
| **Flood Level** slider | Directly set water level (0–10m) — zones flood based on real elevation |
| **Rise Speed** | How fast water rises during simulation (0.1x – 5x) |
| **Rain Intensity** | Sets rainfall mm — drives flood target automatically |
| **ML Override** | Force all zones to a risk level (overrides ML predictions) |
| **Start/Pause** | Runs animated flood rise driven by rain + speed |
| **Reset** | Clears all flood water |

### Map View Modes
- **Satellite** — ESRI World Imagery (real Chennai satellite photos)
- **Streets** — OpenStreetMap roads/labels
- **Terrain** — ESRI topographic map

### Interactions
- Click any zone → flies camera to it, shows elevation + risk
- Hover → tooltip with name, risk, elevation, flood status
- Zone grid (bottom) → click any cell to zoom to that area

---

## Real Chennai Data

### 100 Named Zones
Actual Chennai localities with real coordinates and approximate elevations:
- Coastal low-lying (0–5m): Marina Beach, Foreshore Estate, Ennore, Neelankarai
- Flood-prone (3–8m): Velachery, Pallikaranai, Adyar, Sholinganallur, T.Nagar
- Mid elevation (8–15m): Guindy, Kodambakkam, Anna Nagar, Egmore
- High ground (15m+): Mogappair, Ambattur, Porur, Chembarambakkam

### Rivers
- **Adyar River** — full course from western suburbs to Bay of Bengal
- **Cooum River** — complete route through city
- **Buckingham Canal** — north-south coastal waterway

### Known Flood Areas
- Pallikaranai Wetland (historically 3m under in 2015 floods)
- Velachery Lake basin
- Madipakkam low-lying area
- Ennore Creek

---

## ML Integration

When backend is live (`http://localhost:5000`):
1. `/api/predict/grid` → fetches 100-zone risk levels → colours map
2. Manual prediction → updates matching elevation zones on map
3. Weather data → auto-adjusts flood simulation target

When offline → local elevation-based risk model runs in browser.
