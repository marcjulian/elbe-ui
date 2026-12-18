export type SiteNavigationItem = {
  name: string;
  /**
   * Path relative to the group's `basePath`, e.g. `gallery` -> `/components/gallery`.
   * Use an empty string to target the group root, e.g. `/maps`.
   */
  path: string;
  /**
   * Optional fragment, e.g. `examples` resolves to `/components/drawer#examples`.
   * Kept separate from `path` because `routerLink="/components/drawer#examples"` is treated
   * as a literal path segment rather than a fragment.
   */
  fragment?: string;
  icon: string;
  description: string;
  new?: boolean;
};

export type SiteNavigationGroup = {
  title: string;
  /** Absolute route prefix shared by the group's items, e.g. `/components`. */
  basePath: string;
  items: SiteNavigationItem[];
};

export type PageNavigationItem = {
  name: string;
  path: string;
  new?: boolean;
};

/**
 * Top-level pages shared by the desktop header and the mobile site menu.
 * The header skips the home entry because the logo already links home.
 */
export const pageNavigation: PageNavigationItem[] = [
  { name: 'Home', path: '/' },
  { name: 'Components', path: '/components' },
  { name: 'Blocks', path: '/blocks', new: true },
  { name: 'Maps', path: '/maps' },
  { name: 'Tools', path: '/tools' },
];

/**
 * Resolve an item to a router link array/string.
 * Group-root items (empty `path`) must use the base path alone, otherwise
 * `[basePath, '']` produces a trailing slash (`/maps/`) that does not match
 * the route on client-side navigation.
 */
export function navigationLink(
  group: SiteNavigationGroup,
  item: SiteNavigationItem,
): string | string[] {
  return item.path ? [group.basePath, item.path] : group.basePath;
}

export const siteNavigation: SiteNavigationGroup[] = [
  {
    title: 'Components',
    basePath: '/components',
    items: [
      {
        path: 'address-autocomplete',
        name: 'Address Autocomplete',
        icon: 'lucideSearch',
        description: 'Autocomplete with Maptiler Forward Geocoding.',
      },
      {
        path: 'drawer',
        name: 'Drawer',
        icon: 'lucidePanelTopClose',
        description: 'Drawer component built with ui-sdk.',
      },
      {
        path: 'file-upload',
        name: 'File Upload',
        icon: 'lucideCloudUpload',
        description: 'File upload component built with ngx-primitives library.',
      },
      {
        path: 'gallery',
        name: 'Gallery',
        icon: 'lucideImages',
        description: 'Image gallery built with photoswipe library.',
      },
      {
        path: 'map-controls',
        name: 'Map Controls',
        icon: 'lucideMap',
        description: 'spartan/ui styled map controls.',
      },
      {
        path: 'markdown',
        name: 'Markdown',
        icon: 'lucideFileText',
        description: 'Markdown renderer built with TanStack Markdown.',
      },
    ],
  },
  {
    title: 'Maps',
    basePath: '/maps',
    items: [
      {
        path: '',
        name: 'Map',
        icon: 'lucideMap',
        description: 'MapLibre map directive.',
      },
      {
        path: 'marker',
        name: 'Marker',
        icon: 'lucideMapPin',
        description: 'Anchor HTML content to a position on the map.',
      },
      {
        path: 'popup',
        name: 'Popup',
        icon: 'lucideMessageSquare',
        description: 'Overlays anchored to a position or marker.',
      },
      {
        path: 'control',
        name: 'Controls',
        icon: 'lucideSlidersHorizontal',
        description: 'Custom and native map controls.',
      },
      {
        path: 'source',
        name: 'Source',
        icon: 'lucideLayers',
        description: 'Add GeoJSON data to the map.',
      },
      {
        path: 'image',
        name: 'Image',
        icon: 'lucideImage',
        description: 'Register images for icons, symbols and patterns.',
      },
    ],
  },
  {
    title: 'Tools',
    basePath: '/tools',
    items: [
      {
        path: 'seo',
        name: 'SEO',
        icon: 'lucideSearch',
        description: 'Route-driven titles, meta tags and canonical URLs.',
      },
      {
        path: 'theme',
        name: 'Theme',
        icon: 'lucideSunMoon',
        description: 'Light and dark themes with system preference detection.',
      },
      {
        path: 'storage',
        name: 'Storage',
        icon: 'lucideDatabase',
        description: 'Reactive adapters and signals for localStorage, sessionStorage, and cookies.',
        new: true,
      },
      {
        path: 'media-query',
        name: 'Media Query',
        icon: 'lucideMonitorSmartphone',
        description: 'Track a CSS media query as a signal.',
      },
    ],
  },
];
