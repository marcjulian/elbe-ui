import { Component } from '@angular/core';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmInputImports } from '@spartan-ng/helm/input';

@Component({
  selector: 'elb-drawer-nested-preview',
  imports: [ElbDrawerImports, HlmButtonImports, HlmInputImports],
  template: `
    <ng-container elbDrawer side="bottom">
      <button elbDrawerTrigger hlmBtn variant="outline">Account</button>

      <elb-drawer-content>
        <elb-drawer-header>
          <h2 elbDrawerTitle>Account</h2>
          <p elbDrawerDescription>Manage how you sign in.</p>
        </elb-drawer-header>

        <dl class="px-4 py-1">
          @for (row of account; track row.label) {
            <div class="flex items-center justify-between gap-4 border-b py-3 last:border-b-0">
              <dt class="text-muted-foreground text-sm">{{ row.label }}</dt>
              <dd class="text-sm font-medium">{{ row.value }}</dd>
            </div>
          }
        </dl>

        <elb-drawer-footer>
          <ng-container elbDrawer side="bottom">
            <button elbDrawerTrigger hlmBtn variant="outline">Change password</button>

            <elb-drawer-content>
              <elb-drawer-header>
                <h2 elbDrawerTitle>Change password</h2>
                <p elbDrawerDescription>Use at least 12 characters.</p>
              </elb-drawer-header>

              <div class="px-4 py-4">
                <label class="text-sm font-medium" for="elb-new-password">New password</label>
                <input
                  hlmInput
                  id="elb-new-password"
                  type="password"
                  class="mt-1.5 w-full"
                  autocomplete="new-password"
                />
              </div>

              <elb-drawer-footer>
                <button elbDrawerClose hlmBtn>Update password</button>
              </elb-drawer-footer>
            </elb-drawer-content>
          </ng-container>

          <button elbDrawerClose hlmBtn variant="outline">Done</button>
        </elb-drawer-footer>
      </elb-drawer-content>
    </ng-container>
  `,
})
export class DrawerNestedPreview {
  protected readonly account = [
    { label: 'Email', value: 'hollis@example.com' },
    { label: 'Password', value: 'Changed 3 months ago' },
    { label: 'Two-factor', value: 'On' },
  ];
}
