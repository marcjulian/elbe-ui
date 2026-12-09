import { Routes } from '@angular/router';
import { meta } from '@elbe/ui/seo/config';

export const blocksRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('../../layouts/docs.layout').then((m) => m.DocsLayout),
    children: [
      { path: '', redirectTo: 'sidebar-nested', pathMatch: 'full' },
      {
        path: 'sidebar-nested',
        loadComponent: () =>
          import('./sidebar-nested/sidebar-nested.page').then((m) => m.SidebarNestedBlockPage),
        title: 'Sidebar Nested',
        data: {
          ...meta({
            description:
              'A nested sidebar layout with a non-collapsible icon rail for the app logo and user avatar.',
          }),
        },
      },
    ],
  },
];
