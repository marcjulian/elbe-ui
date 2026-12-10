import { Component, signal } from '@angular/core';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { injectMediaQuery } from '@elbe/ui/media';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';

@Component({
  selector: 'elb-drawer-responsive-preview',
  imports: [ElbDrawerImports, HlmDialogImports, HlmButtonImports, HlmInputImports],
  template: `
    <div class="flex flex-col items-center gap-2">
      @if (isDesktop()) {
        <hlm-dialog [state]="open() ? 'open' : null" (stateChanged)="open.set($event === 'open')">
          <button hlmDialogTrigger hlmBtn variant="outline">Edit profile</button>

          <hlm-dialog-content *hlmDialogPortal>
            <hlm-dialog-header>
              <h2 hlmDialogTitle>Edit profile</h2>
              <p hlmDialogDescription>
                Make changes to your profile here. Click save when you are done.
              </p>
            </hlm-dialog-header>

            <div class="grid gap-4">
              <div class="grid gap-2">
                <label class="text-sm font-medium" for="responsive-name">Name</label>
                <input hlmInput id="responsive-name" value="Hollis Okafor" />
              </div>

              <div class="grid gap-2">
                <label class="text-sm font-medium" for="responsive-email">Email</label>
                <input hlmInput id="responsive-email" type="email" value="hollis@example.com" />
              </div>
            </div>

            <hlm-dialog-footer>
              <button hlmDialogClose hlmBtn>Save changes</button>
            </hlm-dialog-footer>
          </hlm-dialog-content>
        </hlm-dialog>
      } @else {
        <ng-container elbDrawer [open]="open()" (openChange)="open.set($event)">
          <button elbDrawerTrigger hlmBtn variant="outline">Edit profile</button>

          <elb-drawer-content>
            <elb-drawer-header>
              <h2 elbDrawerTitle>Edit profile</h2>
              <p elbDrawerDescription>Make changes to your profile here.</p>
            </elb-drawer-header>

            <div class="grid gap-4 p-4">
              <div class="grid gap-2">
                <label class="text-sm font-medium" for="responsive-drawer-name">Name</label>
                <input hlmInput id="responsive-drawer-name" value="Hollis Okafor" />
              </div>

              <div class="grid gap-2">
                <label class="text-sm font-medium" for="responsive-drawer-email">Email</label>
                <input
                  hlmInput
                  id="responsive-drawer-email"
                  type="email"
                  value="hollis@example.com"
                />
              </div>
            </div>

            <elb-drawer-footer>
              <button elbDrawerClose hlmBtn>Save changes</button>
            </elb-drawer-footer>
          </elb-drawer-content>
        </ng-container>
      }

      <p class="text-muted-foreground text-xs">
        {{ isDesktop() ? 'Desktop · dialog' : 'Mobile · drawer' }}
      </p>
    </div>
  `,
})
export class DrawerResponsivePreview {
  protected readonly isDesktop = injectMediaQuery('(min-width: 768px)');

  protected readonly open = signal(false);
}
