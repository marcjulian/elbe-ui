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
          ...meta({
            description:
              'Ready-to-use building blocks composed from elbe/ui and spartan/ui components.',
            ogImage: '/assets/og/blocks.webp',
          }),
        },
      },
    ],
  },
];
