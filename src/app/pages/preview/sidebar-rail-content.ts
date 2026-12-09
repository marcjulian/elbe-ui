import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBoxes } from '@ng-icons/lucide';

/**
 * Content for the sidebar rail: the app logo at the top and the user avatar at the bottom.
 */
@Component({
  selector: 'elb-sidebar-rail-content',
  imports: [NgIcon],
  providers: [provideIcons({ lucideBoxes })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex h-full w-full flex-col items-center justify-between pb-3',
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
export class SidebarRailContent {}
