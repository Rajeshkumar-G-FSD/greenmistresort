import { motion } from 'framer-motion';
import { Navigation } from 'lucide-react';
import Picture from './Picture.jsx';
import Reveal, { staggerChild, staggerParent } from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { amenityIcons } from '../data/amenityIcons.js';
import { closestLandmarks, landmarkTypes, nearbyPhotos } from '../data/siteConfig.js';
import { directionsUrl, formatDistance } from '../data/helpers.js';

/** The closest landmarks, nearest first, with photos of the station and market. */
export default function Nearby() {
  return (
    <section id="nearby" className="section-y overflow-hidden bg-forest-50">
      <div className="container-x">
        <SectionHeading eyebrow="What's nearby" title="Town is a short walk away"
          intro="Market, station, clinics and a park, all within 1.3 km. Tap a place for directions." />
        <ul className="-mt-6 mb-12 flex flex-wrap gap-2 text-sm" aria-label="Types of landmark">
          {landmarkTypes.map((t) => (
            <li key={t.label} className="rounded-full bg-white px-4 py-2 text-charcoal/75 ring-1 ring-forest-900/10">
              {t.label} <span className="ml-1 font-semibold text-forest-800">{t.count}</span>
            </li>
          ))}
        </ul>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.ul variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
            className="divide-y divide-forest-900/10">
            {closestLandmarks.map((p) => {
              const Icon = amenityIcons[p.icon];
              return (
                <motion.li key={p.name} variants={staggerChild}>
                  <a href={directionsUrl(p.mapsQuery ?? p.name, 'Coonoor, Tamil Nadu')} target="_blank" rel="noopener noreferrer"
                    className="group flex items-center gap-4 py-3.5">
                    <Icon className="h-5 w-5 shrink-0 text-forest-600" strokeWidth={1.6} />
                    <span className="flex-1 text-charcoal/85 transition group-hover:text-forest-700">{p.name}</span>
                    <span className="text-sm font-semibold text-forest-800 tabular-nums">{formatDistance(p.distanceKm)}</span>
                    <Navigation className="h-4 w-4 text-forest-600 opacity-40 transition group-hover:opacity-100" aria-hidden />
                  </a>
                </motion.li>
              );
            })}
          </motion.ul>
          <div className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {nearbyPhotos.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <figure className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                  <Picture reveal name={p.image} alt={p.name} sizes="(min-width:1024px) 45vw, (min-width:640px) 50vw, 100vw" className="contents" imgClassName="h-full w-full object-cover" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 to-transparent p-5 pt-14 text-white">
                    <span className="font-display text-2xl">{p.name}</span>
                    <span className="text-sm font-semibold tabular-nums">{formatDistance(p.distanceKm)}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
