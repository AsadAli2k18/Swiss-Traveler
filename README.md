# Swiss Traveler

A multi-page luxury chauffeur website for **Swiss Traveler** — premium private transport and excursion services in the Interlaken region, Bernese Oberland, Switzerland.

Live-style marketing site with fleet listings, booking flows, and WhatsApp integration. Built with plain HTML, CSS, and JavaScript (no frameworks or build step).

**Repository:** [github.com/AsadAli2k18/Swiss-Traveler](https://github.com/AsadAli2k18/Swiss-Traveler)

---

## Features

- **Multi-page layout** — Home, About, Services, Fleet, Testimonials, Booking, and Contact
- **17-vehicle fleet** — Mercedes, BMW, Range Rover, Bentley, Rolls-Royce, and more with hourly/daily rates in **CHF**
- **WhatsApp booking** — Booking and contact forms open WhatsApp with pre-filled messages
- **Responsive design** — Mobile hamburger menu, floating WhatsApp button, and adaptive layouts
- **Scroll animations** — Reveal-on-scroll effects, testimonial slider, and animated counters on the home page
- **Form validation** — Client-side validation for booking and contact forms
- **Luxury UI** — Black, white, and gold palette inspired by premium chauffeur services

---

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Markup     | HTML5                                           |
| Styles     | CSS3 (custom properties, Grid, Flexbox)         |
| Scripts    | Vanilla JavaScript (ES6+)                       |
| Fonts      | [Cormorant Garamond](https://fonts.google.com/) + [Inter](https://fonts.google.com/) |
| Images     | WebP fleet assets, PNG logo & favicon           |

No npm, webpack, or backend server required.

---

## Project Structure

```
Swiss-Traveler/
├── index.html              # Home page (hero, fleet preview, booking, contact)
├── about.html
├── services.html
├── fleet.html
├── testimonials.html
├── booking.html
├── contact.html
├── css/
│   ├── style.css           # Global styles, components, responsive rules
│   └── pages.css           # Inner page heroes and page-specific layout
├── js/
│   ├── script.js           # Home page: nav, slider, booking, animations
│   ├── pages.js            # Inner pages: shared init, forms, slider
│   ├── fleet-data.js       # Fleet vehicles, CHF rates, image paths
│   └── fleet-render.js     # Renders fleet cards & booking vehicle dropdowns
└── assets/
    └── images/
        ├── logo.png
        ├── favicon.png
        └── fleet-*.webp      # One image per vehicle (17 files)
```

---

## Getting Started

### Prerequisites

- A modern web browser
- Python 3 (optional, for local preview) or any static file server

### Run locally

From the project root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

If port `8080` is in use, try another port (e.g. `8081`):

```bash
python3 -m http.server 8081
```

### Deploy

Upload all files to any static host (GitHub Pages, Netlify, Vercel, cPanel, etc.). No build step is needed.

For **GitHub Pages**, enable Pages from the `main` branch root folder in repository settings.

---

## Pages

| Page            | File               | Description                                      |
| --------------- | ------------------ | ------------------------------------------------ |
| Home            | `index.html`       | Hero, quick booking, fleet preview, testimonials |
| About           | `about.html`       | Company story and values                         |
| Services        | `services.html`    | Airport transfers, tours, events, etc.           |
| Fleet           | `fleet.html`       | Full fleet grid with rates                       |
| Testimonials    | `testimonials.html`| Client reviews slider                            |
| Book Now        | `booking.html`     | Full booking form                                |
| Contact         | `contact.html`     | Contact details, map, enquiry form               |

---

## Fleet & Pricing

Vehicle data lives in `js/fleet-data.js`. Each entry includes:

- Name, passenger/bag capacity, features
- Hourly and daily rates in **CHF**
- Local image path under `assets/images/`

`js/fleet-render.js` injects fleet cards into any element with `data-fleet-grid` and populates `<select>` elements marked with `data-fleet-vehicle-select`.

To add or edit a vehicle, update `FLEET_VEHICLES` in `fleet-data.js` and add a matching image in `assets/images/`.

---

## WhatsApp Integration

Forms send enquiries to WhatsApp instead of a backend API:

| Form            | Script        | WhatsApp number   |
| --------------- | ------------- | ----------------- |
| Booking         | `script.js`, `pages.js` | +41 76 609 32 81 |
| Contact         | `pages.js`    | +41 76 609 32 81 |

Booking number constant in `js/script.js`:

```js
const WHATSAPP_BOOKING_NUMBER = '41766093281';
```

Contact and booking logic in `js/pages.js` uses the same number. Change these values if you update the business WhatsApp line.

---

## Contact Details (site content)

| Channel   | Value                                      |
| --------- | ------------------------------------------ |
| Phone     | +41 78 603 49 93                           |
| WhatsApp  | +41 76 609 32 81                           |
| Email     | info@swisstraveler.com                     |
| Bookings  | bookings@swisstraveler.com                 |
| Location  | Interlaken Region, Bernese Oberland, Switzerland |

---

## Browser Support

Tested in current versions of Chrome, Firefox, Safari, and Edge. Requires JavaScript enabled for navigation, forms, fleet rendering, and animations.

---

## License

This project is provided as-is for the Swiss Traveler brand. All rights to branding, copy, and assets belong to the project owner unless stated otherwise.

---

## Author

**Swiss Traveler** — Luxury transport & excursion service in the Interlaken region.

For questions about this repository, open an issue on [GitHub](https://github.com/AsadAli2k18/Swiss-Traveler/issues).
