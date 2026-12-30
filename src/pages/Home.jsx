import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Rooms from '../components/Rooms.jsx';
import Amenities from '../components/Amenities.jsx';
import Destinations from '../components/Destinations.jsx';
import Nearby from '../components/Nearby.jsx';
import Gallery from '../components/Gallery.jsx';
import Booking from '../components/Booking.jsx';
import Location from '../components/Location.jsx';
import Footer from '../components/Footer.jsx';
import FloatingContact from '../components/FloatingContact.jsx';
import BookingAssistant from '../components/BookingAssistant.jsx';
import ScrollToTop from '../components/ScrollToTop.jsx';
import { popularLandmarks } from '../data/siteConfig.js';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState('');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setLoading(false), reduce ? 300 : 1900);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <About />
        <Rooms onSelectRoom={setSelectedRoom} />
        <Amenities />
        <Destinations
          id="explore"
          dark
          eyebrow="Popular landmarks"
          title="Lakes, peaks and a toy train"
          intro="Ten of the Nilgiris' best-known places, with how far each one is from the resort."
          items={popularLandmarks}
          region="Nilgiris, Tamil Nadu"
        />
        <Nearby />
        <Gallery />
        <Booking selectedRoom={selectedRoom} />
        <Location />
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingContact />
      <BookingAssistant />
    </>
  );
}
