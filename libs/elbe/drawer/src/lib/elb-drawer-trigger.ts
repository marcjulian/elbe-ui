import { Directive } from '@angular/core';
import { DrawerTrigger } from '@ui-sdk/angular/drawer';

/**
 * A button that opens the drawer.
 *
 * ```html
 * <button elbDrawerTrigger hlmBtn>Open drawer</button>
 * ```
 */
@Directive({
  selector: 'button[elbDrawerTrigger]',
  exportAs: 'elbDrawerTrigger',
  hostDirectives: [
    {
      directive: DrawerTrigger,
      inputs: ['disabled', 'focusableWhenDisabled', 'payload', 'shortcut', 'controller'],
    },
  ],
  host: { 'data-slot': 'drawer-trigger' },
})
export class ElbDrawerTrigger {}
