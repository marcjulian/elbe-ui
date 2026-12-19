import { NgOptimizedImage, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { MglMap } from '@elbe-ui/map';
import { MglMarker } from '@elbe-ui/map/marker';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { ElbMapImports } from '@elbe/ui/map';
import { injectMediaQuery } from '@elbe/ui/media';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideAnchor,
  lucideClock,
  lucideCompass,
  lucideLandmark,
  lucideMap,
  lucideSatellite,
  lucideStar,
  lucideTrees,
  lucideWaves,
  lucideX,
} from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmSeparatorImports } from '@spartan-ng/helm/separator';
import type { SnapPoint } from '@ui-sdk/angular/drawer';
import { injectMapStyle, MapStyleService } from '../../map-style';
import { mapStyleOptions } from '../components/map-controls/map-controls.styles';
import { MAP_SPOTS, type MapSpot } from './map-marker-drawer-spots';

@Component({
  selector: 'elb-map-marker-drawer-preview-page',
  imports: [
    MglMap,
    MglMarker,
    ElbMapImports,
    ElbDrawerImports,
    HlmBadgeImports,
    HlmButtonImports,
    HlmSeparatorImports,
    NgIcon,
    NgOptimizedImage,
    NgTemplateOutlet,
  ],
  providers: [
    provideIcons({
      lucideAnchor,
      lucideClock,
      lucideCompass,
      lucideLandmark,
      lucideMap,
      lucideSatellite,
      lucideStar,
      lucideTrees,
      lucideWaves,
      lucideX,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative block h-dvh w-full overflow-hidden',
  },
  template: `
    <mgl-map
      class="size-full"
      [mapStyle]="_mapStyle()"
      [center]="initialCenter"
      [zoom]="11"
      [minZoom]="2"
      [maxZoom]="16"
    >
      <elb-navigation-control position="top-right" />
      <elb-geolocate-control position="top-right" />
      <elb-style-picker
        position="top-right"
        [options]="styleOptions"
        [value]="_styleService.styleName()"
        (valueChange)="_styleService.setStyle($event)"
      />

      @for (spot of spots; track spot.id) {
        @let selected = selectedSpot()?.id === spot.id;
        <mgl-marker
          [lngLat]="spot.coordinates"
          anchor="bottom"
          [className]="selected ? 'z-20' : 'z-10'"
        >
          <button
            type="button"
            (click)="selectSpot(spot, $event)"
            [attr.aria-label]="'Select ' + spot.name"
            [attr.aria-pressed]="selected"
            class="group focus-visible:ring-ring relative flex origin-bottom flex-col items-center rounded-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            @if (selected) {
              <span
                aria-hidden="true"
                class="bg-primary/30 pointer-events-none absolute -bottom-1 h-2.5 w-5 rounded-full blur-[1px]"
              ></span>
            }

            <span
              class="relative block h-[46px] w-9 origin-bottom transition-transform duration-200"
              [class]="
                selected
                  ? 'scale-120 drop-shadow-lg'
                  : 'scale-95 drop-shadow-md group-hover:scale-105'
              "
            >
              <svg
                viewBox="0 0 36 46"
                aria-hidden="true"
                class="size-full overflow-visible transition-colors duration-200"
              >
                <path
                  d="M 18 44 C 12 35.5 3 27.5 3 18 A 15 15 0 1 1 33 18 C 33 27.5 24 35.5 18 44 Z"
                  stroke-width="2"
                  stroke-linejoin="round"
                  [class]="
                    selected
                      ? 'fill-primary stroke-background'
                      : 'fill-card stroke-border group-hover:fill-accent'
                  "
                />
              </svg>

              <span
                class="absolute inset-x-0 top-0 flex size-9 items-center justify-center transition-colors duration-200"
                [class]="selected ? 'text-primary-foreground' : 'text-foreground'"
              >
                <ng-icon [name]="spot.icon" class="text-base" />
              </span>
            </span>

            @if (selected) {
              <span
                class="bg-popover text-popover-foreground border-border pointer-events-none absolute top-full mt-1.5 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap shadow-sm"
              >
                {{ spot.name }}
              </span>
            }
          </button>
        </mgl-marker>
      }
    </mgl-map>

    <ng-template #spotDetails>
      @if (renderedSpot(); as spot) {
        <div class="flex items-start justify-between gap-2 px-4 pt-3 pb-3">
          <div class="flex min-w-0 flex-col gap-0.5">
            <h2 elbDrawerTitle class="truncate text-base font-semibold">{{ spot.name }}</h2>
            <p elbDrawerDescription class="truncate">
              {{ spot.category }} · {{ spot.neighborhood }}
            </p>
            <div class="text-muted-foreground mt-1 flex items-center gap-2 text-xs">
              <span class="text-foreground inline-flex items-center gap-1 font-medium">
                <ng-icon name="lucideStar" class="text-primary text-xs" />
                {{ spot.rating }}
              </span>
              <span>({{ spot.reviews }})</span>
              <span aria-hidden="true">·</span>
              <span class="inline-flex items-center gap-1">
                <ng-icon name="lucideClock" class="text-xs" />
                {{ spot.hours }}
              </span>
            </div>
          </div>

          <button
            elbDrawerClose
            hlmBtn
            variant="ghost"
            size="icon-sm"
            class="shrink-0"
            aria-label="Close details"
          >
            <ng-icon name="lucideX" />
          </button>
        </div>

        <hlm-separator />

        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          <div class="flex gap-2 overflow-x-auto pb-1">
            @for (image of spot.images; track image.src) {
              <div class="relative h-36 w-56 shrink-0 overflow-hidden rounded-lg">
                <img
                  fill
                  sizes="14rem"
                  class="object-cover"
                  [ngSrc]="image.previewUrl"
                  [alt]="image.alt"
                  priority
                />
              </div>
            }
          </div>

          <div class="mt-3 flex flex-wrap gap-1.5">
            @for (tag of spot.tags; track tag) {
              <span hlmBadge variant="secondary">{{ tag }}</span>
            }
          </div>

          <p class="mt-3 text-sm font-medium">{{ spot.summary }}</p>

          @for (paragraph of spot.description; track $index) {
            <p class="text-muted-foreground mt-2.5 text-sm leading-relaxed">{{ paragraph }}</p>
          }

          <dl class="border-border mt-4 grid grid-cols-2 gap-3 border-t pt-4">
            @for (fact of spot.facts; track fact.label) {
              <div class="flex flex-col gap-0.5">
                <dt class="text-muted-foreground text-xs">{{ fact.label }}</dt>
                <dd class="text-sm font-medium">{{ fact.value }}</dd>
              </div>
            }
          </dl>
        </div>
      }
    </ng-template>

    @if (isDesktop()) {
      <ng-container
        elbDrawer
        side="left"
        [modal]="false"
        [open]="selectedSpot() !== null"
        (openChange)="onOpenChange($event)"
      >
        <elb-drawer-content sheetClass="shadow-xl" contentClass="gap-0">
          <ng-container *ngTemplateOutlet="spotDetails; injector: 'outlet'" />
        </elb-drawer-content>
      </ng-container>
    } @else {
      <ng-container
        elbDrawer
        side="bottom"
        [snapPoints]="mobileSnapPoints"
        [(snapPoint)]="mobileSnapPoint"
        [defaultSnapPoint]="0.5"
        [modalAbove]="0.5"
        showSwipeHandle
        expandOnScroll
        [open]="selectedSpot() !== null"
        (openChange)="onOpenChange($event)"
      >
        <elb-drawer-content
          sheetClass="h-[80dvh] data-[side=bottom]:[--drawer-content-max-height:80dvh] shadow-xl"
          contentClass="gap-0"
        >
          <ng-container *ngTemplateOutlet="spotDetails; injector: 'outlet'" />
        </elb-drawer-content>
      </ng-container>
    }
  `,
})
export class MapMarkerDrawerPreviewPage {
  protected readonly _mapStyle = injectMapStyle();
  protected readonly _styleService = inject(MapStyleService);
  protected readonly isDesktop = injectMediaQuery('(min-width: 768px)');

  private readonly _map = viewChild(MglMap);

  protected readonly initialCenter: [number, number] = [9.945, 53.553];
  protected readonly styleOptions = mapStyleOptions;
  protected readonly spots = MAP_SPOTS;

  protected readonly mobileSnapPoints: SnapPoint[] = [0.2, 0.5, 0.8];
  protected readonly mobileSnapPoint = signal<SnapPoint>(0.5);

  protected readonly selectedSpot = signal<MapSpot | null>(null);

  /** Keeps the last selected spot rendered while the close transition finishes. */
  protected readonly renderedSpot = linkedSignal<MapSpot | null, MapSpot | null>({
    source: this.selectedSpot,
    computation: (next, previous) => next ?? previous?.value ?? null,
  });

  protected selectSpot(spot: MapSpot, event: Event): void {
    event.stopPropagation();
    this.selectedSpot.set(spot);

    if (!this.isDesktop() && this.mobileSnapPoint() === 0.2) {
      this.mobileSnapPoint.set(0.5);
    }

    this.panToSpot(spot);
  }

  protected onOpenChange(open: boolean): void {
    if (open) {
      return;
    }

    this.selectedSpot.set(null);
    this.mobileSnapPoint.set(0.5);

    const map = this._map()?.mapInstance;
    map?.easeTo({
      padding: { top: 0, right: 0, left: 0, bottom: 0 },
      duration: 300,
    });
  }

  private panToSpot(spot: MapSpot): void {
    const map = this._map()?.mapInstance;
    if (!map) {
      return;
    }

    const container = map.getContainer();
    const padding = this.isDesktop()
      ? {
          left: Math.min(384, Math.round(container.clientWidth * 0.45)),
          top: 0,
          right: 0,
          bottom: 0,
        }
      : {
          top: 0,
          right: 0,
          left: 0,
          bottom: Math.round(container.clientHeight * 0.5),
        };

    map.easeTo({
      center: spot.coordinates,
      padding,
      duration: 450,
    });
  }
}
