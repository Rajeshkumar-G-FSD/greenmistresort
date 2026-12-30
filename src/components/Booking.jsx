import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import Picture from './Picture.jsx';
import Reveal from './Reveal.jsx';
import { Fold, Heading, Subtitle } from './AnimatedText.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import MealPicker from './MealPicker.jsx';
import DateRangeCalendar from './DateRangeCalendar.jsx';
import RoomPicker from './RoomPicker.jsx';
import TermsModal from './TermsModal.jsx';
import { contact } from '../data/siteConfig.js';
import { NAME_ERROR, PHONE_DIGITS, PHONE_ERROR, PHONE_LETTERS_ERROR, PHONE_MAX_ERROR, TRANSIENT_WARNINGS, cleanName, cleanPhone, isValidName, isValidPhone, nameHasInvalid, telUrl, whatsappUrl } from '../data/helpers.js';
import { buildBookingMessage, countRooms, estimate, fmtDate, inr, nightsBetween, openAssistant, plural } from '../data/booking.js';


const MAX_GUESTS = 30;
const initial = {
  name: '', mobile: '', email: '', checkIn: '', checkOut: '',
  rooms: {}, guests: 2, meals: [], requests: '',
};

export default function Booking({ selectedRoom }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  // Terms popup before sending: 'whatsapp' | 'email' | 'view' (read only) | null
  const [terms, setTerms] = useState(null);

  // "Check Availability" on a room card adds one of that room
  useEffect(() => {
    if (selectedRoom) setForm((f) => (f.rooms[selectedRoom] ? f : { ...f, rooms: { ...f.rooms, [selectedRoom]: 1 } }));
  }, [selectedRoom]);

  const nights = nightsBetween(form.checkIn, form.checkOut);
  const total = estimate(form.rooms, nights);

  const setRooms = (update) => {
    setForm((f) => ({ ...f, rooms: update(f.rooms) }));
    setErrors((er) => ({ ...er, rooms: undefined }));
  };
  const setDates = ({ checkIn, checkOut }) => {
    setForm((f) => ({ ...f, checkIn, checkOut }));
    setErrors((er) => ({ ...er, checkIn: undefined, checkOut: undefined }));
  };

  const set = (k) => (e) => {
    let v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    // Name: letters only. Mobile: digits only, max 10. Blocked characters show a warning.
    if (k === 'name' || k === 'mobile') {
      let next, warning;
      if (k === 'name') {
        next = cleanName(v);
        warning = nameHasInvalid(v) ? NAME_ERROR : undefined;
      } else {
        const typedExtra = v.replace(/\D/g, '').length > PHONE_DIGITS && form.mobile.length === PHONE_DIGITS;
        next = typedExtra ? form.mobile : cleanPhone(v);
        warning = /[^\d\s+()-]/.test(v) ? PHONE_LETTERS_ERROR : typedExtra ? PHONE_MAX_ERROR : undefined;
      }
      setForm((f) => ({ ...f, [k]: next }));
      // keep a showing warning until it fades; replace any submit error
      setErrors((er) => ({ ...er, [k]: warning ?? (TRANSIENT_WARNINGS.has(er[k]) ? er[k] : undefined) }));
      return;
    }
    setForm((f) => {
      const next = { ...f, [k]: v };
      return next;
    });
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  // Typing warnings fade after 3 seconds
  useEffect(() => {
    const keys = ['name', 'mobile'].filter((k) => TRANSIENT_WARNINGS.has(errors[k]));
    if (!keys.length) return undefined;
    const t = setTimeout(() => setErrors((er) => {
      const next = { ...er };
      keys.forEach((k) => { if (TRANSIENT_WARNINGS.has(next[k])) next[k] = undefined; });
      return next;
    }), 3000);
    return () => clearTimeout(t);
  }, [errors.name, errors.mobile]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    else if (!isValidName(form.name)) e.name = NAME_ERROR;
    if (!form.mobile) e.mobile = 'Please enter your mobile number';
    else if (!isValidPhone(form.mobile)) e.mobile = `${PHONE_ERROR} You entered ${form.mobile.length}.`;
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email';
    if (!countRooms(form.rooms)) e.rooms = 'Please choose at least one room';
    if (!form.checkIn) e.checkIn = 'Please choose your check-in date on the calendar';
    else if (!form.checkOut) e.checkIn = 'Please choose your check-out date on the calendar';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const message = () => buildBookingMessage({
    name: form.name, phone: form.mobile, email: form.email,
    rooms: form.rooms, guests: form.guests,
    checkIn: form.checkIn, checkOut: form.checkOut,
    meals: form.meals, notes: form.requests,
  });

  // Submit → check the form → show the terms; sending happens after "Agree"
  const submitWhatsApp = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setTerms('whatsapp');
  };

  const acceptTerms = () => {
    const action = terms;
    setTerms(null);
    if (action === 'email') sendEmail();
    else sendWhatsApp();
  };

  const sendWhatsApp = () => {
    window.open(whatsappUrl(message()), '_blank', 'noopener');
    setNotice({ ok: true, text: 'WhatsApp is opening with your details. Tap send there and we will reply with availability and the price.' });
  };

  const sendEmail = () => {
    if (!validate()) return;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Booking enquiry: ${form.name}`)}&body=${encodeURIComponent(message().replace(/[*_]/g, ''))}`;
  };

  const field = (k, label, props = {}) => (
    <div className={props.wrap ?? ''}>
      <label htmlFor={k} className="label">{label}</label>
      <input id={k} value={form[k]} onChange={set(k)} className={`field ${errors[k] ? 'border-red-400' : ''}`} aria-invalid={Boolean(errors[k])} {...props.input} />
      {errors[k] && <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors[k]}</p>}
    </div>
  );
  return (
    <section id="booking" className="section-y relative overflow-hidden bg-forest-950">
      <div className="absolute inset-0 opacity-30">
        <Picture name="greenmist-tea-estate-view" alt="" sizes="100vw" className="contents" imgClassName="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-forest-950 via-forest-950/90 to-forest-900/70" />

      <div className="container-x relative grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <p className="eyebrow text-forest-300"><Fold text="Book your stay" /></p>
          <Heading text="Plan your Nilgiris getaway" className="mt-4 font-display text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl" />
          <Subtitle
            text="Choose your rooms and dates. We prepare a WhatsApp message with all your details, you tap send, and we reply with availability and the price."
            className="mt-6 text-lg leading-relaxed text-white/70"
          />
          <Reveal delay={0.24} className="mt-10 space-y-3">
            <button onClick={() => openAssistant()} className="flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-white transition hover:bg-white/10">
              <MessageCircle className="h-5 w-5 text-forest-300" />
              <span>Prefer to chat? <span className="text-white/60">Book step by step with our assistant</span></span>
            </button>
            {telUrl() && (
              <a href={telUrl()} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-white transition hover:bg-white/10">
                <Phone className="h-5 w-5 text-forest-300" /> <span>{contact.phone}</span>
              </a>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-white transition hover:bg-white/10">
                <Mail className="h-5 w-5 text-forest-300" /> <span>{contact.email}</span>
              </a>
            )}
          </Reveal>
        </div>

        <Reveal delay={0.1} className="min-w-0 lg:col-span-3">
          <form onSubmit={submitWhatsApp} noValidate className="rounded-[2rem] bg-ivory p-6 shadow-2xl sm:p-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {field('name', 'Guest name', { input: { autoComplete: 'name', placeholder: 'Your full name', maxLength: 60 } })}
              {field('mobile', 'Mobile number', { input: { type: 'tel', autoComplete: 'tel-national', inputMode: 'numeric', pattern: '[0-9]{10}', placeholder: '10-digit mobile number' } })}
              {field('email', 'Email address', { wrap: 'sm:col-span-2', input: { type: 'email', autoComplete: 'email', placeholder: 'you@example.com (optional)' } })}
              <div className="sm:col-span-2">
                <p className="label">Choose your rooms <span className="normal-case tracking-normal text-charcoal/45">(how many of each?)</span></p>
                <RoomPicker value={form.rooms} onChange={setRooms} />
                {errors.rooms && <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.rooms}</p>}
              </div>
              <div className="sm:col-span-2">
                  <p className="label">Check-in & check-out</p>
                  <DateRangeCalendar checkIn={form.checkIn} checkOut={form.checkOut} onChange={setDates} />
                  {form.checkIn && (
                    <p className="mt-2 text-sm text-charcoal/70">
                      Check-in <b>{fmtDate(form.checkIn)}</b>{form.checkOut && <> · Check-out <b>{fmtDate(form.checkOut)}</b> · {plural(nights, 'night')}</>}
                    </p>
                  )}
                  {errors.checkIn && <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.checkIn}</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="guests" className="label">Number of guests</label>
                <select id="guests" value={form.guests} onChange={set('guests')} className="field">
                  {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <p className="mt-1 text-xs text-charcoal/55">Children count as guests.</p>
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="label">Meals <span className="normal-case tracking-normal text-charcoal/45">(optional, tick the meals you'd like)</span></legend>
                <MealPicker value={form.meals} onChange={(meals) => setForm((f) => ({ ...f, meals }))} />
              </fieldset>
              <div className="sm:col-span-2">
                <label htmlFor="requests" className="label">Special requests</label>
                <textarea id="requests" rows={3} value={form.requests} onChange={set('requests')} className="field resize-none"
                  placeholder="Arrival time, sightseeing help…" />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-2xl bg-forest-50 p-5">
              <p className="text-sm font-semibold text-forest-800">{total != null ? 'Estimated room total' : 'Price'}</p>
              <p className="font-display text-2xl font-medium text-forest-900 tabular-nums">{total != null ? inr(total) : 'Confirmed on WhatsApp'}</p>
              <p className="w-full text-xs text-charcoal/65">Meals are not included in the room rate and are charged separately.</p>
            </div>

            <AnimatePresence>
              {notice && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  role="status" className={`mt-5 flex items-start gap-2 rounded-xl p-3 text-sm ${notice.ok ? 'bg-forest-50 text-forest-900' : 'bg-amber-50 text-amber-900'}`}>
                  {notice.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />} {notice.text ?? notice}
                </motion.p>
              )}
            </AnimatePresence>

            <p className="mt-6 text-xs text-charcoal/60">
              By sending, you agree to our{' '}
              <button type="button" onClick={() => setTerms('view')} className="font-semibold text-forest-800 underline underline-offset-2 hover:text-forest-950">
                policies
              </button>.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button type="submit" className="btn-whatsapp flex-1 py-3.5">
                <WhatsAppIcon className="h-5 w-5" />
                Send booking on WhatsApp
              </button>
              {contact.email && (
                <button type="button" onClick={() => validate() && setTerms('email')} className="btn-outline py-3.5"><Send className="h-4 w-4" /> Email instead</button>
              )}
            </div>
            <p className="mt-4 text-center text-xs text-charcoal/50">This is an enquiry, not a confirmed booking. We'll reply with availability.</p>
          </form>
        </Reveal>
        <TermsModal
          open={terms != null}
          onClose={() => setTerms(null)}
          onAccept={terms === 'view' ? undefined : acceptTerms}
          acceptLabel={terms === 'email' ? 'Agree & send by email' : 'Agree & send on WhatsApp'}
          acceptIcon={terms === 'email' ? Mail : WhatsAppIcon}
        />
      </div>
    </section>
  );
}
