import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { provideMaptilerConfig } from '@elbe/ui/address-autocomplete/config';
import { provideSeo } from '@elbe/ui/seo';
import { createLocalStorage } from '@elbe/ui/storage/local';
import { provideTheme } from '@elbe/ui/theme';
import { environment } from '../environments/environment';
import { routes } from './app.routes';
import { provideMapStyleConfig } from './map-style';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      }),
    ),
    provideClientHydration(),
    provideTheme({ storage: createLocalStorage('theme') }),
    provideSeo({
      title: 'elbe/ui - Angular UI components built with Tailwind CSS and spartan/ui',
      siteName: 'elbe/ui',
      titleTemplate: '%s | elbe/ui',
      origin: environment.appUrl,
      description: 'Angular UI components built with Tailwind CSS and spartan/ui',
      robots: 'index, follow',
      ogType: 'website',
      ogImage: '/assets/og/og.webp',
      ogImageWidth: 1200,
      ogImageHeight: 630,
      twitterCard: 'summary_large_image',
    }),
    provideMaptilerConfig({ apiKey: environment.maptilerKey }),
    provideMapStyleConfig({
      defaultStyle: 'streets',
      styles: {
        streets: {
          light: `${environment.mapLight}?key=${environment.maptilerKey}`,
          dark: `${environment.mapDark}?key=${environment.maptilerKey}`,
        },
        'satellite-hybrid': {
          light: `${environment.mapSatelliteHybrid}?key=${environment.maptilerKey}`,
          dark: `${environment.mapSatelliteHybridDark}?key=${environment.maptilerKey}`,
        },
        ocean: {
          light: `${environment.mapOcean}?key=${environment.maptilerKey}`,
          dark: `${environment.mapOceanDark}?key=${environment.maptilerKey}`,
        },
      },
    }),
  ],
};
