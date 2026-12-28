# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/imo331/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/imo331/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/imo331/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/imo331/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/imo331/PlayGround).
- 🛠️ [Check build runs](https://github.com/imo331/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/imo331/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/imo331).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

## Sunset Drive — Los Angeles Open World

A stylized open-world driving game set across Los Angeles at golden hour. Cruise from Santa Monica Pier through Venice, Beverly Hills, Hollywood and Downtown LA, drifting for style points and collecting all 12 landmark icons along the way.

### Play

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production bundle in dist/
```

### Controls

- **Desktop:** `W` / `↑` gas, `S` / `↓` brake & reverse, `A` `D` / `←` `→` steer, `Space` handbrake drift, `R` reset to road, `M` map, `B` dealership (`E` when parked outside Sunset Motors), `Esc` pause.
- **Touch / mouse:** on-screen gas, brake, drift and steering — choose **steering wheel** (drag to turn) or **arrow buttons** on the title screen or in **Settings**.
- **Settings:** steering style, paint colour, quality toggle, sound and progress reset all persist in `localStorage`.

### Features

- Procedural three.js city: textured roads and intersections, sidewalks, storefronts, facade-lit towers, LA landmarks and districts, hills, beach, animated ocean, a sunset sky, plus an outer freeway ring with interchanges and barriers.
- Outdoor freeway traffic alongside city traffic: supercars, sports cars, luxury sedans, classics, SUVs, vans, pickups, taxis, auto-rickshaws, buses, big rigs, police, fire engines and ambulances.
- **Sunset Motors** dealership on Santa Monica Blvd: buy vehicles with your score, browse by category, switch between owned rides, paint them, and drive with per-vehicle speed, acceleration and collision tuning.
- Instanced animated pedestrians on sidewalks, Venice and Santa Monica beaches, the pier and Pacific Park, with walk cycles, idle sightseeing and a hop out of the way when you charge past.
- Hero and traffic vehicles built from three.js primitives, with steering/rolling wheels, brake lights, sirens, tyre smoke and procedural engine, tyre, drift and impact audio.
- Arcade physics with drifting, handbrake slides, AI traffic, collisions and tow-truck reset.
- Live minimap, full city map, landmark discovery scoring, drift multiplier banking and a completion bonus for finding all 12 icons.
- Responsive HUD and touch layout for desktop, portrait and landscape mobile.
