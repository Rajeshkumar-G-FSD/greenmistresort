import { useState } from 'react';
import RoomCard from './RoomCard.jsx';
import Lightbox from './Lightbox.jsx';
import SectionHeading from './SectionHeading.jsx';
import MealMenu from './MealMenu.jsx';
import { rooms } from '../data/siteConfig.js';

export default function Rooms({ onSelectRoom }) {
  const [gallery, setGallery] = useState(null); // { room, index }

  const images = gallery?.room.images.map((image, k) => ({ image, alt: `${gallery.room.name} – photo ${k + 1}` })) ?? [];

  const checkAvailability = (room) => {
    onSelectRoom?.(room.id);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rooms" className="section-y overflow-x-clip bg-forest-50/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Rooms & accommodation"
          title="Colourful rooms, cool hill nights"
          intro="Warm wooden furniture, soft blankets and big curtains to draw back in the morning. Tap a photo to see it full screen."
        />
        <div className="grid gap-7 md:grid-cols-2">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} onOpenGallery={(r, index) => setGallery({ room: r, index })} onCheckAvailability={checkAvailability} />
          ))}
        </div>

        <MealMenu />
      </div>

      <Lightbox
        images={images}
        index={gallery?.index ?? null}
        onClose={() => setGallery(null)}
        onChange={(index) => setGallery((g) => ({ ...g, index }))}
      />
    </section>
  );
}
