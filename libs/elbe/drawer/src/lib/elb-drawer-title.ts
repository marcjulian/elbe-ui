import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';
import { DrawerTitle } from '@ui-sdk/angular/drawer';

@Directive({
  selector: '[elbDrawerTitle]',
  exportAs: 'elbDrawerTitle',
  hostDirectives: [DrawerTitle],
  host: { 'data-slot': 'drawer-title' },
})
export class ElbDrawerTitle {
  constructor() {
    classes(() => 'text-foreground font-medium');
  }
}
