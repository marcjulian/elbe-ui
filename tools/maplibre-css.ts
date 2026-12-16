import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import postcss, { type ChildNode, type Declaration, type Root } from 'postcss';
import prettier from 'prettier';

/**
 * Splits `maplibre-gl/dist/maplibre-gl.css` into feature and purpose specific stylesheets.
 *
 * Features:
 * - `core`: map container, canvas, interaction and overlays
 * - `controls`: control positions, buttons, icons and scale
 * - `attribution`: logo and attribution
 * - `popups`: popup container, tip, content and close button
 * - `markers`: marker positioning
 * - `geolocation`: user location dot and accuracy circle
 *
 * Each feature is split into `-layout.css` (positioning, sizing, interaction, motion)
 * and `-theme.css` (colors, backgrounds, borders, spacing, typography, shadows).
 * Embedded SVG icons are emitted into `maplibre-icons-<type>.css` files so unused
 * control or logo icons can be left out. A feature `.css` file imports its layout,
 * theme and icon files, and `maplibre.css` imports everything.
 */

const source = resolve(process.cwd(), 'node_modules/maplibre-gl/dist/maplibre-gl.css');
const outDir = resolve(process.cwd(), 'libs/map/styles');
const maplibreDir = resolve(outDir, 'maplibre');

const LAYOUT_PROPERTIES = new Set([
  'align-items',
  'align-self',
  'animation',
  '-webkit-touch-callout',
  'bottom',
  'box-sizing',
  'clear',
  'content',
  'cursor',
  'display',
  'flex-direction',
  'float',
  'height',
  'inset',
  'justify-content',
  'left',
  'max-height',
  'max-width',
  'min-height',
  'min-width',
  'overflow',
  'pointer-events',
  'position',
  'right',
  'top',
  'touch-action',
  'transform',
  'transition',
  '-moz-user-select',
  '-webkit-user-select',
  'user-select',
  'visibility',
  'white-space',
  'width',
  'will-change',
  'z-index',
]);

const THEME_PROPERTIES = new Set([
  'appearance',
  '-webkit-appearance',
  '-moz-appearance',
  'background',
  'background-color',
  'background-image',
  'background-position',
  'background-repeat',
  'border',
  'border-bottom',
  'border-bottom-color',
  'border-bottom-left-radius',
  'border-bottom-right-radius',
  'border-color',
  'border-left',
  'border-left-color',
  'border-radius',
  'border-right',
  'border-right-color',
  'border-style',
  'border-top',
  'border-top-color',
  'border-top-left-radius',
  'border-top-right-radius',
  'border-width',
  'box-shadow',
  'color',
  'font',
  'font-size',
  'line-height',
  'list-style',
  'margin',
  'opacity',
  'outline',
  'padding',
  'text-decoration',
  '-webkit-tap-highlight-color',
]);

const features = [
  'maplibre-core',
  'maplibre-controls',
  'maplibre-attribution',
  'maplibre-popups',
  'maplibre-markers',
  'maplibre-geolocation',
] as const;

const iconGroups = [
  'maplibre-icons-navigation',
  'maplibre-icons-fullscreen',
  'maplibre-icons-globe',
  'maplibre-icons-terrain',
  'maplibre-icons-geolocate',
  'maplibre-icons-attribution',
  'maplibre-icons-logo',
] as const;

const iconAggregates = {
  'maplibre-controls': [
    'maplibre-icons-navigation',
    'maplibre-icons-fullscreen',
    'maplibre-icons-globe',
    'maplibre-icons-terrain',
    'maplibre-icons-geolocate',
  ],
  'maplibre-attribution': ['maplibre-icons-attribution', 'maplibre-icons-logo'],
} as const;

type Feature = (typeof features)[number];
type IconGroup = (typeof iconGroups)[number];
type Concern = 'layout' | 'theme';
type ContainerKey = `${Feature}-${Concern}` | IconGroup;

const concerns: Concern[] = ['layout', 'theme'];
const containerKeys: ContainerKey[] = [
  ...features.flatMap((feature) => [`${feature}-layout`, `${feature}-theme`] as ContainerKey[]),
  ...iconGroups,
];

function classifyDeclaration(declaration: Declaration): Concern | 'icon' {
  const { prop, value } = declaration;
  if (prop === 'background-image' && value.includes('data:image')) {
    return 'icon';
  }
  if (LAYOUT_PROPERTIES.has(prop)) {
    return 'layout';
  }
  if (THEME_PROPERTIES.has(prop)) {
    return 'theme';
  }

  throw new Error(
    `Unclassified CSS property "${prop}" on "${declaration.parent?.toString().slice(0, 120)}"`,
  );
}

function splitSelectors(selector: string): string[] {
  const parts: string[] = [];
  let start = 0;
  let depth = 0;
  let quote: string | null = null;

  for (let index = 0; index < selector.length; index++) {
    const char = selector[index];
    if (quote) {
      if (char === quote && selector[index - 1] !== '\\') {
        quote = null;
      }
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '(' || char === '[') {
      depth++;
    } else if (char === ')' || char === ']') {
      depth--;
    } else if (char === ',' && depth === 0) {
      parts.push(selector.slice(start, index).trim());
      start = index + 1;
    }
  }

  parts.push(selector.slice(start).trim());
  return parts;
}

function classifySelector(selector: string): Feature {
  if (selector.includes('.maplibregl-popup')) {
    return 'maplibre-popups';
  }
  if (selector.includes('.maplibregl-marker')) {
    return 'maplibre-markers';
  }
  if (selector.includes('.maplibregl-user-location')) {
    return 'maplibre-geolocation';
  }
  if (
    selector.includes('.maplibregl-ctrl-attrib') ||
    selector.includes('.maplibregl-attrib-empty') ||
    selector.includes('.maplibregl-ctrl-logo')
  ) {
    return 'maplibre-attribution';
  }
  if (selector.includes('.maplibregl-ctrl')) {
    return 'maplibre-controls';
  }
  if (
    /\.maplibregl-(?:map|canvas|canvas-container|crosshair|interactive|boxzoom|cooperative-gesture-screen|mobile-message|desktop-message|pseudo-fullscreen)/.test(
      selector,
    )
  ) {
    return 'maplibre-core';
  }

  throw new Error(`Unclassified CSS selector "${selector}"`);
}

function classifyIconGroup(selector: string): IconGroup {
  if (selector.includes('.maplibregl-ctrl-logo')) {
    return 'maplibre-icons-logo';
  }
  if (selector.includes('.maplibregl-ctrl-attrib')) {
    return 'maplibre-icons-attribution';
  }
  if (
    selector.includes('.maplibregl-ctrl-zoom-in') ||
    selector.includes('.maplibregl-ctrl-zoom-out') ||
    selector.includes('.maplibregl-ctrl-compass')
  ) {
    return 'maplibre-icons-navigation';
  }
  if (
    selector.includes('.maplibregl-ctrl-fullscreen') ||
    selector.includes('.maplibregl-ctrl-shrink')
  ) {
    return 'maplibre-icons-fullscreen';
  }
  if (selector.includes('.maplibregl-ctrl-globe')) {
    return 'maplibre-icons-globe';
  }
  if (selector.includes('.maplibregl-ctrl-terrain')) {
    return 'maplibre-icons-terrain';
  }
  if (selector.includes('.maplibregl-ctrl-geolocate')) {
    return 'maplibre-icons-geolocate';
  }

  throw new Error(`Unclassified CSS icon selector "${selector}"`);
}

function classifyKeyframes(name: string): Feature {
  if (name.includes('user-location')) {
    return 'maplibre-geolocation';
  }
  if (name.includes('maplibregl-spin')) {
    return 'maplibre-controls';
  }

  throw new Error(`Unclassified CSS keyframes "${name}"`);
}

function createRoots(): Record<ContainerKey, Root> {
  return Object.fromEntries(containerKeys.map((key) => [key, postcss.root()])) as Record<
    ContainerKey,
    Root
  >;
}

function processNodes(nodes: ChildNode[], roots: Record<ContainerKey, Root>) {
  for (const node of nodes) {
    if (node.type === 'comment') {
      continue;
    }

    if (node.type === 'atrule') {
      if (node.name === 'keyframes') {
        roots[`${classifyKeyframes(node.params)}-layout`].append(node.clone());
        continue;
      }

      if (!node.nodes) {
        roots['maplibre-core-layout'].append(node.clone());
        continue;
      }

      const inner = createRoots();
      processNodes(node.nodes, inner);

      for (const key of containerKeys) {
        const children = inner[key].nodes;
        if (!children.length) {
          continue;
        }

        const atRule = postcss.atRule({ name: node.name, params: node.params });
        atRule.append(...children);
        roots[key].append(atRule);
      }
      continue;
    }

    if (node.type !== 'rule') {
      throw new Error(`Unsupported CSS node type "${node.type}"`);
    }

    const selectorsByFeature = new Map<Feature, string[]>();
    for (const selector of splitSelectors(node.selector)) {
      const feature = classifySelector(selector);
      const selectors = selectorsByFeature.get(feature) ?? [];
      selectors.push(selector);
      selectorsByFeature.set(feature, selectors);
    }

    const declarations: Record<Concern, Declaration[]> = {
      layout: [],
      theme: [],
    };
    const iconDeclarations: Declaration[] = [];

    for (const child of node.nodes) {
      if (child.type === 'comment') {
        continue;
      }
      if (child.type !== 'decl') {
        throw new Error(`Unsupported CSS node type "${child.type}" inside "${node.selector}"`);
      }

      const target = classifyDeclaration(child);
      if (target === 'icon') {
        iconDeclarations.push(child.clone());
      } else {
        declarations[target].push(child.clone());
      }
    }

    if (iconDeclarations.length) {
      const iconGroup = classifyIconGroup(node.selector);
      const rule = postcss.rule({ selector: node.selector });
      rule.append(...iconDeclarations);
      roots[iconGroup].append(rule);
    }

    for (const [feature, selectors] of selectorsByFeature) {
      for (const concern of concerns) {
        const decls = declarations[concern];
        if (!decls.length) {
          continue;
        }

        const rule = postcss.rule({ selector: selectors.join(', ') });
        rule.append(...decls);
        roots[`${feature}-${concern}`].append(rule);
      }
    }
  }
}

const HEADER =
  '/* Generated by tools/maplibre-css.ts from maplibre-gl/dist/maplibre-gl.css. Do not edit. */';

function stringify(root: Root) {
  return root.nodes.map((node) => node.toString()).join('\n\n');
}

async function format(css: string) {
  return prettier.format(`${HEADER}\n\n${css}`, {
    parser: 'css',
    printWidth: 100,
    singleQuote: true,
  });
}

async function writeCss(file: string, css: string) {
  writeFileSync(file, await format(css));
  console.log(`  \x1b[2m\x1b[32m✓\x1b[0m\x1b[2m ${file}\x1b[0m`);
}

function imports(files: readonly string[]) {
  return `${files.map((file) => `@import './${file}.css';`).join('\n')}\n`;
}

async function main() {
  const root = createRoots();
  processNodes(postcss.parse(readFileSync(source, 'utf8')).nodes, root);

  mkdirSync(maplibreDir, { recursive: true });

  for (const feature of features) {
    for (const concern of concerns) {
      await writeCss(
        resolve(maplibreDir, `${feature}-${concern}.css`),
        stringify(root[`${feature}-${concern}`]),
      );
    }
  }

  for (const iconGroup of iconGroups) {
    await writeCss(resolve(maplibreDir, `${iconGroup}.css`), stringify(root[iconGroup]));
  }

  for (const [feature, groups] of Object.entries(iconAggregates)) {
    await writeCss(resolve(maplibreDir, `${feature}-icons.css`), imports(groups));
  }

  for (const feature of features) {
    const files = [`${feature}-layout`, `${feature}-theme`];
    if (feature in iconAggregates) {
      files.push(`${feature}-icons`);
    }
    await writeCss(resolve(maplibreDir, `${feature}.css`), imports(files));
  }

  await writeCss(
    resolve(maplibreDir, 'maplibre.css'),
    imports([
      ...features.map((feature) => `${feature}-layout`),
      ...features.map((feature) => `${feature}-theme`),
      ...iconGroups,
    ]),
  );

  await writeCss(
    resolve(outDir, 'layout.css'),
    imports(features.map((feature) => `maplibre/${feature}-layout`)),
  );

  await writeCss(
    resolve(outDir, 'theme.css'),
    imports(features.map((feature) => `maplibre/${feature}-theme`)),
  );

  await writeCss(
    resolve(outDir, 'icons.css'),
    imports(iconGroups.map((iconGroup) => `maplibre/${iconGroup}`)),
  );

  await writeCss(resolve(outDir, 'index.css'), imports(['maplibre/maplibre']));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
