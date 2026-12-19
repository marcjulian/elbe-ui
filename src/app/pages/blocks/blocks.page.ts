import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEye } from '@ng-icons/lucide';
import { simpleGithub } from '@ng-icons/simple-icons';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { BlockPreview } from '../../ui/block-preview';
import { BLOCK_TABS, type BlockCategory, blocksForCategory } from './blocks.data';

@Component({
  selector: 'elb-blocks-page',
  imports: [HlmButtonImports, HlmTabsImports, NgIcon, RouterLink, BlockPreview],
  providers: [provideIcons({ lucideEye, simpleGithub })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="text-center">
      <h1 class="text-4xl font-bold">Blocks</h1>
      <p class="text-muted-foreground mx-auto mt-3 max-w-md text-xl text-balance">
        Ready-to-use building blocks for Angular apps. Browse, preview, and copy them into your
        project.
      </p>
    </div>

    <hlm-tabs
      [tab]="category()"
      activationMode="manual"
      (tabActivated)="onTabActivated($event)"
      class="mt-10"
    >
      <hlm-tabs-list variant="line" class="px-0">
        @for (tab of tabs; track tab.id) {
          <button [hlmTabsTrigger]="tab.id">{{ tab.label }}</button>
        }
      </hlm-tabs-list>

      <div [hlmTabsContent]="category()" class="flex flex-col gap-10 pt-6 text-base">
        @for (block of blocks(); track block.name) {
          <section [id]="block.name" class="flex flex-col gap-2">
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
      </div>
    </hlm-tabs>
  `,
})
export class BlocksPage {
  private readonly _router = inject(Router);

  public readonly category = input<BlockCategory>('featured');
  protected readonly tabs = BLOCK_TABS;
  protected readonly blocks = computed(() => blocksForCategory(this.category()));

  protected onTabActivated(tabId: string): void {
    const tab = this.tabs.find((entry) => entry.id === tabId);
    if (!tab || tab.id === this.category()) {
      return;
    }

    void this._router.navigate(tab.route);
  }
}
