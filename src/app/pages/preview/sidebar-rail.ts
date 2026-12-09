import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBoxes } from '@ng-icons/lucide';
import { HlmSidebarService } from '@spartan-ng/helm/sidebar';
import { classes } from '@spartan-ng/helm/utils';

/**
 * Narrow, non-collapsible rail rendered next to the sidebar.
 * It only contains the app logo at the top and the user avatar at the bottom.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'aside[elbSidebarRail]',
  exportAs: 'elbSidebarRail',
  imports: [NgIcon],
  providers: [provideIcons({ lucideBoxes })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.data-state]': '_sidebarService.state()',
  },
  template: `
    <!-- Matching height of the sidebar header keeps both logos centered. -->
    <div
      class="flex h-16 w-full items-center justify-center transition-[height] duration-200 ease-linear group-data-[state=collapsed]:md:h-12"
    >
      <a
        href="#"
        aria-label="Acme Inc"
        class="bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 focus-visible:ring-sidebar-ring flex size-9 items-center justify-center rounded-lg transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <ng-icon name="lucideBoxes" class="text-lg" />
      </a>
    </div>

    <button
      type="button"
      aria-label="Open user menu"
      class="bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80 focus-visible:ring-sidebar-ring flex size-9 items-center justify-center rounded-full text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      AN
    </button>
  `,
})
export class SidebarRail {
  protected readonly _sidebarService = inject(HlmSidebarService);

  public readonly ariaLabel = input<string>('Shortcuts', { alias: 'aria-label' });

  constructor() {
    // The sidebar header is 64px high when expanded and 48px when collapsed.
    // The logo slot follows the same height so both logos stay centered.
    classes(
      () =>
        'group bg-sidebar border-sidebar-border flex h-full w-14 shrink-0 flex-col items-center justify-between border-r pb-3 md:-my-2 md:-ms-2 md:h-[calc(100%+1rem)] md:py-2',
    );
  }
}
