import Home from './pages/Home.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import GalleryViewPage from './pages/GalleryViewPage.jsx';

/** Tiny path router: /gallery, /galleryview, everything else → home. */
let path = window.location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/+$/, '');
// "/#galleryview" or "/#gallery-view" (typed with a #) → the /galleryview page
if (!path && /^#gallery-?view$/i.test(window.location.hash)) {
  path = 'galleryview';
  window.history.replaceState(null, '', `${import.meta.env.BASE_URL}galleryview`);
}
// …also when only the # is changed on an open page (the browser doesn't reload then)
window.addEventListener('hashchange', () => {
  if (/^#gallery-?view$/i.test(window.location.hash)) window.location.replace(`${import.meta.env.BASE_URL}galleryview`);
});

export default function App() {
  if (path === 'galleryview') return <GalleryViewPage />;
  return path === 'gallery' ? <GalleryPage /> : <Home />;
}
