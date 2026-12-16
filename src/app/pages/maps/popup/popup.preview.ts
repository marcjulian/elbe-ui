import { Component } from '@angular/core';
import { MglMap } from '@elbe-ui/map';
import { MglMarker } from '@elbe-ui/map/marker';
import { MglPopup, provideMglPopupConfig } from '@elbe-ui/map/popup';
import { injectMapStyle } from '../../../map-style';

@Component({
  selector: 'elb-popup-preview',
  imports: [MglMap, MglMarker, MglPopup],
  providers: [
    provideMglPopupConfig({
      closeButton: false,
      offset: 16,
      maxWidth: 'none',
      className:
        'popup-tip:invisible popup-content:bg-popover popup-content:rounded-xl popup-content:overflow-hidden popup-content:p-0 popup-content:shadow popup-content:ring-1 popup-content:ring-gray-950/5',
    }),
  ],
  host: {
    class: 'flex aspect-square md:aspect-video size-full rounded-xl overflow-hidden',
  },
  template: `
    <mgl-map
      class="size-full"
      [mapStyle]="_mapStyle()"
      [center]="center"
      [zoom]="12"
      [minZoom]="1"
      [maxZoom]="18"
    >
      <mgl-marker
        [lngLat]="center"
        #marker
        className="border-border bg-primary text-primary-foreground rounded-full border px-2.5 py-1 text-xs font-medium shadow-md"
      >
        Hamburg
      </mgl-marker>

      <mgl-popup [marker]="marker">
        <div class="flex flex-col gap-1 p-4">
          <p class="text-sm font-medium">Hello from Hamburg 👋</p>
          <p class="text-muted-foreground text-xs">Anchored to the marker.</p>
        </div>
      </mgl-popup>
    </mgl-map>
  `,
})
export class PopupPreview {
  protected readonly _mapStyle = injectMapStyle();

  readonly center: [number, number] = [9.9278215, 53.5584587];
}
