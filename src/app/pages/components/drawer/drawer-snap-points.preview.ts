import { Component } from '@angular/core';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'elb-drawer-snap-points-preview',
  imports: [ElbDrawerImports, HlmButtonImports],
  template: `
    <ng-container elbDrawer [snapPoints]="[0.4, 1]" side="bottom" showSwipeHandle>
      <button elbDrawerTrigger hlmBtn variant="outline">Find a Place</button>

      <elb-drawer-content>
        <elb-drawer-header>
          <h2 elbDrawerTitle>Places nearby</h2>
          <p elbDrawerDescription>Drag the sheet, or press the handle, to see more.</p>
        </elb-drawer-header>

        <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
          <ul class="flex flex-col gap-3">
            @for (place of places; track place.name) {
              <li class="flex flex-col">
                <span>{{ place.name }}</span>
                <span class="text-muted-foreground text-xs">{{ place.detail }}</span>
              </li>
            }
          </ul>
        </div>
      </elb-drawer-content>
    </ng-container>
  `,
})
export class DrawerSnapPointsPreview {
  protected readonly places = [
    { name: 'Blue Bottle Coffee', detail: 'Coffee · 0.2 mi' },
    { name: 'Tartine Bakery', detail: 'Bakery · 0.4 mi' },
    { name: 'Dolores Park', detail: 'Park · 0.5 mi' },
    { name: 'Mission Dolores', detail: 'Landmark · 0.6 mi' },
    { name: 'Ritual Coffee Roasters', detail: 'Coffee · 0.7 mi' },
    { name: 'Bi-Rite Creamery', detail: 'Ice cream · 0.7 mi' },
    { name: 'Alamo Square', detail: 'Park · 1.1 mi' },
    { name: 'The Castro Theatre', detail: 'Cinema · 1.2 mi' },
    { name: 'Ferry Building', detail: 'Market · 2.3 mi' },
    { name: 'Coit Tower', detail: 'Landmark · 2.9 mi' },
  ];
}
