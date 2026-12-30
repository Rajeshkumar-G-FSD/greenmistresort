import StarRating from './StarRating.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';
import { amenityIcons } from '../data/amenityIcons.js';
import { MapPin, Navigation, Phone, TrainFront } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { Fold } from './AnimatedText.jsx';
import { contact, essentials, location, property, terms } from '../data/siteConfig.js';
import { defaultEnquiry, resortDirectionsUrl, formatDistance, fullAddress, mapEmbedUrl, telUrl, whatsappUrl } from '../data/helpers.js';

function EssentialsCard({ title, icon, items }) {
  const Icon = amenityIcons[icon];
  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-forest-900/10">
      <Icon className="h-5 w-5 text-forest-700" />
      <h3 className="mt-3 font-display text-xl font-medium text-forest-950"><Fold text={title} /></h3>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((p) => (
          <li key={p.name} className="flex justify-between gap-4 text-charcoal/75">
            <span>{p.name}</span>
            <span className="shrink-0 font-semibold text-forest-800 tabular-nums">{formatDistance(p.distanceKm)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Location() {
  return (
    <section id="contact" className="section-y bg-ivory">
      <div className="container-x">
        <SectionHeading eyebrow="Location & contact" title="Find us in Coonoor"
          intro="On the Nankem Hospital premises in Coonoor, with the station and the market both within 800 m." />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-forest-950/10 ring-1 ring-forest-900/10 lg:col-span-3">
            <a href={location.listingUrl} target="_blank" rel="noopener noreferrer" className="btn-light absolute right-4 bottom-8 z-10 shadow-lg">
              <MapPin className="h-4 w-4" /> Open in Google Maps
            </a>
            <iframe
              title={`Map showing ${property.fullName}`}
              src={mapEmbedUrl()}
              className="h-[380px] w-full sm:h-[460px] lg:h-full lg:min-h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-[2rem] bg-forest-900 p-7 text-white">
              <MapPin className="h-6 w-6 text-forest-300" />
              <p className="mt-4 font-display text-2xl"><Fold text={property.fullName} /></p>
              <StarRating light className="mt-2" />
              <address className="mt-2 text-sm leading-relaxed not-italic text-white/75">{fullAddress()}</address>
              {contact.phone && (
                <a href={telUrl()} className="mt-4 flex items-center gap-2 text-white transition hover:text-forest-200">
                  <Phone className="h-4 w-4 text-forest-300" /> {contact.phone}
                </a>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={resortDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn-light">
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
                <a href={whatsappUrl(defaultEnquiry())} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
                {contact.phone && (
                  <a href={telUrl()} className="btn border border-white/30 text-white hover:bg-white/10">
                    <Phone className="h-4 w-4" /> Call now
                  </a>
                )}
              </div>
            </div>
            {location.highlight && (
              <div className="flex items-center gap-5 rounded-[2rem] border border-forest-900/10 bg-white p-7">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest-50">
                  <TrainFront className="h-6 w-6 text-forest-700" />
                </span>
                <div>
                  <p className="font-display text-xl leading-snug text-forest-900"><Fold text={location.highlight.title} by="word" /></p>
                  <p className="text-sm text-charcoal/70">{location.highlight.text}</p>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {essentials.map((e) => <EssentialsCard key={e.title} {...e} />)}
        </Reveal>

        <Reveal className="mt-14 grid gap-8 border-t border-forest-900/15 pt-12 lg:grid-cols-3">
          <h3 id="policies" className="font-display text-3xl font-medium text-forest-950"><Fold text={terms.title} /></h3>
          <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-2">
            {terms.items.map((t) => (
              <div key={t.title}>
                <dt className="font-semibold text-forest-950">{t.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-charcoal/75">{t.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
