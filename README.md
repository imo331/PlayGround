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

- **Desktop:** `W` / `↑` gas, `S` / `↓` brake & reverse, `A` `D` / `←` `→` steer, `Space` handbrake drift, `R` reset to road, `M` map, `Esc` pause.
- **Touch / mouse:** on-screen gas, brake, drift and steering — choose **steering wheel** (drag to turn) or **arrow buttons** on the title screen or in **Settings**.
- **Settings:** steering style, paint colour, quality toggle, sound and progress reset all persist in `localStorage`.

### Features

- Procedural three.js city: textured roads and intersections, sidewalks, storefronts, facade-lit towers, hills, beach, animated ocean and a sunset sky.
- Hero and traffic vehicles built from three.js primitives, with steering/rolling wheels, brake lights, tyre smoke and procedural engine, tyre, drift and impact audio.
- Arcade physics with drifting, handbrake slides, AI traffic, collisions and tow-truck reset.
- Live minimap, full city map, landmark discovery scoring, drift multiplier banking and a completion bonus for finding all 12 icons.
- Responsive HUD and touch layout for desktop, portrait and landscape mobile.
