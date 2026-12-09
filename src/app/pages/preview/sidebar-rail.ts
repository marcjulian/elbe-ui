import { Directive, inject, input } from '@angular/core';
import { HlmSidebarService } from '@spartan-ng/helm/sidebar';
import { classes } from '@spartan-ng/helm/utils';

/**
 * Applies the narrow, non-collapsible rail shell next to the sidebar.
 * The rail content is rendered inside the element, e.g. with `elb-sidebar-rail-content`.
 */
@Directive({
  selector: 'aside[elbSidebarRail]',
  exportAs: 'elbSidebarRail',
  host: {
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.data-state]': '_sidebarService.state()',
  },
})
export class SidebarRail {
  protected readonly _sidebarService = inject(HlmSidebarService);

  public readonly ariaLabel = input<string>('Shortcuts', { alias: 'aria-label' });

  constructor() {
    classes(
      () =>
        'group bg-sidebar border-sidebar-border flex h-full w-14 shrink-0 flex-col border-r md:-my-2 md:-ms-2 md:h-[calc(100%+1rem)] md:py-2',
    );
  }
}
