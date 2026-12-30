import { Minus, Plus } from 'lucide-react';
import Picture from './Picture.jsx';
import { GROUP_ROOMS, rooms, terms } from '../data/siteConfig.js';
import { inr, isGroup } from '../data/booking.js';

/**
 * Choose how many of each room.
 *   value:    { [roomId]: count }
 *   onChange: (update: (selection) => selection) => void
 *   compact:  smaller layout for the chat assistant
 */
export default function RoomPicker({ value = {}, onChange, compact = false }) {
  const step = (id, by) => onChange((cur) => ({ ...cur, [id]: Math.min(20, Math.max(0, (cur[id] ?? 0) + by)) }));
  const btn = 'flex h-9 w-9 items-center justify-center rounded-full bg-forest-100 text-forest-800 transition hover:bg-forest-200 disabled:opacity-35';

  return (
    <div className="space-y-2">
      {rooms.map((r) => {
        const n = value[r.id] ?? 0;
        return (
          <div key={r.id} className={`flex items-center gap-3 rounded-xl border bg-white transition ${compact ? 'p-2' : 'p-3'} ${n ? 'border-forest-700 ring-1 ring-forest-700' : 'border-forest-900/15'}`}>
            <span className={`${compact ? 'h-12 w-12' : 'h-14 w-20'} shrink-0 overflow-hidden rounded-lg`}>
              <Picture name={r.images[0]} alt="" sizes="80px" className="contents" imgClassName="h-full w-full object-cover" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm leading-snug font-semibold text-charcoal">{r.name}</span>
              <span className="block text-xs text-charcoal/65">{r.price != null ? `${inr(r.price)} per night` : 'Price on request'}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1">
              <button type="button" className={btn} onClick={() => step(r.id, -1)} disabled={!n} aria-label={`Remove one ${r.name}`}><Minus className="h-4 w-4" /></button>
              <span className="w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">{n}</span>
              <button type="button" className={btn} onClick={() => step(r.id, 1)} aria-label={`Add one ${r.name}`}><Plus className="h-4 w-4" /></button>
            </span>
          </div>
        );
      })}
      {isGroup(value) && (
        <p role="status" className="rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          More than {GROUP_ROOMS} rooms: {terms.items[0].text}
        </p>
      )}
    </div>
  );
}
