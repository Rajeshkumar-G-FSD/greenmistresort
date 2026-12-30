/** Every resort photo for the gallery pages, built from galleryCollections in siteConfig.js. */
import { galleryCollections } from './siteConfig.js';
import { imageUrl } from './helpers.js';

const TITLES = {
  'greenmist-tea-estate-view': 'Above the Tea Slopes',
  'greenmist-entrance': 'The Entrance',
  'greenmist-courtyard': 'Courtyard & Flower Beds',
  'greenmist-rose-bedroom': 'Rose Valley-View Room',
  'greenmist-purple-bedroom': 'Purple Double Room',
  'greenmist-living-room': 'Living Room',
  'greenmist-veranda': 'The Veranda',
  'greenmist-kitchen': 'The Kitchen',
};

export const galleryPhotos = galleryCollections.flatMap((c) =>
  c.images.map((name, i) => ({
    name,
    image: imageUrl(name, 960),
    title: TITLES[name] ?? `${c.name} · photo ${i + 1}`,
    description: `${c.name} · ${c.location}`,
    collectionId: c.id,
  })));
