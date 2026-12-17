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

MapLibre's stylesheet is generated into three purpose-specific files from
`maplibre-gl/dist/maplibre-gl.css`:

| File                         | Contents                                                        |
| ---------------------------- | --------------------------------------------------------------- |
| `styles/maplibre-layout.css` | positioning, sizing, interaction and motion                     |
| `styles/maplibre-theme.css`  | colors, backgrounds, borders, spacing, typography and shadows   |
| `styles/maplibre-icons.css`  | embedded SVG icons for the native controls used by the docs app |

The generated icon file only includes the navigation and attribution icons used by
elbe/ui; unused native control icons and the optional MapLibre logo are omitted to keep
the stylesheet small. Use `maplibre-gl/dist/maplibre-gl.css` if you need the complete
stylesheet.

Regenerate with `pnpm maplibre:css`. Import the split styles with:

```css
@import '@elbe-ui/map/styles/maplibre-layout.css' layer(components);
@import '@elbe-ui/map/styles/maplibre-theme.css' layer(components);
@import '@elbe-ui/map/styles/maplibre-icons.css' layer(components);
```

Or import only the layout and provide your own theme:

```css
@import '@elbe-ui/map/styles/maplibre-layout.css' layer(components);
@import './map-theme.css' layer(components);
```

## Usage

```ts
import { MglMap } from '@elbe-ui/map';
import { MglControl } from '@elbe-ui/map/control';
import { MglImage } from '@elbe-ui/map/image';
import { MglLayer } from '@elbe-ui/map/layer';
import { MglMarker, provideMglMarkerConfig } from '@elbe-ui/map/marker';
import { MglMarkerCluster } from '@elbe-ui/map/marker-cluster';
import { MglPopup } from '@elbe-ui/map/popup';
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
