import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';

@Directive({
  selector: '[elbDrawerBackdrop]',
  exportAs: 'elbDrawerBackdrop',
})
export class ElbDrawerBackdrop {
  constructor() {
    classes(
      () => 'fixed inset-0 bg-black/10 select-none supports-backdrop-filter:backdrop-blur-xs',
    );
  }
}
