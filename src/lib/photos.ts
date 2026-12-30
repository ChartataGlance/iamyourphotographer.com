import type { ImageMetadata } from 'astro';

// Every image under src/photos/<folder>/ is picked up automatically at build time.
// Files are sorted by name, so prefix with 01-, 02- … to control order.
const all = import.meta.glob<{ default: ImageMetadata }>(
  '../photos/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export type Photo = { src: ImageMetadata; alt: string; name: string };

function altFrom(file: string): string {
  const base = file.replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : 'Photograph';
}

export function photos(folder: string): Photo[] {
  return Object.entries(all)
    .filter(([path]) => path.includes(`/photos/${folder}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => {
      const name = path.split('/').pop()!;
      return { src: mod.default, alt: altFrom(name), name };
    });
}
