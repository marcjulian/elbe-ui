import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { injectMediaQuery } from '@elbe/ui/media';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideKayak, lucideMenu, lucideX } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { navigationLink, pageNavigation, siteNavigation } from '../layouts/site-navigation';

/**
 * Mobile site navigation. Rendered by the shared header, so it is available on
 * every layout, including layouts that do not render the docs sidebar.
 */
@Component({
  selector: 'elb-site-menu',
  imports: [ElbDrawerImports, HlmButtonImports, NgIcon, RouterLink],
  providers: [provideIcons({ lucideKayak, lucideMenu, lucideX })],
  host: { style: 'display: contents' },
  template: `
    <ng-container
      elbDrawer
      [side]="_side()"
      [showSwipeHandle]="_isMobile()"
      [open]="_open()"
      (openChange)="_open.set($event)"
    >
      <button
        elbDrawerTrigger
        hlmBtn
        variant="ghost"
        size="icon"
        class="shrink-0 lg:hidden"
        aria-label="Open site navigation"
      >
        <ng-icon name="lucideMenu" class="text-xl" />
      </button>

      <elb-drawer-content sheetClass="bg-background">
        <elb-drawer-header>
          <div class="flex items-center justify-between gap-2">
            <h2 elbDrawerTitle class="flex items-center gap-2 text-base font-semibold">
              <ng-icon name="lucideKayak" class="text-primary text-xl" />
              <span>elbe/<span class="text-primary">ui</span></span>
            </h2>

            @if (!_isMobile()) {
              <button
                elbDrawerClose
                hlmBtn
                variant="ghost"
                size="icon-sm"
                aria-label="Close site navigation"
              >
                <ng-icon name="lucideX" />
              </button>
            }
          </div>
        </elb-drawer-header>

        <div class="overflow-y-auto px-2 pb-4">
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
      </elb-drawer-content>
    </ng-container>
  `,
})
export class SiteMenu {
  protected readonly pages = pageNavigation;
  protected readonly groups = siteNavigation;
  protected readonly _link = navigationLink;

  private readonly _isDesktop = injectMediaQuery('(min-width: 768px)');

  protected readonly _isMobile = computed(() => !this._isDesktop());

  protected readonly _side = computed<'left' | 'bottom'>(() =>
    this._isMobile() ? 'bottom' : 'left',
  );

  protected readonly _open = signal(false);

  protected _close(): void {
    this._open.set(false);
  }
}
