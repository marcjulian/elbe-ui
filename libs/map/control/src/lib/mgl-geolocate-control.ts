import type { BooleanInput } from '@angular/cdk/coercion';
import { afterNextRender, booleanAttribute, Directive, inject, input, output } from '@angular/core';
import type { Position } from '@elbe-ui/map';
import { keepAvailableObjectValues, MglMapService } from '@elbe-ui/map';
import type {
  FitBoundsOptions,
  GeolocateControlOptions,
  GeolocateErrorEvent,
  GeolocateEvent,
  GeolocatePositionEvent,
} from 'maplibre-gl';
import { GeolocateControl } from 'maplibre-gl';
import { MglControl } from './mgl-control';

/**
 * `mglGeolocate` - a geolocate control directive
 *
 * @category Directives
 *
 * @see [GeolocateControl](https://maplibre.org/maplibre-gl-js/docs/API/classes/GeolocateControl)
 */
@Directive({
  selector: '[mglGeolocate]',
})
export class MglGeolocateControl {
  private readonly mapService = inject(MglMapService);
  private readonly controlComponent = inject<MglControl<GeolocateControl>>(MglControl, {
    host: true,
  });

  readonly positionOptions = input<PositionOptions>();
  readonly fitBoundsOptions = input<FitBoundsOptions>();
  readonly trackUserLocation = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });
  readonly showUserLocation = input<boolean, BooleanInput>(undefined, {
    transform: booleanAttribute,
  });

  readonly geolocate = output<Position>();
  readonly geolocateError = output<GeolocateErrorEvent>();
  readonly outOfMaxBounds = output<GeolocatePositionEvent>();
  readonly trackUserLocationStart = output<GeolocateEvent>();
  readonly trackUserLocationEnd = output<GeolocateEvent>();
  readonly userLocationFocus = output<GeolocateEvent>();
  readonly userLocationLostFocus = output<GeolocateEvent>();

  constructor() {
    afterNextRender(() => {
      this.mapService.mapCreated$.subscribe(() => {
        if (this.controlComponent.control) {
          throw new Error('Another control is already set for this control');
        }

        const options = keepAvailableObjectValues<GeolocateControlOptions>({
          positionOptions: this.positionOptions(),
          fitBoundsOptions: this.fitBoundsOptions(),
          trackUserLocation: this.trackUserLocation(),
          showUserLocation: this.showUserLocation(),
        });

        const control = new GeolocateControl(options);
        control.on('geolocate', (data) => this.geolocate.emit(data));
        control.on('error', (event) => this.geolocateError.emit(event));
        control.on('outofmaxbounds', (event) => this.outOfMaxBounds.emit(event));
        control.on('trackuserlocationstart', (event) => this.trackUserLocationStart.emit(event));
        control.on('trackuserlocationend', (event) => this.trackUserLocationEnd.emit(event));
        control.on('userlocationfocus', (event) => this.userLocationFocus.emit(event));
        control.on('userlocationlostfocus', (event) => this.userLocationLostFocus.emit(event));
        this.controlComponent.control = control;
        this.mapService.addControl(control, this.controlComponent.position());
      });
    });
  }
}
