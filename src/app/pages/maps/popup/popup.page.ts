import { Component } from '@angular/core';
import { ElbHighlightImports } from '@elbe/ui/highlight';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../../config';
import { H2 } from '../../../ui/heading';
import { Preview } from '../../../ui/preview';
import { PopupPreview } from './popup.preview';

@Component({
  selector: 'elb-popup-page',
  imports: [NgIcon, H2, HlmButtonImports, ElbHighlightImports, Preview, PopupPreview],
  providers: [provideIcons({ simpleGithub })],
  template: `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <h1 class="text-3xl font-semibold">Popup</h1>
        <a
          hlmBtn
          variant="outline"
          size="sm"
          href="${config.github}/tree/main/libs/map/popup/src/lib"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in
          <ng-icon name="simpleGithub" />
        </a>
      </div>
      <p class="text-muted-foreground">
        Show a small overlay anchored to a position, feature or marker on the map.
      </p>
    </div>

    <div elbPreview>
      <elb-popup-preview />
    </div>

    <elb-h2 id="usage"> Usage </elb-h2>
    <div class="typeset mt-2">
      <p>
        <code>MglPopup</code> is a component (<code>mgl-popup</code>) that renders a dedicated
        content element for MapLibre. It must be anchored by exactly one of <code>lngLat</code>,
        <code>feature</code> or <code>marker</code>.
      </p>
      <elb-code-block [code]="usageSnippet" lang="html" />
    </div>

    <elb-h2 id="anchoring"> Anchoring </elb-h2>
    <div class="typeset mt-2">
      <ul class="list-disc">
        <li><code>lngLat</code> — a fixed position on the map.</li>
        <li><code>feature</code> — a GeoJSON point (its coordinates are used).</li>
        <li>
          <code>marker</code> — an <code>MglMarker</code> template reference (<code>#marker</code>).
        </li>
      </ul>
      <p>
        Pass <code>[closeButton]="false"</code>, <code>[closeOnClick]="false"</code> or
        <code>[closeOnMove]="false"</code> to change the default close behaviour.
      </p>
    </div>

    <elb-h2 id="styling"> Styling </elb-h2>
    <div class="typeset mt-2">
      <p>
        The popup content is an inner element. Style it with <code>contentStyle</code>, or wrap the
        content in your own element and style that:
      </p>
      <elb-code-block [code]="stylingContentSnippet" lang="html" />
      <p>
        MapLibre wraps that content in its own <code>.maplibregl-popup-content</code> box and
        <code>.maplibregl-popup-tip</code> arrow. Those aren't descendants of the content element,
        so target them with the <code>className</code> input (or a config default), which lands on
        the <code>.maplibregl-popup</code> container:
      </p>
      <elb-code-block [code]="stylingClassNameSnippet" lang="ts" wrap />
      <p>
        The example uses two Tailwind custom variants (defined once in your global stylesheet) so
        the utilities reach MapLibre's elements:
      </p>
      <elb-code-block [code]="customVariantsSnippet" lang="css" />
      <p>
        To avoid overriding MapLibre's defaults altogether, import only the
        <code>layout.css</code> files for the features you use and style them in your own theme:
      </p>
      <elb-code-block [code]="splitStylesSnippet" lang="css" />
    </div>

    <elb-h2 id="configuration"> Configuration </elb-h2>
    <div class="typeset mt-2">
      <p>
        <code>provideMglPopupConfig</code> sets defaults (close button, offset, class name, content
        styles, …) for every <code>mgl-popup</code> within its injector scope. Per-popup inputs
        still win.
      </p>
      <elb-code-block [code]="configSnippet" lang="ts" />
    </div>
  `,
})
export class PopupPage {
  usageSnippet = `<mgl-map [mapStyle]="style" [center]="center" [zoom]="12">
  <mgl-marker [lngLat]="center" #marker>Hamburg</mgl-marker>

  <mgl-popup [marker]="marker">
    <div class="flex flex-col gap-1 p-4">
      <p class="text-sm font-medium">Hello from Hamburg 👋</p>
    </div>
  </mgl-popup>
</mgl-map>`;

  stylingContentSnippet = `<mgl-popup [marker]="marker">
  <div class="flex flex-col gap-1 p-4">
    <p class="text-sm font-medium">Hello from Hamburg</p>
    <p class="text-muted-foreground text-xs">Anchored to the marker.</p>
  </div>
</mgl-popup>`;

  stylingClassNameSnippet = `@Component({
  // …
  providers: [
    provideMglPopupConfig({
      maxWidth: 'none',
      className:
        'popup-tip:invisible popup-content:bg-popover popup-content:rounded-xl popup-content:overflow-hidden popup-content:p-0 popup-content:shadow popup-content:ring-1 popup-content:ring-gray-950/5',
    }),
  ],
})`;

  customVariantsSnippet = `/* styles.css */
@custom-variant popup-content (& .maplibregl-popup-content);
@custom-variant popup-tip (& .maplibregl-popup-tip);`;

  splitStylesSnippet = `/* styles.css */
@import '@elbe-ui/map/styles/maplibre/maplibre-core-layout.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-markers-layout.css' layer(components);
@import '@elbe-ui/map/styles/maplibre/maplibre-popups-layout.css' layer(components);
@import './map-theme.css' layer(components);`;

  configSnippet = `// app.config.ts or a component's providers
providers: [
  provideMglPopupConfig({
    closeButton: false,
    offset: 16,
    contentStyle: { padding: '1rem' },
  }),
];
`;
}
