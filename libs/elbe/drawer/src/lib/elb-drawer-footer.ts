import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';

@Directive({
  selector: '[elbDrawerFooter],elb-drawer-footer',
  exportAs: 'elbDrawerFooter',
  host: { 'data-slot': 'drawer-footer' },
})
export class ElbDrawerFooter {
  constructor() {
    classes(() => 'mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0');
  }
}
