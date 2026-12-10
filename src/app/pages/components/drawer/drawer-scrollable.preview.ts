import { NgOptimizedImage } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { MglMap } from '@elbe-ui/map';
import { MglMarker } from '@elbe-ui/map/marker';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { injectMapStyle } from '../../../map-style';
import { images } from '../gallery/images';

type SpotImage = (typeof images)[number];

interface Spot {
  name: string;
  area: string;
  description: string[];
  facts: { label: string; value: string }[];
  center: [number, number];
  images: SpotImage[];
}

@Component({
  selector: 'elb-drawer-scrollable-preview',
  imports: [ElbDrawerImports, HlmButtonImports, MglMap, MglMarker, NgOptimizedImage],
  template: `
    <ng-container
      elbDrawer
      side="bottom"
      [snapPoints]="[0.25, 0.5, 1]"
      [defaultSnapPoint]="0.5"
      showSwipeHandle
    >
      <button elbDrawerTrigger hlmBtn variant="outline">View spot</button>

      <elb-drawer-content>
        <elb-drawer-header class="pb-2">
          <h2 elbDrawerTitle>{{ spot().name }}</h2>
          <p elbDrawerDescription>{{ spot().area }}</p>
        </elb-drawer-header>

        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          <div class="flex gap-2 overflow-x-auto pb-1">
            @for (image of spot().images; track image.src) {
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

          <div class="mt-3 h-40 overflow-hidden rounded-lg border">
            <mgl-map
              class="size-full"
              [mapStyle]="_mapStyle()"
              [center]="spot().center"
              [zoom]="11"
              [interactive]="false"
            >
              <mgl-marker
                [lngLat]="spot().center"
                className="border-border bg-background rounded-full border px-2 py-0.5 text-xs font-medium shadow-md"
              >
                {{ spot().name }}
              </mgl-marker>
            </mgl-map>
          </div>

          @for (paragraph of spot().description; track $index) {
            <p class="mt-3 text-sm leading-relaxed">{{ paragraph }}</p>
          }

          <dl class="mt-4 grid grid-cols-2 gap-3 pb-1">
            @for (fact of spot().facts; track fact.label) {
              <div>
                <dt class="text-muted-foreground text-xs">{{ fact.label }}</dt>
                <dd class="text-sm font-medium">{{ fact.value }}</dd>
              </div>
            }
          </dl>
        </div>

        <elb-drawer-footer>
          <div class="flex items-center gap-2">
            <button
              hlmBtn
              variant="outline"
              class="flex-1"
              [disabled]="isFirst()"
              (click)="previous()"
            >
              Previous
            </button>
            <span class="text-muted-foreground text-xs tabular-nums">{{ position() }}</span>
            <button hlmBtn variant="outline" class="flex-1" [disabled]="isLast()" (click)="next()">
              Next
            </button>
          </div>
        </elb-drawer-footer>
      </elb-drawer-content>
    </ng-container>
  `,
})
export class DrawerScrollablePreview {
  protected readonly _mapStyle = injectMapStyle();

  protected readonly spots: Spot[] = [
    {
      name: 'Elbe Beach',
      area: 'Övelgönne · 4.2 km',
      description: [
        'A wide sandy beach on the north bank of the Elbe, a short walk from the ferry pier. The shallow water is calm in the morning and the view over the harbour never gets old.',
        'Bring a blanket, arrive before noon to find a spot, and stay for the sunset behind the cranes.',
        'In summer there is a small kiosk, public toilets at the ferry house, and a swimming area marked by buoys.',
        'Getting there: take the ferry from Landungsbrücken to Övelgönne, or walk the beach path from Neumühlen.',
      ],
      facts: [
        { label: 'Best time', value: 'Morning' },
        { label: 'Entry', value: 'Free' },
        { label: 'Parking', value: 'Street' },
        { label: 'Lifeguard', value: 'Weekends' },
      ],
      center: [9.884, 53.545],
      images: [images[0], images[2], images[1]],
    },
    {
      name: 'Rissener Ufer',
      area: 'Rissen · 8.7 km',
      description: [
        'A quiet stretch of riverbank with reeds and a narrow pebble beach. The current is stronger here, so it is better for a picnic than a swim.',
        'The trail along the bank continues towards Wedel and is mostly flat, with a few benches facing the water.',
        'Birdwatchers come for the reed beds; keep to the path between April and June while the nests are active.',
        'Getting there: S-Bahn to Rissen, then a 15 minute walk down Rissener Landstraße to the bank.',
      ],
      facts: [
        { label: 'Best time', value: 'Afternoon' },
        { label: 'Entry', value: 'Free' },
        { label: 'Parking', value: 'Lot' },
        { label: 'Lifeguard', value: 'None' },
      ],
      center: [9.79, 53.565],
      images: [images[2], images[1], images[0]],
    },
    {
      name: 'Zollenspieker',
      area: 'Kirchwerder · 14.1 km',
      description: [
        'Where the ferry crosses to Harburg, the bank opens into a long sandy shore with plenty of room. The ferry dock and the inn are right behind the beach.',
        'Catch the ferry for a loop across the river, or follow the dike path downstream for a longer walk.',
        'The inn serves food all day, and there is a kiosk and toilets near the ferry slip.',
        'Getting there: drive via Kirchwerder Landweg, or take the ferry across from Hoopte on the south bank.',
      ],
      facts: [
        { label: 'Best time', value: 'All day' },
        { label: 'Entry', value: 'Free' },
        { label: 'Parking', value: 'Lot' },
        { label: 'Ferry', value: 'Every 20 min' },
      ],
      center: [10.148, 53.424],
      images: [images[1], images[0], images[2]],
    },
  ];

  private readonly _index = signal(0);

  protected readonly spot = computed(() => this.spots[this._index()]);
  protected readonly isFirst = computed(() => this._index() === 0);
  protected readonly isLast = computed(() => this._index() === this.spots.length - 1);
  protected readonly position = computed(() => `${this._index() + 1} / ${this.spots.length}`);

  protected previous(): void {
    this._index.update((index) => Math.max(0, index - 1));
  }

  protected next(): void {
    this._index.update((index) => Math.min(this.spots.length - 1, index + 1));
  }
}
