import { Directive } from '@angular/core';
import { DrawerClose } from '@ui-sdk/angular/drawer';

/**
 * A button that closes the drawer. Its `value` is reported as the drawer's
 * return value.
 *
 * ```html
 * <button elbDrawerClose hlmBtn value="save">Save</button>
 * ```
 */
@Directive({
  selector: 'button[elbDrawerClose]',
  exportAs: 'elbDrawerClose',
  hostDirectives: [
    {
      directive: DrawerClose,
      inputs: ['value'],
      outputs: ['action'],
    },
  ],
  host: { 'data-slot': 'drawer-close' },
})
export class ElbDrawerClose {}
