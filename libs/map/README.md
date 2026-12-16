# @elbe-ui/map

Angular components for building maps with [MapLibre](https://maplibre.org), forked from
[`ngx-maplibre-gl`](https://github.com/maplibre/ngx-maplibre-gl). Requires `maplibre-gl` as a peer dependency.

## Entry points

| Import                        | Exports                                                                                                                                             |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@elbe-ui/map`                | `MglMap`, `MglMapService`, map types, `ContentStyle`                                                                                                |
| `@elbe-ui/map/marker`         | `MglMarker`, `provideMglMarkerConfig`, `MglMarkerConfig`                                                                                            |
| `@elbe-ui/map/marker-cluster` | `MglMarkerCluster`, `MglMarkerClusterOptions`, `MglPointTemplate`, `MglClusterPointTemplate`                                                        |
| `@elbe-ui/map/popup`          | `MglPopup`, `provideMglPopupConfig`, `MglPopupConfig`                                                                                               |
| `@elbe-ui/map/control`        | `MglControl` + `[mglNavigation]`, `[mglFullscreen]`, `[mglGeolocate]`, `[mglGlobe]`, `[mglScale]`, `[mglAttribution]`, `[mglTerrain]` directives    |
| `@elbe-ui/map/layer`          | `MglLayer`                                                                                                                                          |
| `@elbe-ui/map/image`          | `MglImage`, `svgToImage`, `svgToDataUrl`                                                                                                            |
| `@elbe-ui/map/source`         | `MglGeoJSONSource`, `MglFeature`, `MglVectorSource`, `MglRasterSource`, `MglRasterDemSource`, `MglImageSource`, `MglCanvasSource`, `MglVideoSource` |

## Installation

```bash
npm install maplibre-gl
```

MapLibre GL JS v6 uses a web worker. Serve `maplibre-gl-worker.mjs` and `maplibre-gl-shared.mjs` by
adding them to your project's assets (the map loads `maplibre-gl-worker.mjs` relative to the app base
URL):

```json
"assets": [
  {
    "glob": "maplibre-gl-worker.mjs",
    "input": "node_modules/maplibre-gl/dist",
    "output": "/"
  },
  {
    "glob": "maplibre-gl-shared.mjs",
    "input": "node_modules/maplibre-gl/dist",
    "output": "/"
  }
]
```

## Styles

MapLibre's stylesheet is generated into feature and purpose specific files from
`maplibre-gl/dist/maplibre-gl.css`. Features are `core`, `controls`, `attribution`,
`popups`, `markers` and `geolocation`. Each feature is split into `-layout.css`
(positioning, sizing, interaction, motion) and `-theme.css` (colors, backgrounds, borders,
spacing, typography, shadows). Embedded SVG icons live in `maplibre-icons-<type>.css`
files (`navigation`, `fullscreen`, `globe`, `terrain`, `geolocate`, `attribution`, `logo`)
so unused control or logo artwork can be left out.

| File                                                          | Contents                                                    |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| `styles/index.css`                                            | all files, equivalent to `maplibre-gl/dist/maplibre-gl.css` |
| `styles/layout.css` / `styles/theme.css` / `styles/icons.css` | all features by concern                                     |
| `styles/maplibre/<feature>.css`                               | one feature: layout, theme and its icons                    |
| `styles/maplibre/<feature>-layout.css`                        | one feature, layout only                                    |
| `styles/maplibre/<feature>-theme.css`                         | one feature, theme only                                     |
| `styles/maplibre/<feature>-icons.css`                         | all icon groups for a feature                               |
| `styles/maplibre/maplibre-icons-<type>.css`                   | one icon group                                              |

Regenerate with `pnpm maplibre:css`. Import everything with:

```css
@import '@elbe-ui/map/styles/index.css' layer(components);
```

Or import only the features you use:

```css
@import '@elbe-ui/map/styles/maplibre/maplibre-core.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-markers.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-popups.css' layer(components);
```

Each combined feature file imports its layout before its theme. To keep MapLibre's layout
and provide your own theme, import the `-layout.css` files and your theme. Only import icon
files for controls you actually render:

```css
@import '@elbe-ui/map/styles/maplibre/maplibre-core-layout.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-controls-layout.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-controls-theme.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-icons-navigation.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-popups-layout.css' layer(components);
@import './map-theme.css' layer(components);
```

If importing layout and theme separately, import layout first so the cascade matches
MapLibre's stylesheet.

## Usage

```ts
import { MglMap } from '@elbe-ui/map';
import { MglMarker, provideMglMarkerConfig } from '@elbe-ui/map/marker';
import { MglMarkerCluster } from '@elbe-ui/map/marker-cluster';
import { MglPopup } from '@elbe-ui/map/popup';
import { MglControl } from '@elbe-ui/map/control';
import { MglImage } from '@elbe-ui/map/image';
import { MglLayer } from '@elbe-ui/map/layer';
import { MglGeoJSONSource } from '@elbe-ui/map/source';
```

`MglMap`, `MglMarker` and `MglPopup` are components. `mgl-map` renders its own container, so the element must be sized. Content placed inside it is instantiated but intentionally **not projected into the DOM** — MapLibre attaches markers, popups and controls once the map is ready:

```html
<mgl-map class="size-full" [mapStyle]="style" [center]="[9.99, 53.55]" [zoom]="12">
  <mgl-marker [lngLat]="[9.99, 53.55]" #marker>Hamburg</mgl-marker>
  <mgl-popup [marker]="marker">Hello from the popup</mgl-popup>

  <mgl-control position="bottom-left">MapTiler</mgl-control>
  <mgl-control mglNavigation position="top-right"></mgl-control>
</mgl-map>
```

Markers and popups render dedicated inner elements for MapLibre. Style their content with the
`contentStyle` input, or set defaults with `provideMglMarkerConfig`/`provideMglPopupConfig`. The
marker `className` and popup `className` inputs target MapLibre's own marker/popup containers.
Directives declared inside `mgl-map` can inject `MglMapService` to reach the `maplibre-gl` map
instance (`mapCreated$` emits once it is ready, and `mapInstance` exposes it).

## Building

```bash
ng build map
```

The build artifacts are placed in `dist/map` as a single package with the entry points above.
