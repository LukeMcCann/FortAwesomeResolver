import { library, findIconDefinition, type IconDefinition, type IconLookup } from '@fortawesome/fontawesome-svg-core';
import * as SolidIcons from '@fortawesome/pro-solid-svg-icons';

// Preload all solid icons into the FontAwesome library (done once)
const allSolid = Object.values(SolidIcons).filter(
  (icon): icon is IconDefinition => icon && typeof icon === 'object' && 'iconName' in icon && 'prefix' in icon,
);
library.add(...allSolid);

const STYLE_PREFIXES: Record<string, IconLookup['prefix']> = {
  duotone: 'fad',
  light: 'fal',
  regular: 'far',
  'sharp-solid': 'fass',
  solid: 'fas',
  thin: 'fat',
};

/**
 * Resolves a FontAwesome icon definition dynamically from a string name.
 *
 * This helper normalises various input formats (camelCase, PascalCase, kebab-case, snake_case,
 * with or without the `fa` prefix) and optional style prefixes (e.g., `solid:chart-pie`, `regular/file`).
 * It supports all solid icons by default (preloaded into the FontAwesome library), and can resolve
 * to other style sets if you extend `STYLE_PREFIXES` and preload the relevant icon packs.
 *
 * @param iconName - The icon name to resolve. Can be provided in formats such as:
 * - `faChartPie`
 * - `chartPie`
 * - `chart-pie`
 * - `chart_pie`
 * - `solid:chart-pie`
 * - `regular/file`
 *
 * @returns The resolved FontAwesome IconDefinition, or `undefined` if not found.
 *
 * @example
 * ```ts
  import { getIcon } from './icons';
    Standard FA name with prefix
  const icon1 = getIcon('faChartPie');
  result: faChartPie IconDefinition
    PascalCase without prefix
  const icon2 = getIcon('chartPie');
  result: faChartPie IconDefinition
    Kebab-case
  const icon3 = getIcon('chart-pie');
  result: faChartPie IconDefinition
    With style prefix
  const icon4 = getIcon('regular:file');
  result: faFile (regular) IconDefinition
    Unknown icon
  const icon5 = getIcon('nonexistentIcon');
  result: undefined
 * ```
 */
export const getIcon = (iconName: string): IconDefinition | undefined => {
  if (!iconName) {
    return undefined;
  }

  let prefix: IconLookup['prefix'] = 'fas';
  let name = iconName.trim();

  const styleMatch = name.match(/^([a-z-]+)[:/](.+)$/i);
  if (styleMatch) {
    const [, styleStr, rest] = styleMatch;
    prefix = STYLE_PREFIXES[styleStr.toLowerCase()] ?? 'fas';
    name = rest;
  }

  name = name.replace(/^fa(?=[A-Z])/, '');

  name = name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[_\s]+/g, '-')
    .toLowerCase();

  try {
    return findIconDefinition({ iconName: name as IconLookup['iconName'], prefix });
  } catch {
    return undefined;
  }
};
