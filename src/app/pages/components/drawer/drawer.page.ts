import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye } from '@ng-icons/lucide';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../../config';
import { BlockPreview } from '../../../ui/block-preview';
import { H2, H3 } from '../../../ui/heading';
import { Preview } from '../../../ui/preview';
import { DrawerNestedPreview } from './drawer-nested.preview';
import { DrawerResponsivePreview } from './drawer-responsive.preview';
import { DrawerScrollablePreview } from './drawer-scrollable.preview';
import { DrawerSidesPreview } from './drawer-sides.preview';
import { DrawerSnapPointsPreview } from './drawer-snap-points.preview';
import { DrawerPreview } from './drawer.preview';

@Component({
  selector: 'elb-drawer-page',
  imports: [
    HlmButtonImports,
    NgIcon,
    H2,
    H3,
    Preview,
    DrawerPreview,
    DrawerSidesPreview,
    DrawerSnapPointsPreview,
    DrawerScrollablePreview,
    DrawerNestedPreview,
    DrawerResponsivePreview,
    BlockPreview,
    RouterLink,
  ],
  providers: [provideIcons({ simpleGithub, lucideEye })],
  template: `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <h1 class="text-3xl font-semibold">Drawer</h1>
        <a
          hlmBtn
          variant="outline"
          size="sm"
          href="${config.github}/tree/main/libs/elbe/drawer/src/lib"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in
          <ng-icon name="simpleGithub" />
        </a>
      </div>
      <p class="text-muted-foreground max-w-md text-balance">
        Drawer component built with ui-sdk. A sheet you can open, drag, and resize from any edge.
      </p>
    </div>

    <div elbPreview>
      <elb-drawer-preview />
    </div>

    <elb-h2 id="installation"> Installation </elb-h2>
    <div class="typeset mt-2">
      <p>
        The drawer component is built on the
        <a
          href="https://ui-sdk.dev/docs/angular/components/drawer"
          target="_blank"
          rel="noopener noreferrer"
        >
          ui-sdk Drawer
        </a>
        primitive, a sheet you can open, drag, and resize from any edge.
      </p>

      <p>Install <code>npm install @ui-sdk/angular @ui-sdk/core</code>.</p>

      <p>
        The parts are unstyled ui-sdk primitives styled with Tailwind CSS, so no extra stylesheet is
        needed. Add your own classes to change the surface, size, or corners of a sheet.
      </p>
    </div>

    <elb-h2 id="examples"> Examples </elb-h2>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="sides"> Sides </elb-h3>
      <a
        hlmBtn
        variant="outline"
        size="sm"
        href="${config.github}/tree/main/src/app/pages/components/drawer/drawer-sides.preview.ts"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in
        <ng-icon name="simpleGithub" />
      </a>
    </div>
    <p class="typeset mt-2">
      Use <code>side</code> to open the sheet from the <code>top</code>, <code>right</code>,
      <code>bottom</code>, or <code>left</code>.
    </p>

    <div elbPreview>
      <elb-drawer-sides-preview />
    </div>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="snap-points"> Snap Points </elb-h3>
      <a
        hlmBtn
        variant="outline"
        size="sm"
        href="${config.github}/tree/main/src/app/pages/components/drawer/drawer-snap-points.preview.ts"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in
        <ng-icon name="simpleGithub" />
      </a>
    </div>
    <p class="typeset mt-2">
      <code>snapPoints</code> are the places the drawer can rest. Set
      <code>showSwipeHandle</code> on the drawer so the sheet can be moved with the keyboard, too.
    </p>

    <div elbPreview>
      <elb-drawer-snap-points-preview />
    </div>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="scrollable-content"> Scrollable Content </elb-h3>
      <a
        hlmBtn
        variant="outline"
        size="sm"
        href="${config.github}/tree/main/src/app/pages/components/drawer/drawer-scrollable.preview.ts"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in
        <ng-icon name="simpleGithub" />
      </a>
    </div>
    <p class="typeset mt-2">
      Put long content in a <code>min-h-0 flex-1 overflow-y-auto</code> area. A downward drag
      scrolls it first; when it reaches the top, the same gesture moves the sheet. The footer stays
      pinned while the content scrolls; drag the sheet down to its peek snap point.
    </p>

    <div elbPreview>
      <elb-drawer-scrollable-preview />
    </div>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="nested-drawers"> Nested Drawers </elb-h3>
      <a
        hlmBtn
        variant="outline"
        size="sm"
        href="${config.github}/tree/main/src/app/pages/components/drawer/drawer-nested.preview.ts"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in
        <ng-icon name="simpleGithub" />
      </a>
    </div>
    <p class="typeset mt-2">
      A drawer opened inside another joins its stack. Escape and outside presses close only the
      topmost sheet, and the sheet beneath steps back while the child is open.
    </p>

    <div elbPreview>
      <elb-drawer-nested-preview />
    </div>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="responsive"> Responsive </elb-h3>
      <a
        hlmBtn
        variant="outline"
        size="sm"
        href="${config.github}/tree/main/src/app/pages/components/drawer/drawer-responsive.preview.ts"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open in
        <ng-icon name="simpleGithub" />
      </a>
    </div>
    <p class="typeset mt-2">
      Use <code>injectMediaQuery</code> from <code>&#64;elbe/ui/media</code> to render a dialog on
      desktop and a drawer on mobile. Switching at the breakpoint replaces the component tree, so
      the open state and local fields reset.
    </p>

    <div elbPreview>
      <elb-drawer-responsive-preview />
    </div>

    <div class="flex items-baseline justify-between gap-6">
      <elb-h3 id="sidebar-drawer-mobile">Sidebar with Drawer on Mobile</elb-h3>

      <div class="flex items-center gap-1">
        <a [routerLink]="['/preview/sidebar-drawer']" hlmBtn variant="outline" size="icon-sm">
          <ng-icon name="lucideEye" />
        </a>
        <a
          hlmBtn
          variant="outline"
          size="sm"
          href="${config.github}/tree/main/src/app/pages/preview/sidebar-drawer-preview.page.ts"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in
          <ng-icon name="simpleGithub" />
        </a>
      </div>
    </div>

    <p class="typeset mt-2">
      Copy <code>hlm-sidebar</code> as <code>hlm-sidebar-drawer</code> and replace
      <code>hlm-sheet</code> with <code>elbDrawer</code> on an <code>ng-container</code> (<a
        href="${config.github}/tree/main/src/app/pages/preview/hlm-sidebar-drawer.ts#L30-L41"
        target="_blank"
        rel="noopener noreferrer"
        >hlm-sidebar-drawer</a
      >).
    </p>

    <elb-block-preview name="sidebar-drawer" [showImagesOnMobile]="false" />
  `,
})
export class DrawerPage {}
