import { Component, signal } from '@angular/core';
import { ElbDrawerImports } from '@elbe/ui/drawer';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMinus, lucidePlus } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'elb-drawer-preview',
  imports: [ElbDrawerImports, HlmButtonImports, NgIcon],
  providers: [provideIcons({ lucideMinus, lucidePlus })],
  template: `
    <ng-container elbDrawer>
      <button elbDrawerTrigger hlmBtn variant="outline">Open Drawer</button>

      <elb-drawer-content>
        <elb-drawer-header>
          <h2 elbDrawerTitle>Move goal</h2>
          <p elbDrawerDescription>Set your daily activity goal.</p>
        </elb-drawer-header>

        <div class="px-4 py-4">
          <div class="flex items-center justify-between gap-4">
            <button
              hlmBtn
              variant="outline"
              size="icon"
              aria-label="Decrease"
              [disabled]="calories() <= goal.min"
              (click)="decrease()"
            >
              <ng-icon name="lucideMinus" />
            </button>

            <div class="flex flex-col items-center gap-1">
              <span class="text-4xl font-semibold tabular-nums" aria-live="polite">
                {{ calories() }}
              </span>
              <span class="text-muted-foreground text-xs">Calories/day</span>
            </div>

            <button
              hlmBtn
              variant="outline"
              size="icon"
              aria-label="Increase"
              [disabled]="calories() >= goal.max"
              (click)="increase()"
            >
              <ng-icon name="lucidePlus" />
            </button>
          </div>
        </div>

        <elb-drawer-footer>
          <button elbDrawerClose hlmBtn value="submit">Submit</button>
          <button elbDrawerClose hlmBtn variant="outline">Cancel</button>
        </elb-drawer-footer>
      </elb-drawer-content>
    </ng-container>
  `,
})
export class DrawerPreview {
  protected readonly goal = { initial: 350, min: 200, max: 400, step: 10 };
  protected readonly calories = signal(this.goal.initial);

  protected decrease(): void {
    this.calories.update((value) => Math.max(this.goal.min, value - this.goal.step));
  }

  protected increase(): void {
    this.calories.update((value) => Math.min(this.goal.max, value + this.goal.step));
  }
}
