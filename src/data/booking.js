/**
 * Room selection, price estimate and WhatsApp message, shared by the booking
 * form and the booking assistant so both always agree.
 * A selection is an object of room id → number of rooms, e.g. { 'rose-room': 2 }.
 */
import { fromISO, nightsOf } from '../lib/dates.js';
import { GROUP_ROOMS, meals, property, rooms } from './siteConfig.js';

export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
export const nightsBetween = (checkIn, checkOut) => nightsOf(checkIn, checkOut).length;
export const fmtDate = (iso) =>
  iso ? fromISO(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

const chosenRooms = (sel) => rooms.filter((r) => sel[r.id] > 0).map((r) => ({ ...r, count: sel[r.id] }));
export const countRooms = (sel = {}) => Object.values(sel).reduce((a, b) => a + b, 0);
export const isGroup = (sel) => countRooms(sel) > GROUP_ROOMS;
export const describeRooms = (sel = {}) => chosenRooms(sel).map((r) => `${r.count} × ${r.name}`).join(', ');
export const describeMeals = (ids = []) => meals.filter((m) => ids.includes(m.id)).map((m) => m.name).join(', ');

/** Total for the stay, or null while any chosen room has no price or dates are missing. */
export function estimate(sel = {}, nights = 0) {
  const chosen = chosenRooms(sel);
  if (!chosen.length || !nights || chosen.some((r) => r.price == null)) return null;
  return chosen.reduce((sum, r) => sum + r.price * r.count * nights, 0);
}

/** WhatsApp-formatted booking message (uses *bold*). */
export function buildBookingMessage(d) {
  const nights = nightsBetween(d.checkIn, d.checkOut);
  const total = estimate(d.rooms, nights);
  return [
    `Hello ${property.fullName}! I would like to make a booking.`,
    '',
    `*Name:* ${d.name}`,
    `*Phone:* ${d.phone}`,
    Boolean(d.email) && `*Email:* ${d.email}`,
    `*Rooms:* ${describeRooms(d.rooms)}`,
    `*Total guests:* ${d.guests}`,
    `*Check-in:* ${fmtDate(d.checkIn)}`,
    `*Check-out:* ${fmtDate(d.checkOut)} (${plural(nights, 'night')})`,
    `*Meals:* ${describeMeals(d.meals) || 'None'}`,
    Boolean(d.notes) && `*Notes:* ${d.notes}`,
    '',
    total != null && `*Estimated room total:* ${inr(total)}`,
    'Please confirm availability and the price.',
    'I have read the policies on your website.',
  ].filter((r) => typeof r === 'string').join('\n');
}

/** Opens the booking assistant from anywhere (optionally with a room preselected). */
export const openAssistant = (detail = {}) => window.dispatchEvent(new CustomEvent('open-booking-assistant', { detail }));
