import { Routes } from '@angular/router';
import { meta } from '@elbe/ui/seo/config';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home.page').then((m) => m.HomePage),
  },
  {
    path: 'components',
    loadChildren: () =>
      import('./pages/components/components.routes').then((m) => m.componentsRoutes),
  },
  {
    path: 'blocks',
    loadChildren: () => import('./pages/blocks/blocks.routes').then((m) => m.blocksRoutes),
  },
  {
    path: 'maps',
    loadChildren: () => import('./pages/maps/maps.routes').then((m) => m.mapsRoutes),
  },
  {
    path: 'labs',
    loadComponent: () => import('./layouts/docs.layout').then((m) => m.DocsLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/labs/labs.page').then((m) => m.LabsPage),
        title: 'Labs',
        data: {
          ...meta({
            description:
              'A collection of experimental components and blocks that are still in development.',
            ogImage: '/assets/og/labs.webp',
          }),
        },
      },
    ],
  },
  {
    path: 'tools',
    loadChildren: () => import('./pages/tools/tools.routes').then((m) => m.toolsRoutes),
  },
  {
    path: 'preview',
    children: [
      {
        path: 'sidebar-drawer',
        loadComponent: () =>
          import('./pages/preview/sidebar-drawer-preview.page').then(
            (m) => m.SidebarDrawerPreviewPage,
          ),
        title: 'Sidebar Drawer Preview',
      },
      {
        path: 'sidebar-nested',
        loadComponent: () =>
          import('./pages/preview/sidebar-nested-preview.page').then(
            (m) => m.SidebarNestedPreviewPage,
          ),
        title: 'Sidebar Nested Preview',
      },
    ],
    data: { ...meta({ robots: 'noindex, follow' }) },
  },

  {
    path: 'imprint',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.LegalPage),
    title: 'Imprint',
    data: {
      file: 'assets/legal/imprint.md',
      ...meta({ robots: 'noindex, follow' }),
    },
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/legal/legal.page').then((m) => m.LegalPage),
    title: 'Privacy Policy',
    data: {
      file: 'assets/legal/privacy.md',
      ...meta({ robots: 'noindex, follow' }),
    },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found.page').then((m) => m.NotFoundPage),
    title: 'Page Not Found',
    data: { ...meta({ robots: 'noindex, follow' }) },
  },
];
