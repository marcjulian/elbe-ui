import { afterNextRender, DestroyRef, DOCUMENT, inject, signal, type Signal } from '@angular/core';

/**
 * Tracks a CSS media query as a signal.
 *
 * ```ts
 * protected readonly isDesktop = injectMediaQuery('(min-width: 768px)');
 * ```
 *
 * Starts as `false` and syncs after the first render, so it is safe on the
 * server and during hydration.
 */
export function injectMediaQuery(query: string): Signal<boolean> {
  const document = inject(DOCUMENT);
  const destroyRef = inject(DestroyRef);

  const matches = signal(false);

  let removeListener: (() => void) | undefined;

  afterNextRender({
    read: () => {
      const view = document.defaultView;

      if (!view || typeof view.matchMedia !== 'function') {
        return;
      }

      const media = view.matchMedia(query);
      matches.set(media.matches);

      const onChange = (event: MediaQueryListEvent) => matches.set(event.matches);

      media.addEventListener('change', onChange);
      removeListener = () => media.removeEventListener('change', onChange);
    },
  });

  destroyRef.onDestroy(() => removeListener?.());

  return matches.asReadonly();
}
