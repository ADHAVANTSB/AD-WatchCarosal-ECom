# ADHAVAN — The Watch Gallery

A cinematic, scroll-driven smartwatch gallery built by **Adhavan T S B**.

**[Live site](https://adhavantsb.github.io/AD-WatchCarosal-ECom/)** · **[Repository](https://github.com/ADHAVANTSB/AD-WatchCarosal-ECom)**

![ADHAVAN watch gallery](docs/preview.png)

## The experience

Five watches, five dial worlds, one continuous scroll. The page locks you into a
dark gallery and moves a fully procedural 3D timepiece across the frame as the
collection changes colour, position and character.

- Scroll-linked 3D choreography with a smoothed, lerped camera of motion.
- Every watch, strap, bezel, crown and dial is generated in the browser — no
  model files, no external image assets.
- Five live dial faces: a minimal luxury face, activity rings, Roman numerals,
  a tactical HUD and a noir split-time display.
- Animated colour system that recolours the watch, the room, the halo and the
  page surround together.
- Men's and women's collection framing, a searchable product index, a working
  demo cart and a set of editorial info panels.
- Responsive from a 390 px phone to a wide desktop, with reduced-motion support.
- Local currency display with a USD fallback when the exchange service is
  unavailable.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 6 |
| 3D | Three.js, React Three Fiber, Drei, postprocessing |
| Motion | GSAP ScrollTrigger + Lenis |
| Icons | Lucide |
| Styling | Hand-authored CSS |

## Run locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

Production check:

```bash
npm run build
npm run preview
```

`npm run build` runs a strict TypeScript check before Vite creates `dist/`.

## Deployment

The only deployment target is GitHub Pages. Pushing to `main` triggers
`.github/workflows/deploy.yml`, which installs, type-checks, builds and publishes
`dist/` with the permissions of the repository's own `GITHUB_TOKEN`. No Vercel
configuration, account or token is used.

The Vite base path is `/AD-WatchCarosal-ECom/` for production and `/` for local
development. For a fork with a different repository name, set
`VITE_BASE_PATH=/your-repository-name/` when building.

GitHub Pages serves static files only. The cart, account flow and checkout
preview are intentionally local demos: there is no backend, database, payment
provider or authentication service. No personal data leaves the browser.

## Project map

```text
src/
  App.tsx                  scroll engine, overlay state, navigation
  components/
    Chrome.tsx             frame, header, stepper, slides, footer
    WatchStage.tsx         WebGL canvas and lighting
    WatchModel.tsx         procedural watch and halo
    MenuDrawer.tsx         collection menu
    CartDrawer.tsx         local demo cart
    SearchDialog.tsx       product search
    AccountPanel.tsx       local demo account
    InfoSheet.tsx          editorial panels
    BootScreen.tsx         first-load screen
  lib/
    data.ts                collection and product information
    face.ts                procedural dial renderer
    textures.ts            metal, strap and screen textures
    watchState.ts          shared scene state
    pricing.ts             currency display
    useCart.ts             cart and responsive hooks
  styles.css
public/
.github/workflows/deploy.yml
```

## Attribution

This is an original implementation. The visual experience was studied from the
public **VeloriQ** showcase by Harry Koena Mofoka; no source code, artwork or
asset from that project is included here. VeloriQ is a separate project and is
not affiliated with ADHAVAN.

The smartwatch geometry and all five dials are generated procedurally in this
repository. The brand identity, interface implementation and procedural models
are original to this project. The collection is a demonstration inspired by the
public VeloriQ showcase; no source code, model files, images or other design
assets from that project are included.

## Licence

The source in this repository is released under the [MIT License](LICENSE).
The ADHAVAN name and original visual design are © 2026 Adhavan T S B.
Third-party libraries remain under their respective licences.
