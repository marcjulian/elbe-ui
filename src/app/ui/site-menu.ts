import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideKayak, lucideMenu } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmSheet, HlmSheetImports } from '@spartan-ng/helm/sheet';
import { navigationLink, siteNavigation } from '../layouts/site-navigation';

/**
 * Mobile site navigation. Rendered by the shared header, so it is available on
 * every layout, including layouts that do not render the docs sidebar.
 */
@Component({
  selector: 'elb-site-menu',
  imports: [HlmButtonImports, HlmSheetImports, NgIcon, RouterLink],
  providers: [provideIcons({ lucideKayak, lucideMenu })],
  template: `
    <hlm-sheet side="left">
      <button
        hlmSheetTrigger
        hlmBtn
        variant="ghost"
        size="icon"
        class="shrink-0 lg:hidden"
        aria-label="Open site navigation"
      >
        <ng-icon name="lucideMenu" class="text-xl" />
      </button>

      <hlm-sheet-content *hlmSheetPortal class="rounded-r-xl" closeLabel="Close site navigation">
        <div hlmSheetHeader>
          <h2 hlmSheetTitle class="flex items-center gap-2 text-base font-semibold">
            <ng-icon name="lucideKayak" class="text-primary text-xl" />
            <span>elbe/<span class="text-primary">ui</span></span>
          </h2>
        </div>

        <div class="overflow-y-auto px-2">
          <nav class="flex flex-col gap-6" aria-label="Site navigation">
            <div>
              <h3 class="text-muted-foreground mb-2 px-2 text-sm font-medium">Pages</h3>
              <ul>
                @for (page of pages; track page.path) {
                  <li>
                    <a
                      [routerLink]="page.path"
                      (click)="_close()"
                      class="active:text-muted-foreground flex items-center px-3 py-2 text-lg"
                    >
                      <span>{{ page.name }}</span>
                      @if (page.new) {
                        <span
                          class="bg-primary ms-2 size-1.5 rounded-full"
                          aria-hidden="true"
                        ></span>
                        <span class="sr-only">New</span>
                      }
                    </a>
                  </li>
                }
              </ul>
            </div>

            @for (group of groups; track group.title) {
              <div>
                <h3 class="text-muted-foreground mb-2 px-2 text-sm font-medium">
                  {{ group.title }}
                </h3>
                <ul>
                  @for (item of group.items; track item.path) {
                    <li>
                      <a
                        [routerLink]="_link(group, item)"
                        [fragment]="item.fragment"
                        (click)="_close()"
                        class="active:text-muted-foreground flex items-center px-3 py-2 text-lg"
                      >
                        <span>{{ item.name }}</span>
                        @if (item.new) {
                          <span
                            class="bg-primary ms-2 size-1.5 rounded-full"
                            aria-hidden="true"
                          ></span>
                          <span class="sr-only">New</span>
                        }
                      </a>
                    </li>
                  }
                </ul>
              </div>
            }
          </nav>
        </div>
      </hlm-sheet-content>
    </hlm-sheet>
  `,
})
export class SiteMenu {
  protected readonly pages: { name: string; path: string; new?: boolean }[] = [
    { name: 'Home', path: '/' },
    { name: 'Components', path: '/components' },
    { name: 'Blocks', path: '/blocks', new: true },
    { name: 'Map', path: '/maps' },
    { name: 'Labs', path: '/labs' },
  ];
  protected readonly groups = siteNavigation;
  protected readonly _link = navigationLink;

  private readonly _sheet = viewChild(HlmSheet);

  protected _close(): void {
    this._sheet()?.close();
  }
}
