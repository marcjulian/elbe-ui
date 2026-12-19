import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye } from '@ng-icons/lucide';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../config';
import { BlockPreview } from '../../ui/block-preview';

type Block = {
  name: string;
  title: string;
  description: string;
  source: string;
};

@Component({
  selector: 'elb-blocks-page',
  imports: [HlmButtonImports, NgIcon, RouterLink, BlockPreview],
  providers: [provideIcons({ lucideEye, simpleGithub })],
  template: `
    <div class="text-center">
      <h1 class="text-4xl font-bold">Blocks</h1>
      <p class="text-muted-foreground mx-auto mt-3 max-w-md text-xl text-balance">
        Ready-to-use building blocks for Angular apps. Browse, preview, and copy them into your
        project.
      </p>
    </div>

    @for (block of blocks; track block.name) {
      <section [id]="block.name" class="mt-10 flex flex-col gap-2">
        <div class="flex items-baseline justify-between gap-6">
          <h2 class="text-2xl font-semibold">{{ block.title }}</h2>
          <div class="flex items-center gap-1">
            <a
              [routerLink]="['/preview', block.name]"
              hlmBtn
              variant="outline"
              size="icon-sm"
              [attr.aria-label]="'Open ' + block.title + ' preview'"
            >
              <ng-icon name="lucideEye" />
            </a>
            <a
              hlmBtn
              variant="outline"
              size="sm"
              [href]="block.source"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in
              <ng-icon name="simpleGithub" />
            </a>
          </div>
        </div>
        <p class="text-muted-foreground">{{ block.description }}</p>

        <elb-block-preview [name]="block.name" [showImagesOnMobile]="false" />
      </section>
    }
  `,
})
export class BlocksPage {
  protected readonly blocks: Block[] = [
    {
      name: 'sidebar-nested',
      title: 'Sidebar Nested',
      description:
        'A nested sidebar layout with a small, non-collapsible icon rail. The rail keeps the app logo and user avatar visible while the main sidebar collapses to icons, and it is included in the mobile sheet.',
      source: `${config.github}/tree/main/src/app/pages/preview/sidebar-nested-preview.page.ts`,
    },
    {
      name: 'sidebar-drawer',
      title: 'Sidebar Drawer',
      description:
        'The sidebar layout with a drawer instead of a sheet on mobile, matching the navigation across screen sizes.',
      source: `${config.github}/tree/main/src/app/pages/preview/sidebar-drawer-preview.page.ts`,
    },
    {
      name: 'map-marker-drawer',
      title: 'Map Marker Drawer',
      description:
        'A map where clicking a marker highlights the pin and opens a non-modal side sheet on desktop or a three-stop bottom drawer (20%, 50%, 80%) on mobile instead of a MapLibre popup.',
      source: `${config.github}/tree/main/src/app/pages/preview/map-marker-drawer-preview.page.ts`,
    },
  ];
}
