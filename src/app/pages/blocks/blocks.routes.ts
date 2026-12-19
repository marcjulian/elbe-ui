import { Routes } from '@angular/router';
import { meta } from '@elbe/ui/seo/config';

export const blocksRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('../../layouts/base.layout').then((m) => m.BaseLayout),
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./blocks.page').then((m) => m.BlocksPage),
        title: 'Blocks',
        data: {
          category: 'featured',
          ...meta({
            description:
              'Ready-to-use building blocks composed from elbe/ui and spartan/ui components.',
            ogImage: '/assets/og/blocks.webp',
          }),
        },
      },
      {
        path: 'sidebar',
        loadComponent: () => import('./blocks.page').then((m) => m.BlocksPage),
        title: 'Sidebar Blocks',
        data: {
          category: 'sidebar',
          ...meta({
            description:
              'Ready-to-use sidebar building blocks composed from elbe/ui and spartan/ui components.',
            ogImage: '/assets/og/blocks-sidebar.webp',
          }),
        },
      },
      {
        path: 'map',
        loadComponent: () => import('./blocks.page').then((m) => m.BlocksPage),
        title: 'Map Blocks',
        data: {
          category: 'map',
          ...meta({
            description:
              'Ready-to-use MapLibre map building blocks composed from elbe/ui and spartan/ui components.',
            ogImage: '/assets/og/blocks-map.webp',
          }),
        },
      },
      {
        path: 'drawer',
        loadComponent: () => import('./blocks.page').then((m) => m.BlocksPage),
        title: 'Drawer Blocks',
        data: {
          category: 'drawer',
          ...meta({
            description:
              'Ready-to-use drawer building blocks composed from elbe/ui and spartan/ui components.',
            ogImage: '/assets/og/blocks-drawer.webp',
          }),
        },
      },
    ],
  },
];
