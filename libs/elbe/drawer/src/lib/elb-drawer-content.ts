import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { hlm } from '@spartan-ng/helm/utils';
import { DrawerBackdrop, DrawerContent, type DrawerContentProps } from '@ui-sdk/angular/drawer';
import type { ClassValue } from 'cn';
import { ElbDrawer } from './elb-drawer';
import { ElbDrawerBackdrop } from './elb-drawer-backdrop';
import { ElbDrawerHandle } from './elb-drawer-handle';

/**
 * The drawer's content. It owns the ui-sdk backdrop and content parts, the
 * default swipe handle, and projects the parts into the sheet. The content's
 * `initialFocus` and `finalFocus` are exposed as inputs.
 *
 * ```html
 * <elb-drawer-content>
 *   <elb-drawer-header>...</elb-drawer-header>
 *   <elb-drawer-footer>...</elb-drawer-footer>
 * </elb-drawer-content>
 * ```
 */
@Component({
  selector: 'elb-drawer-content',
  imports: [DrawerBackdrop, DrawerContent, ElbDrawerBackdrop, ElbDrawerHandle],
  host: { style: 'display: contents' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (_drawer.modal() === true) {
      <div *uiDrawerBackdrop elbDrawerBackdrop [class]="backdropClass()"></div>
    }

    <div *uiDrawerContent="_contentProps()" [class]="_computedSheetClass()">
      @if (_drawer.showSwipeHandle()) {
        <button elbDrawerHandle [attr.aria-label]="resizeLabel()"></button>
      }

      <div data-slot="drawer-content" [class]="_computedContentClass()">
        <ng-content />
      </div>
    </div>
  `,
})
export class ElbDrawerContent {
  protected readonly _drawer = inject(ElbDrawer);

  /** Extra classes for the sheet surface. */
  public readonly sheetClass = input<ClassValue>('');

  /** Extra classes for the content area inside the sheet. */
  public readonly contentClass = input<ClassValue>('');

  /** Extra classes for the backdrop. */
  public readonly backdropClass = input<ClassValue>('');

  /** Accessible name for the swipe handle. */
  public readonly resizeLabel = input<string>('Resize');

  /** Where focus goes when the drawer opens. */
  public readonly initialFocus = input<DrawerContentProps['initialFocus']>(undefined);

  /** Where focus goes when the drawer closes while focus is inside it. */
  public readonly finalFocus = input<DrawerContentProps['finalFocus']>(undefined);

  protected readonly _contentProps = computed<DrawerContentProps>(() => ({
    initialFocus: this.initialFocus(),
    finalFocus: this.finalFocus(),
  }));

  protected readonly _computedSheetClass = computed(() =>
    hlm(
      'group/drawer relative flex max-h-[var(--drawer-content-max-height,none)] min-h-0 flex-col text-sm outline-none',
      'bg-popover text-popover-foreground',
      // The sheet must not clip: its `after` has to paint outside of it (see below).
      'overscroll-contain select-text',
      'transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)]',
      'data-[dragging]:select-none',
      'data-[nested-open]:brightness-95',
      // Covers the gap a drag past the edge would open. `overflow` on the sheet would clip it.
      'after:pointer-events-none after:absolute after:bg-inherit after:content-[""]',
      'data-[side=bottom]:w-full data-[side=bottom]:rounded-t-xl data-[side=bottom]:border-t data-[side=bottom]:[--drawer-content-max-height:calc(100dvh-6rem)]',
      'data-[side=bottom]:after:inset-x-0 data-[side=bottom]:after:top-full data-[side=bottom]:after:h-24',
      'data-[side=top]:w-full data-[side=top]:rounded-b-xl data-[side=top]:border-b data-[side=top]:[--drawer-content-max-height:calc(100dvh-6rem)]',
      'data-[side=top]:after:inset-x-0 data-[side=top]:after:bottom-full data-[side=top]:after:h-24',
      'data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:rounded-r-xl data-[side=left]:border-r data-[side=left]:sm:max-w-sm',
      'data-[side=left]:after:inset-y-0 data-[side=left]:after:right-full data-[side=left]:after:w-24',
      'data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:rounded-l-xl data-[side=right]:border-l data-[side=right]:sm:max-w-sm',
      'data-[side=right]:after:inset-y-0 data-[side=right]:after:left-full data-[side=right]:after:w-24',
      this.sheetClass(),
    ),
  );

  protected readonly _computedContentClass = computed(() =>
    hlm(
      // Clips the projected parts, now that the sheet can't, and follows its corners.
      'flex min-h-0 flex-1 flex-col gap-4 overflow-hidden rounded-[inherit]',
      this.contentClass(),
    ),
  );
}
