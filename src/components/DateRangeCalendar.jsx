import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fromISO, nightsOf, toISO, todayISO } from '../lib/dates.js';
import { plural } from '../data/booking.js';

const WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const MAX_NIGHTS = 30;

/**
 * Month calendar for picking check-in and check-out ('YYYY-MM-DD', '' = not chosen).
 * It does not know which nights are free: the resort confirms that on WhatsApp.
 */
export default function DateRangeCalendar({ checkIn, checkOut, onChange, compact = false }) {
  const today = todayISO();
  const [month, setMonth] = useState(() => { const d = fromISO(checkIn || today); return new Date(d.getFullYear(), d.getMonth(), 1); });

  const days = useMemo(() => {
    const y = month.getFullYear(), m = month.getMonth();
    const lead = (month.getDay() + 6) % 7; // Monday first
    return [...Array(lead).fill(null), ...Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => toISO(new Date(y, m, i + 1)))];
  }, [month]);

  const pick = (iso) => {
    const closes = checkIn && !checkOut && iso > checkIn && nightsOf(checkIn, iso).length <= MAX_NIGHTS;
    onChange(closes ? { checkIn, checkOut: iso } : { checkIn: iso, checkOut: '' });
  };
  const now = fromISO(today);
  const atFirstMonth = month <= new Date(now.getFullYear(), now.getMonth(), 1);
  const shift = (n) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <div className={`rounded-2xl border border-forest-900/10 bg-white ${compact ? 'p-2.5' : 'p-4'}`}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} disabled={atFirstMonth} aria-label="Previous month"
          className="rounded-full p-2 text-forest-800 hover:bg-forest-50 disabled:opacity-30"><ChevronLeft className="h-4 w-4" /></button>
        <p className="text-sm font-semibold text-charcoal" aria-live="polite">{month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
        <button type="button" onClick={() => shift(1)} aria-label="Next month"
          className="rounded-full p-2 text-forest-800 hover:bg-forest-50"><ChevronRight className="h-4 w-4" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEK.map((w) => <span key={w} className="pb-1 text-[11px] font-semibold text-charcoal/60">{w}</span>)}
        {days.map((iso, i) => {
          if (!iso) return <span key={`x${i}`} />;
          const end = iso === checkIn || iso === checkOut;
          const inRange = checkIn && checkOut && iso > checkIn && iso < checkOut;
          return (
            <button key={iso} type="button" disabled={iso < today} onClick={() => pick(iso)} aria-pressed={end}
              aria-label={fromISO(iso).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              className={`rounded-lg font-medium tabular-nums transition disabled:text-charcoal/25 ${compact ? 'h-9 text-[13px]' : 'h-11 text-sm'} ${
                end ? 'bg-forest-800 text-white shadow' : inRange ? 'bg-forest-100 text-forest-900' : 'text-charcoal enabled:hover:bg-forest-50'}`}>
              {fromISO(iso).getDate()}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-xs font-medium text-forest-700" aria-live="polite">
        {!checkIn ? 'Tap your check-in date.' : !checkOut ? 'Now tap your check-out date.'
          : `${plural(nightsOf(checkIn, checkOut).length, 'night')} selected. Tap another date to change.`}
      </p>
    </div>
  );
}
