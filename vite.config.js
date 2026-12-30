import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { copyFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { property, seo, contact } from './src/data/siteConfig.js';

/** Injects LodgingBusiness structured data built only from verified config values. */
function structuredData() {
  return {
    name: 'structured-data',
    transformIndexHtml(html) {
      const address = {
        '@type': 'PostalAddress',
        addressLocality: property.locality,
        addressRegion: property.state,
        addressCountry: 'IN',
        ...(property.streetAddress && { streetAddress: property.streetAddress }),
        ...(property.postalCode && { postalCode: property.postalCode }),
      };
      const data = {
        '@context': 'https://schema.org',
        '@type': 'LodgingBusiness',
        name: property.fullName,
        description: seo.description,
        ...(seo.siteUrl && {
          url: seo.siteUrl,
          image: `${seo.siteUrl}/images/optimized/${property.heroImage}-1600.webp`,
          logo: `${seo.siteUrl}/images/brand/logo-384.png`,
        }),
        address,
        ...(contact.phone && { telephone: contact.phone }),
        ...(contact.email && { email: contact.email }),
      };
      return html.replace(
        '</head>',
        `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n  </head>`
      );
    },
  };
}

/** Full-size source PNGs are only inputs for `npm run images`; keep them out of the deploy. */
function dropOriginals() {
  let outDir;
  return {
    name: 'drop-original-images',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    async closeBundle() { await rm(path.join(outDir, 'images/original'), { recursive: true, force: true }); },
  };
}

/**
 * Copies index.html into gallery/ and galleryview/ so those pages open
 * even when the server ignores .htaccess (or it wasn't uploaded).
 */
const PAGES = ['gallery', 'galleryview'];
function pageFolders() {
  let outDir;
  return {
    name: 'page-folders',
    apply: 'build',
    configResolved(c) { outDir = path.resolve(c.root, c.build.outDir); },
    async closeBundle() {
      for (const page of PAGES) {
        await mkdir(path.join(outDir, page), { recursive: true });
        await copyFile(path.join(outDir, 'index.html'), path.join(outDir, page, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData(), dropOriginals(), pageFolders()],
});
