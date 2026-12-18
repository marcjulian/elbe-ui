import {
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  type EnvironmentProviders,
} from '@angular/core';
import { ElbTheme } from './elb-theme';
import { provideThemeConfig, type ThemeConfig, type ThemeConfigFactory } from './elb-theme.token';

/**
 * Registers the theme config and eagerly initializes `ElbTheme` so theme
 * syncing (system preference, cross-tab, and same-origin iframes) is active
 * even on routes that do not inject `ElbTheme` directly.
 */
export function provideTheme(
  config?: Partial<ThemeConfig> | ThemeConfigFactory,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    ...(config ? [provideThemeConfig(config)] : []),
    provideEnvironmentInitializer(() => {
      inject(ElbTheme);
    }),
  ]);
}
