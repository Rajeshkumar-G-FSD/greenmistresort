import { useId } from 'react';
import { Info, Star } from 'lucide-react';
import { property } from '../data/siteConfig.js';

/** Gold stars with the "provided by the property" note on hover, focus or tap. */
export default function StarRating({ className = '', light = false }) {
  const id = useId();
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="flex gap-0.5" role="img" aria-label={`${property.stars} stars out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} aria-hidden className={`h-4 w-4 ${n <= property.stars ? 'fill-sun text-sun' : light ? 'text-white/40' : 'text-charcoal/25'}`} />
        ))}
      </span>
      <span className={`text-sm ${light ? 'text-white/75' : 'text-charcoal/65'}`}>{property.stars} stars out of 5</span>
      <span className="group relative flex">
        <button type="button" aria-label="About this rating" aria-describedby={id} className={`rounded-full p-1 ${light ? 'text-white/60' : 'text-charcoal/50'}`}>
          <Info className="h-4 w-4" />
        </button>
        <span id={id} role="tooltip"
          className="pointer-events-none absolute top-full right-0 z-20 mt-2 w-60 rounded-xl bg-forest-950 p-3 text-xs leading-relaxed text-white opacity-0 shadow-xl transition group-focus-within:opacity-100 group-hover:opacity-100 sm:right-auto sm:left-0">
          {property.starsNote}
        </span>
      </span>
    </div>
  );
}
