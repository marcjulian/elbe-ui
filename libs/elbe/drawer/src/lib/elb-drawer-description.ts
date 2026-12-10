import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';
import { DrawerDescription } from '@ui-sdk/angular/drawer';

@Directive({
  selector: '[elbDrawerDescription]',
  exportAs: 'elbDrawerDescription',
  hostDirectives: [DrawerDescription],
  host: { 'data-slot': 'drawer-description' },
})
export class ElbDrawerDescription {
  constructor() {
    classes(() => 'text-muted-foreground text-sm text-balance');
  }
}
