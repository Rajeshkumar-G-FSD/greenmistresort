# Green Mist Resort website

React, JavaScript, Vite, Tailwind CSS and Framer Motion.

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run images    # regenerate optimized images after adding photos
```

## Editing
Nearly everything is in `src/data/siteConfig.js`: contact, address, rooms, food menu, places, policies, gallery.

- **Prices:** set `price` on each room (rupees per night). While it is `null` the site says "Price on request".
- **Photos:** put originals in `public/images/original/`, run `npm run images`, then use the file name without its extension.
- **Domain:** set `seo.siteUrl`, and make `og:image` in `index.html` a full `https://` address.

## Bookings
The form and the assistant build a WhatsApp message to the number in `contact.whatsapp`. Nothing is stored,
and dates are not reserved automatically: the resort confirms availability in the chat.

## Hosting
Upload the contents of `dist/`. `.htaccess` is for Apache/cPanel and redirects to HTTPS, so enable SSL first.
