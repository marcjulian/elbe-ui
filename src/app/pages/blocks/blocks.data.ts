import { config } from '../../config';

export type BlockCategory = 'featured' | 'sidebar' | 'map' | 'drawer';

export type Block = {
  name: string;
  title: string;
  description: string;
  source: string;
  categories: Exclude<BlockCategory, 'featured'>[];
  featured?: boolean;
};

export type BlockTab = {
  id: BlockCategory;
  label: string;
  route: string[];
};

export const BLOCK_TABS: BlockTab[] = [
  { id: 'featured', label: 'Featured', route: ['/blocks'] },
  { id: 'sidebar', label: 'Sidebar', route: ['/blocks', 'sidebar'] },
  { id: 'map', label: 'Map', route: ['/blocks', 'map'] },
  { id: 'drawer', label: 'Drawer', route: ['/blocks', 'drawer'] },
];

export const BLOCKS: Block[] = [
  {
    name: 'sidebar-nested',
    title: 'Sidebar Nested',
    description:
      'A nested sidebar layout with a small, non-collapsible icon rail. The rail keeps the app logo and user avatar visible while the main sidebar collapses to icons, and it is included in the mobile sheet.',
    source: `${config.github}/tree/main/src/app/pages/preview/sidebar-nested-preview.page.ts`,
    categories: ['sidebar'],
    featured: true,
  },
  {
    name: 'sidebar-drawer',
    title: 'Sidebar Drawer',
    description:
      'The sidebar layout with a drawer instead of a sheet on mobile, matching the navigation across screen sizes.',
    source: `${config.github}/tree/main/src/app/pages/preview/sidebar-drawer-preview.page.ts`,
    categories: ['sidebar', 'drawer'],
    featured: true,
  },
  {
    name: 'map-marker-drawer',
    title: 'Map Marker Drawer',
    description:
      'A map where clicking a marker highlights the pin and opens a non-modal side sheet on desktop or a three-stop bottom drawer (20%, 50%, 80%) on mobile instead of a MapLibre popup.',
    source: `${config.github}/tree/main/src/app/pages/preview/map-marker-drawer-preview.page.ts`,
    categories: ['map', 'drawer'],
    featured: true,
  },
];

export function blocksForCategory(category: BlockCategory): Block[] {
  if (category === 'featured') {
    return BLOCKS.filter((block) => block.featured);
  }
  return BLOCKS.filter((block) => block.categories.includes(category));
}
