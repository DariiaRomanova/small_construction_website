import fences from '../assets/images/service-fence-modern.png';
import wells from '../assets/images/service-wells.png';
import stone from '../assets/images/service-stone.png';
import paths from '../assets/images/service-paths.png';
import drainage from '../assets/images/service-drainage-result.png';
import clearingBefore from '../assets/images/clearing-before.webp';
import clearingAfter from '../assets/images/clearing-after.webp';
export { clearingBefore, clearingAfter };
export { default as drainageInstallationImage } from '../assets/images/service-drainage.png';
import trees from '../assets/images/service-trees.png';
import stumps from '../assets/images/service-stumps.png';
import type { ImageMetadata } from 'astro';
import type { ServiceId } from './types';

// General service illustrations, separate from the registry of completed projects.
export const serviceImages = {
  fences,
  wells,
  stone,
  paths,
  drainage,
  clearing: clearingAfter,
  trees,
  stumps,
} satisfies Record<ServiceId, ImageMetadata>;
