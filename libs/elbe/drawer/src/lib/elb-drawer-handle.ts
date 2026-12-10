import { Directive } from '@angular/core';
import { classes } from '@spartan-ng/helm/utils';
import { DrawerHandle } from '@ui-sdk/angular/drawer';

/**
 * The grip that drags the sheet between its snap points. Put it on a
 * `<button>` and give it an accessible name.
 *
 * ```html
 * <button elbDrawerHandle aria-label="Resize"></button>
 * ```
 */
@Directive({
  selector: 'button[elbDrawerHandle]',
  exportAs: 'elbDrawerHandle',
  hostDirectives: [DrawerHandle],
  host: { 'data-slot': 'drawer-handle' },
})
export class ElbDrawerHandle {
  constructor() {
    classes(() => [
      'relative z-10 flex h-3 w-full shrink-0 cursor-grab items-end justify-center active:cursor-grabbing',
      'after:bg-muted after:block after:h-1.5 after:w-[100px] after:shrink-0 after:rounded-full',
      'group-data-[side=top]/drawer:order-last group-data-[side=top]/drawer:items-start',
    ]);
  }
}
