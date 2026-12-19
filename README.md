# elbe/ui

[elbe/ui](https://elbe-ui.dev/) is a collection of Angular UI components and blocks built with [Tailwind CSS](https://tailwindcss.com/) and [spartan/ui](https://spartan.ng/).

## Components

- Address Autocomplete - built on [spartan/ui Autocomplete](https://spartan.ng/components/autocomplete) and [MapTiler](https://www.maptiler.com/)
- Drawer - built on [ui-sdk](https://ui-sdk.dev/docs/angular/components/drawer)
- File Upload - built on [Angular Primitives](https://angularprimitives.com/)
- Gallery - built on [photoswipe](https://photoswipe.com/)
- Map Control - built on [ngx-maplibre-gl](https://github.com/maplibre/ngx-maplibre-gl)
- Markdown - built on [TanStack Markdown](https://tanstack.com/markdown)

## Maps

Angular map components built on [MapLibre](https://maplibre.org/), forked from [ngx-maplibre-gl](https://github.com/maplibre/ngx-maplibre-gl):

- [Map](https://elbe-ui.dev/maps) - map component, service and types
- [Marker](https://elbe-ui.dev/maps/marker) - anchor HTML content to a position on the map
- [Popup](https://elbe-ui.dev/maps/popup) - overlays anchored to a position, feature or marker
- [Controls](https://elbe-ui.dev/maps/control) - custom and native MapLibre controls
- [Source](https://elbe-ui.dev/maps/source) - GeoJSON, vector, raster and other map sources
- [Image](https://elbe-ui.dev/maps/image) - register images for icons, symbols and patterns

## Blocks

Ready-to-use building blocks composed from elbe/ui and spartan/ui components:

- [Sidebar Nested](https://elbe-ui.dev/blocks#sidebar-nested) - nested sidebar with a non-collapsible icon rail
- [Sidebar Drawer](https://elbe-ui.dev/blocks#sidebar-drawer) - sidebar that becomes a drawer on mobile
- [Map Marker Drawer](https://elbe-ui.dev/blocks#map-marker-drawer) - map markers that open a side sheet on desktop and a three-stop drawer on mobile
- [Gallery + Carousel](https://elbe-ui.dev/components/gallery#gallery-carousel-preview)
- [Map Control](https://elbe-ui.dev/components/map-controls#map-control)

## Tools

Utilities that power elbe/ui:

- [SEO](https://elbe-ui.dev/tools/seo) - route-driven title templating, meta tags, Open Graph/Twitter cards, and canonical URLs built on Angular's `TitleStrategy`.
- [Theme](https://elbe-ui.dev/tools/theme) - light and dark themes with system preference detection, cross-tab and iframe sync, pluggable storage, and a configurable dark class.
- [Storage](https://elbe-ui.dev/tools/storage) - zero-dependency adapters and reactive signals for `localStorage`, `sessionStorage`, and cookies, SSR-safe and synced across tabs and iframes.
- [Media Query](https://elbe-ui.dev/tools/media-query) - track a CSS media query as a signal, SSR-safe and cleaned up automatically.
