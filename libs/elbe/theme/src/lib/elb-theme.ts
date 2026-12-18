import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  PLATFORM_ID,
  Service,
  signal,
} from '@angular/core';
import { injectThemeConfig } from './elb-theme.token';

export type Theme = 'light' | 'dark' | 'system-light' | 'system-dark';

type PersistedTheme = 'light' | 'dark';

function isPersistedTheme(value: string | null): value is PersistedTheme {
  return value === 'light' || value === 'dark';
}

@Service()
export class ElbTheme {
  private readonly _platform = inject(PLATFORM_ID);
  private readonly _document = inject(DOCUMENT);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _config = injectThemeConfig();
  private readonly _theme = signal<Theme>('system-light');

  public readonly isDark = computed(
    () => this._theme() === 'dark' || this._theme() === 'system-dark',
  );

  constructor() {
    if (!isPlatformBrowser(this._platform)) {
      return;
    }

    const view = this._document.defaultView;
    if (!view) {
      return;
    }

    const mediaQuery = view.matchMedia('(prefers-color-scheme: dark)');
    const resolveSystem = (): Theme => (mediaQuery.matches ? 'system-dark' : 'system-light');
    const storage = this._config.storage;

    const stored = storage?.get() ?? null;
    this._applyTheme(isPersistedTheme(stored) ? stored : resolveSystem());

    // Listen for system preference changes, but only apply when
    // the user hasn't made an explicit choice (system-* themes).
    const onMediaChange = ({ matches }: MediaQueryListEvent) => {
      const current = this._theme();
      if (current === 'system-light' || current === 'system-dark') {
        this._applyTheme(matches ? 'system-dark' : 'system-light');
      }
    };

    mediaQuery.addEventListener('change', onMediaChange);

    // Keep theme in sync across same-origin tabs, iframes, and same-tab writes.
    const unsubscribeStorage = storage?.subscribe((value) => {
      const next = isPersistedTheme(value) ? value : resolveSystem();
      if (this._theme() !== next) {
        this._applyTheme(next);
      }
    });

    this._destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', onMediaChange);
      unsubscribeStorage?.();
    });
  }

  setTheme(theme: Theme) {
    this._applyTheme(theme);

    const storage = this._config.storage;
    if (!storage || !isPlatformBrowser(this._platform)) {
      return;
    }

    if (theme === 'light' || theme === 'dark') {
      storage.set(theme);
    } else {
      storage.remove();
    }
  }

  toggle() {
    this.setTheme(this.isDark() ? 'light' : 'dark');
  }

  private _applyTheme(theme: Theme) {
    this._theme.set(theme);

    switch (theme) {
      case 'light':
      case 'system-light':
        this._document.documentElement.classList.remove(this._config.darkClass);
        break;
      case 'dark':
      case 'system-dark':
        this._document.documentElement.classList.add(this._config.darkClass);
        break;
    }

    // Keep the iOS browser chrome (address bar / safe areas) in sync.
    this._document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', this.isDark() ? this._config.darkColor : this._config.lightColor);
  }
}
