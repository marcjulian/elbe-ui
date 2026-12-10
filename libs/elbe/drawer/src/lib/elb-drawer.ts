import { booleanAttribute, computed, Directive, inject, input } from '@angular/core';
import { Drawer } from '@ui-sdk/angular/drawer';

/**
 * The drawer root. It wraps the ui-sdk `uiDrawer` directive and exposes its
 * inputs and outputs, so `[(open)]`, `side` and `snapPoints` work directly on
 * the container.
 *
 * ```html
 * <ng-container elbDrawer [(open)]="open" side="bottom">
 *   <button elbDrawerTrigger>Open</button>
 *   <elb-drawer-content>...</elb-drawer-content>
 * </ng-container>
 * ```
 */
@Directive({
  selector: '[elbDrawer]',
  exportAs: 'elbDrawer',
  hostDirectives: [
    {
      directive: Drawer,
      inputs: [
        'open',
        'defaultOpen',
        'modal',
        'dismissible',
        'closeOnOutsidePress',
        'controller',
        'snapPoints',
        'snapPoint',
        'defaultSnapPoint',
        'side',
        'modalAbove',
        'driver',
        'expandOnScroll',
        'physics',
        'themeColor',
        'preventEdgeSwipe',
        'persistentElements',
        'pendingAnnouncement',
        'container',
        'debug',
      ],
      outputs: [
        'openChange',
        'openChangeComplete',
        'beforeOpenChange',
        'dismissAttempt',
        'beforePayloadChange',
        'payloadChange',
        'snapPointChange',
        'beforeSnapPointChange',
      ],
    },
  ],
})
export class ElbDrawer {
  private readonly _drawer = inject(Drawer);

  public readonly modal = computed<boolean | 'trap-focus'>(() => this._drawer.modal() ?? true);

  /** Renders the content's default swipe handle. */
  public readonly showSwipeHandle = input<boolean, unknown>(false, {
    transform: booleanAttribute,
  });

  /** Opens the drawer. */
  public open(): void {
    void this._drawer.handle.api.open();
  }

  /** Closes the drawer. */
  public close(): void {
    this._drawer.handle.api.close();
  }
}
