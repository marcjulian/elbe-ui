import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye } from '@ng-icons/lucide';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { config } from '../../../config';
import { BlockPreview } from '../../../ui/block-preview';

@Component({
  selector: 'elb-sidebar-nested-block-page',
  imports: [HlmButtonImports, NgIcon, RouterLink, BlockPreview],
  providers: [provideIcons({ simpleGithub, lucideEye })],
  template: `
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <h1 class="text-3xl font-semibold">Sidebar Nested</h1>
        <div class="flex items-center gap-1">
          <a [routerLink]="['/preview/sidebar-nested']" hlmBtn variant="outline" size="sm">
            <ng-icon name="lucideEye" />
            Preview
          </a>
          <a
            hlmBtn
            variant="outline"
            size="sm"
            href="${config.github}/tree/main/src/app/pages/preview/sidebar-nested-preview.page.ts"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in
            <ng-icon name="simpleGithub" />
          </a>
        </div>
      </div>
      <p class="text-muted-foreground">
        A nested sidebar layout with a small, non-collapsible icon rail. The rail keeps the app logo
        and user avatar visible while the main sidebar collapses to icons, and it is included in the
        mobile sheet.
      </p>
    </div>

    <elb-block-preview name="sidebar-nested" [showImagesOnMobile]="false" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarNestedBlockPage {}
