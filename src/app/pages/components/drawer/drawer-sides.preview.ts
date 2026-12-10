import { Component } from '@angular/core';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'elb-drawer-sides-preview',
  imports: [ElbDrawerImports, HlmButtonImports],
  template: `
    <div class="flex flex-wrap items-center justify-center gap-2">
      @for (item of sides; track item.side) {
        <ng-container elbDrawer [side]="item.side">
          <button elbDrawerTrigger hlmBtn variant="outline">{{ item.label }}</button>
          <elb-drawer-content>
            <elb-drawer-header>
              <h2 elbDrawerTitle>{{ item.title }}</h2>
              <p elbDrawerDescription>{{ item.description }}</p>
            </elb-drawer-header>
            <p class="text-muted-foreground px-4 py-4 text-sm">
              Drag the sheet back toward the {{ item.side }} edge, or press Close.
            </p>
            <elb-drawer-footer>
              <button elbDrawerClose hlmBtn>Close</button>
            </elb-drawer-footer>
          </elb-drawer-content>
        </ng-container>
      }
    </div>
  `,
})
export class DrawerSidesPreview {
  protected readonly sides = [
    {
      side: 'top',
      label: 'Top',
      title: 'Notifications',
      description: "You're all caught up.",
    },
    { side: 'right', label: 'Right', title: 'Cart', description: '2 items, $84.00.' },
    {
      side: 'bottom',
      label: 'Bottom',
      title: 'Share',
      description: 'Send this page to your team.',
    },
    { side: 'left', label: 'Left', title: 'Menu', description: 'Jump to a section of the docs.' },
  ] as const;
}
