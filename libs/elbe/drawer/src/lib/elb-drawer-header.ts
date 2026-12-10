import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';

@Directive({
  selector: '[elbDrawerHeader],elb-drawer-header',
  exportAs: 'elbDrawerHeader',
  host: { 'data-slot': 'drawer-header' },
})
export class ElbDrawerHeader {
  constructor() {
    classes(
      () =>
        'flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-1.5 md:text-left',
    );
  }
}
